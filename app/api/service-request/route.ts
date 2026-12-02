import { NextResponse } from "next/server";
import { normalizeSaudiMobile } from "@/lib/phone";
import { services } from "@/lib/site";
import { serviceItems } from "@/lib/services";

// Homepage cards + /services pages.
const SERVICE_NAMES = new Set([...services.map((s) => s.title), ...serviceItems.map((s) => s.title)]);

export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "invalid_json" }, { status: 400 });
  }

  const { service, name, phone } = (body ?? {}) as Record<string, unknown>;

  if (typeof service !== "string" || !SERVICE_NAMES.has(service)) {
    return NextResponse.json({ ok: false, error: "invalid_service" }, { status: 400 });
  }
  const cleanName = typeof name === "string" ? name.trim().slice(0, 100) : "";
  if (!cleanName) {
    return NextResponse.json({ ok: false, error: "invalid_name" }, { status: 400 });
  }
  const cleanPhone = typeof phone === "string" ? normalizeSaudiMobile(phone) : null;
  if (!cleanPhone) {
    return NextResponse.json({ ok: false, error: "invalid_phone" }, { status: 400 });
  }

  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;

  // Supabase not configured: skip saving silently.
  if (!url || !key) {
    return NextResponse.json({ ok: true, saved: false });
  }

  try {
    const res = await fetch(`${url.replace(/\/$/, "")}/rest/v1/service_requests`, {
      method: "POST",
      headers: {
        apikey: key,
        Authorization: `Bearer ${key}`,
        "Content-Type": "application/json",
        Prefer: "return=minimal",
      },
      body: JSON.stringify({ service, name: cleanName, phone: cleanPhone }),
      cache: "no-store",
    });
    if (!res.ok) {
      console.error("Supabase insert failed", res.status, await res.text());
      return NextResponse.json({ ok: false, error: "save_failed" }, { status: 502 });
    }
  } catch (err) {
    console.error("Supabase insert error", err);
    return NextResponse.json({ ok: false, error: "save_failed" }, { status: 502 });
  }

  return NextResponse.json({ ok: true, saved: true });
}
