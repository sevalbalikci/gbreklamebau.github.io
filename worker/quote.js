/**
 * G & B Reklamebau – quote request endpoint (Cloudflare Worker)
 *
 * Route:   gbreklamebau.com/api/quote   (see wrangler.toml)
 * Method:  POST, JSON body from assets/js/modern-components.js
 *
 * Environment variables (Cloudflare dashboard → Workers → gbreklamebau-quote →
 * Settings → Variables and Secrets). Store the API keys as *secrets*.
 *
 *   RESEND_API_KEY      required  Resend API key (https://resend.com, free tier)
 *   LEAD_TO             required  Recipient(s), comma-separated
 *                                 e.g. "office@gbreklamebau.com"
 *   LEAD_FROM           required  Verified sender, e.g.
 *                                 "G & B Website <anfragen@gbreklamebau.com>"
 *   CONFIRM_FROM        optional  Verified sender of the confirmation email to the
 *                                 visitor, e.g. "G & B Reklamebau <anfragen@…>".
 *                                 Remove it to switch confirmations off.
 *   CONFIRM_REPLY_TO    optional  Where the visitor's reply goes (default: LEAD_TO)
 *   CONFIRM_LIMIT       optional  Rate limit binding, see wrangler.toml
 *   TELEGRAM_BOT_TOKEN  optional  Free phone alert via a Telegram bot
 *   TELEGRAM_CHAT_ID    optional  Chat id(s) to alert, comma-separated
 *
 * If a required variable is missing the endpoint answers 503 and the page
 * falls back to Formspree, so no lead is lost.
 *
 * Response contract:
 *   200 {ok:true}                  lead delivered
 *   200 {ok:true, filtered:true}   spam, silently dropped (never tell bots)
 *   400 {ok:false, error}          invalid input, message is shown to the user
 *   405 {ok:false, error}          not a POST
 *   502 {ok:false, error}          email provider failed  → page falls back
 *   503 {ok:false, error}          not configured         → page falls back
 */

const SERVICES = {
  lichtwerbung: "Lichtwerbung",
  einzelbuchstaben: "Einzelbuchstaben",
  leuchtkasten: "Leuchtkasten",
  schilder: "Schilder",
  folie: "Fenster- & Objektbeklebung",
  gelaender: "Geländer",
  metalltechnik: "Metalltechnik",
  dienstleistungen: "Dienstleistungen / Subunternehmer",
  beratung: "Allgemeine Beratung",
  sonstiges: "Sonstiges",
};

const LIMITS = { name: 100, company: 120, email: 254, phone: 40, message: 5000 };
const MIN_FILL_MS = 3000;
const MAX_BODY_BYTES = 20000;
const OUTBOUND_TIMEOUT_MS = 8000;
const TIME_ZONE = "Europe/Vienna";

export default {
  async fetch(request, env, ctx) {
    if (request.method !== "POST") {
      return json({ ok: false, error: "Method not allowed" }, 405, { Allow: "POST" });
    }

    if (!env.RESEND_API_KEY || !env.LEAD_TO || !env.LEAD_FROM) {
      return json({ ok: false, error: "Not configured" }, 503);
    }

    let raw;
    try {
      const text = await request.text();
      if (text.length > MAX_BODY_BYTES) throw new Error("too large");
      raw = JSON.parse(text);
      if (!raw || typeof raw !== "object" || Array.isArray(raw)) throw new Error("not an object");
    } catch {
      return json({ ok: false, error: "Ungültige Anfrage." }, 400);
    }

    const lead = sanitize(raw);

    if (isSpam(lead)) {
      return json({ ok: true, filtered: true });
    }

    const invalid = validate(lead);
    if (invalid) {
      return json({ ok: false, error: invalid }, 400);
    }

    lead.received = new Intl.DateTimeFormat("de-AT", {
      timeZone: TIME_ZONE,
      dateStyle: "full",
      timeStyle: "short",
    }).format(new Date());

    try {
      await sendEmail(lead, env);
    } catch (err) {
      console.error("Email delivery failed:", err && err.message);
      return json({ ok: false, error: "Zustellung fehlgeschlagen." }, 502);
    }

    // Optional confirmation to the visitor: never blocks or fails the request
    if (env.CONFIRM_FROM) {
      const ip = request.headers.get("CF-Connecting-IP") || "unknown";
      const confirmation = sendConfirmation(lead, ip, env).catch((err) =>
        console.error("Confirmation email failed:", err && err.message),
      );
      if (ctx && ctx.waitUntil) ctx.waitUntil(confirmation);
    }

    // Optional phone alert: never blocks or fails the request
    if (env.TELEGRAM_BOT_TOKEN && env.TELEGRAM_CHAT_ID) {
      const alert = sendTelegram(lead, env).catch((err) =>
        console.error("Telegram alert failed:", err && err.message),
      );
      if (ctx && ctx.waitUntil) ctx.waitUntil(alert);
    }

    return json({ ok: true });
  },
};

