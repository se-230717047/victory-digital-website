import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { SERVICES } from "@/lib/services";

const MAX_NAME_LENGTH = 100;
const MAX_EMAIL_LENGTH = 200;
const MAX_BUSINESS_TYPE_LENGTH = 100;
const MAX_MESSAGE_LENGTH = 3000;

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Not: Bu bellek içi Map serverless ortamda instance başınadır;
// kalıcı ve instance'lar arası rate limit için Upstash/Vercel KV gerekir.
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000; // 10 dakika
const RATE_LIMIT_MAX_REQUESTS = 5;
const rateLimitMap = new Map<string, { count: number; resetTime: number }>();

const BASE_ALLOWED_ORIGINS = [
    "http://localhost:3000",
    "https://victorydgtl.com",
    "https://www.victorydgtl.com",
];

function getAllowedOrigins(): Set<string> {
    const allowed = new Set(BASE_ALLOWED_ORIGINS);
    const vercelUrl = process.env.VERCEL_URL?.trim();
    if (vercelUrl) {
        const host = vercelUrl.replace(/^https?:\/\//, "").replace(/\/+$/, "");
        if (host) {
            allowed.add(`https://${host}`);
        }
    }
    return allowed;
}

function isAllowedOrigin(req: NextRequest): boolean {
    const allowed = getAllowedOrigins();
    const origin = req.headers.get("origin");
    if (origin) {
        try {
            return allowed.has(new URL(origin).origin);
        } catch {
            return false;
        }
    }

    const referer = req.headers.get("referer");
    if (referer) {
        try {
            return allowed.has(new URL(referer).origin);
        } catch {
            return false;
        }
    }

    return false;
}

function isRateLimited(ip: string): boolean {
    const now = Date.now();

    // Süresi dolmuş kayıtları istek sırasında temizle (setInterval kullanılmaz).
    for (const [key, entry] of rateLimitMap.entries()) {
        if (now > entry.resetTime) {
            rateLimitMap.delete(key);
        }
    }

    const record = rateLimitMap.get(ip);
    if (!record) {
        rateLimitMap.set(ip, { count: 1, resetTime: now + RATE_LIMIT_WINDOW_MS });
        return false;
    }

    record.count += 1;
    return record.count > RATE_LIMIT_MAX_REQUESTS;
}

function escapeHtml(value: string): string {
    return value
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}

export async function POST(req: NextRequest) {
    try {
        if (!isAllowedOrigin(req)) {
            return NextResponse.json(
                { error: "Yetkisiz kaynak." },
                { status: 403 }
            );
        }

        const ip =
            req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
            req.headers.get("x-real-ip")?.trim() ||
            "unknown";

        if (isRateLimited(ip)) {
            return NextResponse.json(
                { error: "Çok fazla istek gönderdiniz. Lütfen daha sonra tekrar deneyin." },
                { status: 429 }
            );
        }

        let body: unknown;
        try {
            body = await req.json();
        } catch {
            return NextResponse.json(
                { error: "Geçersiz istek gövdesi." },
                { status: 400 }
            );
        }

        if (!body || typeof body !== "object" || Array.isArray(body)) {
            return NextResponse.json(
                { error: "Geçersiz istek gövdesi." },
                { status: 400 }
            );
        }

        const payload = body as Record<string, unknown>;

        // Honeypot doluysa bot isteğidir; sessizce başarı dön, mail gönderme.
        if (typeof payload.website === "string" && payload.website.trim().length > 0) {
            return NextResponse.json({ success: true });
        }

        const rawName = payload.name;
        const rawEmail = payload.email;
        const rawBusinessType = payload.businessType ?? "";
        const rawService = payload.service;
        const rawMessage = payload.message;

        if (
            typeof rawName !== "string" ||
            typeof rawEmail !== "string" ||
            typeof rawBusinessType !== "string" ||
            typeof rawService !== "string" ||
            typeof rawMessage !== "string"
        ) {
            return NextResponse.json(
                { error: "Geçersiz alan türü." },
                { status: 400 }
            );
        }

        const name = rawName.trim();
        const email = rawEmail.trim();
        const businessType = rawBusinessType.trim();
        const service = rawService.trim();
        const message = rawMessage.trim();

        if (!name || !email || !message) {
            return NextResponse.json(
                { error: "Ad, e-posta ve mesaj alanları zorunludur." },
                { status: 400 }
            );
        }

        if (
            name.length > MAX_NAME_LENGTH ||
            email.length > MAX_EMAIL_LENGTH ||
            businessType.length > MAX_BUSINESS_TYPE_LENGTH ||
            message.length > MAX_MESSAGE_LENGTH
        ) {
            return NextResponse.json(
                { error: "Alanlardan biri izin verilen uzunluk sınırını aşıyor." },
                { status: 400 }
            );
        }

        if (!EMAIL_REGEX.test(email)) {
            return NextResponse.json(
                { error: "Geçerli bir e-posta adresi girin." },
                { status: 400 }
            );
        }

        if (!(SERVICES as readonly string[]).includes(service)) {
            return NextResponse.json({ error: "Geçersiz hizmet." }, { status: 400 });
        }

        const smtpHost = process.env.SMTP_HOST?.trim();
        const smtpUser = process.env.SMTP_USER?.trim();
        const smtpPass = process.env.SMTP_PASS;

        if (!smtpHost || !smtpUser || !smtpPass) {
            console.error(
                "Contact form SMTP configuration error: missing required env vars (SMTP_HOST, SMTP_USER, or SMTP_PASS)."
            );
            return NextResponse.json(
                { error: "İletişim formu şu anda kullanılamıyor. Lütfen doğrudan e-posta gönderin." },
                { status: 503 }
            );
        }

        const smtpPort = Number(process.env.SMTP_PORT) || 587;
        const transporter = nodemailer.createTransport({
            host: smtpHost,
            port: smtpPort,
            secure: smtpPort === 465,
            auth: {
                user: smtpUser,
                pass: smtpPass,
            },
        });

        const toEmail = process.env.CONTACT_TO_EMAIL?.trim() || "hello@victorydgtl.com";
        const safeSubjectName = name.replace(/[\r\n]+/g, " ").trim();
        const safeHtmlMessage = escapeHtml(message).replace(/\r?\n/g, "<br>");

        await transporter.sendMail({
            from: `"Victory Digital Website" <${smtpUser}>`,
            to: toEmail,
            replyTo: email,
            subject: `Yeni İletişim Formu: ${safeSubjectName}`,
            html: `
        <h2>Yeni İletişim Formu Mesajı</h2>
        <p><strong>Ad Soyad:</strong> ${escapeHtml(name)}</p>
        <p><strong>E-posta:</strong> ${escapeHtml(email)}</p>
        <p><strong>İşletme Türü:</strong> ${businessType ? escapeHtml(businessType) : "Belirtilmedi"}</p>
        <p><strong>Hizmet:</strong> ${escapeHtml(service)}</p>
        <p><strong>Mesaj:</strong></p>
        <p>${safeHtmlMessage}</p>
      `,
        });

        return NextResponse.json({ success: true });
    } catch (error) {
        console.error("Contact form error:", error);
        return NextResponse.json(
            { error: "E-posta gönderilirken bir hata oluştu." },
            { status: 500 }
        );
    }
}
