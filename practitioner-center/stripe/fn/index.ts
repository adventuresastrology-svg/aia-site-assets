// stripe-webhook: turns Practitioner Center accounts on when a Stripe subscription
// is paid and off when it ends. Verifies Stripe's signature before doing anything.
const SECRET = Deno.env.get("STRIPE_WEBHOOK_SECRET") ?? "";
const SB_URL = Deno.env.get("SUPABASE_URL") ?? "";
const SB_KEY = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? "";

async function hmacHex(key: string, msg: string): Promise<string> {
  const k = await crypto.subtle.importKey("raw", new TextEncoder().encode(key), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const sig = await crypto.subtle.sign("HMAC", k, new TextEncoder().encode(msg));
  return Array.from(new Uint8Array(sig)).map((b) => b.toString(16).padStart(2, "0")).join("");
}
function same(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let r = 0;
  for (let i = 0; i < a.length; i++) r |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return r === 0;
}
async function verified(body: string, header: string): Promise<boolean> {
  if (!SECRET || !header) return false;
  let t = "";
  const v1: string[] = [];
  for (const part of header.split(",")) {
    const i = part.indexOf("=");
    const k = part.slice(0, i).trim(), v = part.slice(i + 1).trim();
    if (k === "t") t = v;
    if (k === "v1") v1.push(v);
  }
  if (!t || !v1.length) return false;
  if (Math.abs(Date.now() / 1000 - Number(t)) > 600) return false;
  const want = await hmacHex(SECRET, t + "." + body);
  return v1.some((s) => same(s, want));
}
async function apply(sub: string, customer: string, email: string, user: string, status: string) {
  const r = await fetch(SB_URL + "/rest/v1/rpc/pc_apply_stripe", {
    method: "POST",
    headers: { "Content-Type": "application/json", apikey: SB_KEY, Authorization: "Bearer " + SB_KEY },
    body: JSON.stringify({ p_sub: sub, p_customer: customer, p_email: email, p_user: user, p_status: status }),
  });
  const txt = await r.text();
  if (!r.ok) throw new Error("database " + r.status + " " + txt);
  return txt;
}
const str = (v: unknown) => (typeof v === "string" ? v : (v && typeof v === "object" && "id" in v ? String((v as { id: string }).id) : ""));

Deno.serve(async (req) => {
  if (req.method !== "POST") return new Response("ok", { status: 200 });
  const body = await req.text();
  if (!(await verified(body, req.headers.get("stripe-signature") ?? ""))) return new Response("bad signature", { status: 400 });
  let ev: { type?: string; data?: { object?: Record<string, unknown> } };
  try { ev = JSON.parse(body); } catch { return new Response("bad json", { status: 400 }); }
  const o = (ev.data && ev.data.object) || {};
  try {
    let out = "ignored";
    if (ev.type === "checkout.session.completed" && o.mode === "subscription") {
      const det = (o.customer_details || {}) as { email?: string };
      out = await apply(str(o.subscription), str(o.customer), det.email || str(o.customer_email), str(o.client_reference_id), "active");
    } else if (ev.type === "customer.subscription.updated" || ev.type === "customer.subscription.deleted" || ev.type === "customer.subscription.created") {
      const status = ev.type === "customer.subscription.deleted" ? "canceled" : str(o.status);
      // "incomplete" is only the moment before the first payment; checkout.session.completed handles that.
      if (status && status !== "incomplete") out = await apply(str(o.id), str(o.customer), "", "", status);
    }
    return new Response(JSON.stringify({ result: out }), { status: 200, headers: { "Content-Type": "application/json" } });
  } catch (e) {
    return new Response("error: " + (e as Error).message, { status: 500 });
  }
});
