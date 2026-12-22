// Tend Your Year signup from delightandsavor.com/tend-your-year.
// Adds the person to the MailerLite group "Tend Your Year"; joining that group
// sends the welcome email with the planning prompt.
//
// Needs one Netlify environment variable on this site: MAILERLITE_API_KEY
// (MailerLite -> Integrations -> API -> Generate new token).
const GROUP_ID = "207484383771231360"; // MailerLite group "Tend Your Year"

const ALLOWED_ORIGINS = [
  "https://delightandsavor.com",
  "https://www.delightandsavor.com",
  "http://localhost:8888",
];

exports.handler = async (event) => {
  const origin = event.headers && (event.headers.origin || event.headers.Origin);
  const headers = { "Content-Type": "application/json", Vary: "Origin" };
  // Same site (the live site or a deploy preview of it), or one of the addresses above.
  const host = event.headers && (event.headers.host || event.headers.Host);
  const allowed = origin && (ALLOWED_ORIGINS.includes(origin) || (host && origin === `https://${host}`));
  if (allowed) {
    headers["Access-Control-Allow-Origin"] = origin;
    headers["Access-Control-Allow-Headers"] = "Content-Type";
    headers["Access-Control-Allow-Methods"] = "POST, OPTIONS";
  }
  const reply = (statusCode, body) => ({ statusCode, headers, body: JSON.stringify(body) });

  if (event.httpMethod === "OPTIONS") return { statusCode: 200, headers, body: "" };
  if (event.httpMethod !== "POST") return reply(405, { error: "Method not allowed" });
  if (origin && !allowed) return reply(403, { error: "Origin not allowed" });

  let data;
  try { data = JSON.parse(event.body || "{}"); } catch { return reply(400, { error: "Bad request" }); }

  // A field people never see. Anything that fills it in is a bot: say thank you and do nothing.
  if (data.website) return reply(200, { ok: true });

  const email = String(data.email || "").trim().toLowerCase();
  const name = String(data.name || "").trim().slice(0, 80);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) || email.length > 254) {
    return reply(400, { error: "Please check your email address." });
  }

  const key = process.env.MAILERLITE_API_KEY;
  if (!key) {
    console.error("tend-your-year-signup: MAILERLITE_API_KEY is not set on this Netlify site");
    return reply(500, { error: "Signup isn't connected yet." });
  }

  try {
    const res = await fetch("https://connect.mailerlite.com/api/subscribers", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json", Authorization: `Bearer ${key}` },
      body: JSON.stringify({ email, fields: name ? { name } : {}, groups: [GROUP_ID] }),
    });
    if (!res.ok) {
      const text = await res.text();
      console.error("tend-your-year-signup: MailerLite answered", res.status, text.slice(0, 500));
      return reply(502, { error: "That didn't go through. Please try again in a minute." });
    }
    return reply(200, { ok: true });
  } catch (err) {
    console.error("tend-your-year-signup:", err);
    return reply(502, { error: "That didn't go through. Please try again in a minute." });
  }
};
