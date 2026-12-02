import { NextResponse } from "next/server";
import { randomInt, createHash } from "crypto";

type Entry = { hash: string; expires: number; tries: number };

// in-memory store; single-instance cloud. swap for redis when scale demands it.
const store = globalThis.__otpStore ?? (globalThis.__otpStore = new Map<string, Entry>());
declare global { var __otpStore: Map<string, Entry> | undefined }

const hash = (email: string, code: string) =>
  createHash("sha256").update(`${email}:${code}:${process.env.OTP_PEPPER ?? "opendemo"}`).digest("hex");

function otpEmail(code: string) {
  return `<!doctype html><html><body bgcolor="#f4f4f2" style="margin:0;padding:24px;font-family:system-ui,sans-serif;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td align="center">
<table role="presentation" width="440" cellpadding="0" cellspacing="0" bgcolor="#ffffff" style="border-radius:12px;padding:28px;">
<tr><td align="center">
<img src="https://raw.githubusercontent.com/nathancjohnson248-glitch/opendemo/main/public/brand/logo-128.png" width="40" height="40" style="border-radius:9px;" alt="" />
<p style="margin:14px 0 4px;font-size:15px;font-weight:600;color:#171717;">Your opendemo sign-in code</p>
<p style="margin:0;font-size:32px;font-weight:700;letter-spacing:6px;color:#171717;font-family:ui-monospace,monospace;">${code}</p>
<p style="margin:12px 0 0;font-size:12px;color:#8a8a8a;">Valid for 10 minutes. If you did not request this, ignore it.</p>
</td></tr></table></td></tr></table></body></html>`;
}

export async function POST(req: Request) {
  const { email } = await req.json().catch(() => ({}));
  if (typeof email !== "string" || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: "invalid email" }, { status: 400 });
  }
  const key = email.toLowerCase();
  const code = String(randomInt(0, 1000000)).padStart(6, "0");
  store.set(key, { hash: hash(key, code), expires: Date.now() + 600_000, tries: 0 });

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: "opendemo <mail@opendemo.site>",
      to: email,
      subject: `${code} is your opendemo sign-in code`,
      html: otpEmail(code),
    }),
  });
  if (!res.ok) return NextResponse.json({ error: "send failed" }, { status: 502 });
  return NextResponse.json({ ok: true });
}

export async function PUT(req: Request) {
  const { email, code } = await req.json().catch(() => ({}));
  const key = typeof email === "string" ? email.toLowerCase() : "";
  const entry = store.get(key);
  if (!entry || Date.now() > entry.expires || entry.tries >= 5) {
    return NextResponse.json({ error: "expired" }, { status: 401 });
  }
  entry.tries += 1;
  if (entry.hash !== hash(key, String(code))) {
    return NextResponse.json({ error: "wrong code" }, { status: 401 });
  }
  store.delete(key);
  const res = NextResponse.json({ ok: true });
  res.cookies.set("od_session", createHash("sha256").update(`${key}:${Date.now()}`).digest("hex"), {
    httpOnly: true, secure: true, sameSite: "lax", maxAge: 60 * 60 * 24 * 30, path: "/",
  });
  return NextResponse.json({ ok: true }, { headers: res.headers });
}