/* ---------------- input handling ---------------- */

function clean(value, max, keepNewlines = false) {
  if (typeof value !== "string") return "";
  let s = value.normalize("NFC");
  s = keepNewlines
    ? s.replace(/\r\n?/g, "\n").replace(/[\u0000-\u0009\u000B-\u001F\u007F-\u009F]/g, "")
    : s.replace(/[\u0000-\u001F\u007F-\u009F]/g, " ");
  s = s.replace(/[\u200B-\u200F\u202A-\u202E\u2066-\u2069]/g, ""); // invisible / bidi controls
  s = keepNewlines ? s.replace(/\n{3,}/g, "\n\n") : s.replace(/\s+/g, " ");
  return s.trim().slice(0, max);
}

function sanitize(raw) {
  const interest = clean(raw.interest, 40).toLowerCase();
  const page = clean(raw.page, 200);
  const formId = clean(raw.form_id, 60);
  const fill = Number(raw.fill_ms);
  return {
    name: clean(raw.name, LIMITS.name),
    company: clean(raw.company, LIMITS.company),
    email: clean(raw.email, LIMITS.email).toLowerCase(),
    phone: clean(raw.phone, LIMITS.phone),
    interest: SERVICES[interest] ? interest : "",
    service: SERVICES[interest] || "Nicht angegeben",
    message: clean(raw.message, LIMITS.message, true),
    page: /^\/[A-Za-z0-9/_.\-]*$/.test(page) ? page : "/",
    formId: /^[A-Za-z0-9:_\-]+$/.test(formId) ? formId : "unbekannt",
    fillMs: Number.isFinite(fill) ? fill : null,
    honeypot: clean(raw._gotcha, 200),
    lang: raw.lang === "en" ? "en" : "de",
  };
}

const URL_RE = /(?:https?:\/\/|www\.)\S+|\b[a-z0-9-]+\.(?:com|net|org|ru|cn|xyz|top|info|biz|io|co)\b/gi;
// Scripts that a sign maker in Graz realistically never receives enquiries in.
// Latin (German, Turkish, Bosnian/Croatian …) and Arabic are deliberately allowed.
const FOREIGN_SCRIPT_RE = /[\u0400-\u04FF\u3040-\u30FF\u3400-\u9FFF\uAC00-\uD7AF\u0E00-\u0E7F]/g;

function isSpam(lead) {
  if (lead.honeypot) return true;
  if (lead.fillMs === null || lead.fillMs < MIN_FILL_MS) return true;
  if (URL_RE.test(lead.name)) return true;
  URL_RE.lastIndex = 0;

  // e-mail addresses ("max@firma.com") are not links
  const urls = lead.message.replace(/\S+@\S+/g, " ").match(URL_RE) || [];
  if (urls.length > 1) return true;
  if (/<\s*\/?\s*[a-z][^>]*>|\[\/?(?:url|link|img|b)\b[^\]]*\]/i.test(lead.message)) return true;

  const text = lead.name + " " + lead.message;
  const letters = (text.match(/\p{L}/gu) || []).length;
  const foreign = (text.match(FOREIGN_SCRIPT_RE) || []).length;
  if (letters > 0 && foreign / letters > 0.3) return true;

  return false;
}

// Messages shown to the visitor, in the language of the page they used
const MESSAGES = {
  de: {
    name: "Bitte geben Sie Ihren Namen an.",
    email: "Bitte geben Sie eine gültige E-Mail-Adresse an.",
    phone: "Bitte prüfen Sie Ihre Telefonnummer.",
    message: "Bitte beschreiben Sie kurz Ihr Anliegen.",
  },
  en: {
    name: "Please enter your name.",
    email: "Please enter a valid email address.",
    phone: "Please check your phone number.",
    message: "Please briefly describe what you need.",
  },
};

function validate(lead) {
  const m = MESSAGES[lead.lang] || MESSAGES.de;
  if (lead.name.length < 2) return m.name;
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(lead.email)) {
    return m.email;
  }
  if (lead.phone) {
    const digits = lead.phone.replace(/\D/g, "").length;
    if (digits < 6 || digits > 15 || /[^\d\s+()\/.\-]/.test(lead.phone)) {
      return m.phone;
    }
  }
  if (lead.message.length < 5) return m.message;
  return null;
}

/* ---------------- delivery ---------------- */

function list(value) {
  return String(value)
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
}

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
}

