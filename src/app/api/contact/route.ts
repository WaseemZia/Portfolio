import { NextResponse } from "next/server";
import { site } from "@/content/site";

/**
 * Contact form endpoint.
 *
 * Sends mail through Resend (https://resend.com) when RESEND_API_KEY is set.
 * Without it, responds 503 and the form falls back to opening a pre-filled
 * email in the visitor's mail app — so the form never dead-ends.
 *
 * Env:
 *   RESEND_API_KEY       required to send
 *   CONTACT_TO_EMAIL     inbox that receives messages (defaults to site.email)
 *   CONTACT_FROM_EMAIL   verified sender, e.g. "Portfolio <hello@yourdomain.com>"
 */

const INTENTS = new Set(["project", "job", "other"]);
const hits = new Map<string, number[]>();

function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 10 * 60 * 1000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 5;
}

const clean = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  // Honeypot — bots fill every field.
  if (clean(body.website, 200)) return NextResponse.json({ ok: true });

  const name = clean(body.name, 120);
  const email = clean(body.email, 200);
  const company = clean(body.company, 160);
  const intent = INTENTS.has(String(body.intent)) ? String(body.intent) : "other";
  const budget = clean(body.budget, 60);
  const timeline = clean(body.timeline, 60);
  const message = clean(body.message, 5000);

  if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || message.length < 10) {
    return NextResponse.json(
      { ok: false, error: "Please provide your name, a valid email and a short message." },
      { status: 422 },
    );
  }

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (rateLimited(ip)) {
    return NextResponse.json({ ok: false, error: "Too many messages — please try again later." }, { status: 429 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return NextResponse.json({ ok: false, fallback: true }, { status: 503 });
  }

  const labels: Record<string, string> = { project: "Project inquiry", job: "Job opportunity", other: "Message" };
  const label = labels[intent] ?? "Message";
  const rows: [string, string][] = [
    ["Name", name],
    ["Email", email],
    ["Company", company],
    ["Type", label],
    ["Budget", budget],
    ["Timeline", timeline],
  ];
  const filled = rows.filter(([, v]) => v);

  const html = `
    <h2 style="font-family:sans-serif">${escapeHtml(label)} from ${escapeHtml(name)}</h2>
    <table style="font-family:sans-serif;font-size:14px">${filled
      .map(([k, v]) => `<tr><td style="padding:4px 12px 4px 0;color:#666">${k}</td><td>${escapeHtml(v)}</td></tr>`)
      .join("")}</table>
    <p style="font-family:sans-serif;font-size:14px;white-space:pre-wrap">${escapeHtml(message)}</p>`;

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM_EMAIL ?? "Portfolio <onboarding@resend.dev>",
      to: [process.env.CONTACT_TO_EMAIL ?? site.email],
      reply_to: email,
      subject: `[Portfolio] ${label} — ${name}${company ? ` (${company})` : ""}`,
      html,
    }),
  });

  if (!res.ok) {
    return NextResponse.json({ ok: false, fallback: true }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