function rows(lead) {
  return [
    ["Name", lead.name],
    ["Firma", lead.company || "–"],
    ["E-Mail", lead.email],
    ["Telefon", lead.phone || "–"],
    ["Interesse", lead.service],
    ["Nachricht", lead.message],
    ["Sprache", lead.lang === "en" ? "Englisch (englische Website)" : "Deutsch"],
    ["Formular", lead.formId],
    ["Seite", "https://gbreklamebau.com" + lead.page],
    ["Eingegangen", lead.received],
  ];
}

async function sendEmail(lead, env) {
  const subject = `Neue Anfrage: ${lead.name} – ${lead.service}`;
  const text = rows(lead)
    .map(([k, v]) => (k === "Nachricht" ? `\n${k}:\n${v}\n` : `${k}: ${v}`))
    .join("\n");

  const tableRows = rows(lead)
    .map(
      ([k, v]) =>
        `<tr><th align="left" valign="top" style="padding:6px 16px 6px 0;color:#6b7280;font-weight:600;white-space:nowrap">${escapeHtml(k)}</th>` +
        `<td style="padding:6px 0;white-space:pre-wrap">${escapeHtml(v)}</td></tr>`,
    )
    .join("");
  const html =
    `<div style="font-family:Arial,sans-serif;font-size:15px;color:#0d141c">` +
    `<h2 style="margin:0 0 16px">Neue Anfrage über die Website</h2>` +
    `<table cellspacing="0" cellpadding="0">${tableRows}</table>` +
    `<p style="margin-top:20px;color:#6b7280;font-size:13px">Antworten Sie direkt auf diese E-Mail, um ${escapeHtml(lead.name)} zu schreiben.</p>` +
    `</div>`;

  await postToResend(
    { from: env.LEAD_FROM, to: list(env.LEAD_TO), reply_to: lead.email, subject, text, html },
    env,
  );
}

// Confirmation to the visitor, in the language of the page they used.
// Fixed text only: the address is unverified, so nothing typed into the form
// (not even the name) may appear here, or the form could be used to send spam.
const CONFIRMATIONS = {
  de: {
    subject: "Ihre Anfrage bei G & B Reklamebau",
    paragraphs: [
      "Guten Tag,",
      "vielen Dank für Ihre Anfrage. Sie ist bei uns eingegangen und wir melden uns so schnell wie möglich bei Ihnen.",
      "Möchten Sie etwas ergänzen, zum Beispiel Fotos oder Maße? Antworten Sie einfach auf diese E-Mail oder rufen Sie uns an: +43 664 22 42 907 (Mo–Fr, 08:00–17:00).",
      "Mit freundlichen Grüßen",
    ],
    reason:
      "Sie erhalten diese E-Mail, weil Ihre Adresse im Kontaktformular auf gbreklamebau.com angegeben wurde. Waren Sie das nicht, können Sie sie ignorieren.",
  },
  en: {
    subject: "Your enquiry to G & B Reklamebau",
    paragraphs: [
      "Hello,",
      "Thank you for your enquiry. We have received it and will get back to you as soon as possible.",
      "Would you like to add anything, such as photos or measurements? Just reply to this email or call us: +43 664 22 42 907 (Mon–Fri, 08:00–17:00).",
      "Kind regards",
    ],
    reason:
      "You are receiving this email because your address was entered in the contact form on gbreklamebau.com. If this wasn’t you, you can ignore it.",
  },
};

// The owner's email signature, word for word. Used below both languages.
const SIGNATURE = {
  name: "Göksal Balikci",
  role: "Geschäftsführer",
  // PNG, because Outlook does not show WebP. Must be live on the website.
  logo: { src: "https://gbreklamebau.com/assets/images/email-logo.png", alt: "G & B Reklamebau Graz", width: 200, height: 116 },
  contact: [
    "Lichtwerbung | Leuchtkasten | LED-Buchstaben | Metallbau | Service | Montage",
    "G & B Reklamebau e.u Graz",
    "G & B Metallbau e.u Graz\nInh. Göksal Balikci\nPuchstrasse 145 T.5\nA-8055 Graz",
    "Tel.: +43 664 22 42 907\nEmail: office@gbreklamebau.com\nWeb: www.gbreklamebau.com\nFB: www.facebook.com/gbreklamebau/",
  ],
  legal: [
    "G & B Reklamebau Graz Inh. Göksal Balikci | UID-Nr.: ATU75610778 | GISA Handelsgewerbe: 31434096 | GISA Metallgewerbe: 35241133 | Gerichtsstand: Österreich-Graz\nAbfrage GISA: www.gisa.gv.at/",
    "WICHTIGER HINWEIS:\nDieses E-Mail enthält vertrauliche und/oder rechtlich geschützte Informationen. Wenn Sie nicht der richtige Adressat sind oder dieses E-Mail irrtümlich erhalten haben, informieren Sie bitte sofort den Absender und vernichten Sie dieses E-Mail. Das unerlaubte Kopieren sowie die unbefugte Weitergabe dieses E-Mails sind nicht gestattet.",
    "RISIKOHINWEISE:\nDie angegebenen Informationen dienen ausschließlich zu Informationszwecken und stellen weder eine Aufforderung, ein Anbot noch eine Annahme zum Abschluss eines Vertrages oder sonstigen Rechtsgeschäftes dar. Die G & B Reklamebau (Inh. Göksal Balikci) kann trotz sorgfältigster Recherche keinerlei Haftung für die Richtigkeit der angegebenen Daten und Informationen übernehmen.",
  ],
};

// Fixed text → HTML, with phone numbers, emails and www addresses as links
function toHtml(s) {
  return escapeHtml(s)
    .replace(/\+[\d ]{8,}\d/g, (m) => `<a href="tel:${m.replace(/ /g, "")}" style="color:inherit">${m}</a>`)
    .replace(/[\w.-]+@[\w-]+(?:\.[\w-]+)+/g, (m) => `<a href="mailto:${m}" style="color:inherit">${m}</a>`)
    .replace(/\bwww\.[\w-]+(?:\.[\w-]+)+[\w/-]*/g, (m) => `<a href="https://${m}" style="color:inherit">${m}</a>`)
    .replace(/\n/g, "<br>");
}

async function sendConfirmation(lead, ip, env) {
  if (env.CONFIRM_LIMIT) {
    for (const key of ["ip:" + ip, "to:" + lead.email]) {
      const { success } = await env.CONFIRM_LIMIT.limit({ key });
      if (!success) {
        console.warn("Confirmation skipped: rate limit");
        return;
      }
    }
  }

  const c = CONFIRMATIONS[lead.lang] || CONFIRMATIONS.de;
  const sig = SIGNATURE;
  const small = [...sig.legal, c.reason];
  const text = [...c.paragraphs, `${sig.name}\n${sig.role}`, ...sig.contact, ...small].join("\n\n");
  const paras = (items, style) => items.map((p) => `<p style="margin:0 0 16px${style || ""}">${toHtml(p)}</p>`).join("");
  const html =
    `<div lang="${lead.lang}" style="font-family:Arial,sans-serif;font-size:15px;line-height:1.5;color:#0d141c;max-width:600px">` +
    paras(c.paragraphs) +
    `<div lang="de">` +
    `<p style="margin:0 0 16px"><strong>${escapeHtml(sig.name)}</strong><br>${escapeHtml(sig.role)}</p>` +
    `<p style="margin:0 0 16px"><img src="${sig.logo.src}" alt="${escapeHtml(sig.logo.alt)}" width="${sig.logo.width}" height="${sig.logo.height}" style="display:block;border:0"></p>` +
    paras(sig.contact, ";font-size:14px") +
    paras(sig.legal, ";font-size:11px;color:#6b7280") +
    `</div>` +
    paras([c.reason], ";font-size:11px;color:#6b7280") +
    `</div>`;

  await postToResend(
    {
      from: env.CONFIRM_FROM,
      to: [lead.email],
      reply_to: list(env.CONFIRM_REPLY_TO || env.LEAD_TO),
      subject: c.subject,
      text,
      html,
      // Asks out-of-office responders not to answer
      headers: { "Auto-Submitted": "auto-replied", "X-Auto-Response-Suppress": "All" },
    },
    env,
  );
}

async function postToResend(message, env) {
  const res = await fetchWithTimeout("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${env.RESEND_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(message),
  });
  if (!res.ok) {
    throw new Error(`Resend ${res.status}: ${(await res.text()).slice(0, 300)}`);
  }
}

async function sendTelegram(lead, env) {
  const text =
    `Neue Anfrage: ${lead.name} (${lead.service})\n` +
    `${lead.phone || lead.email}\n\n` +
    lead.message.slice(0, 300);
  await Promise.all(
    list(env.TELEGRAM_CHAT_ID).map(async (chatId) => {
      const res = await fetchWithTimeout(
        `https://api.telegram.org/bot${env.TELEGRAM_BOT_TOKEN}/sendMessage`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ chat_id: chatId, text, disable_web_page_preview: true }),
        },
      );
      if (!res.ok) throw new Error(`Telegram ${res.status}`);
    }),
  );
}

/* ---------------- helpers ---------------- */

async function fetchWithTimeout(url, init) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), OUTBOUND_TIMEOUT_MS);
  try {
    return await fetch(url, { ...init, signal: controller.signal });
  } finally {
    clearTimeout(timer);
  }
}

function json(body, status = 200, headers = {}) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      ...headers,
    },
  });
}
