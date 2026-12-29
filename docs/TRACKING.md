# Tracking: GTM, GA4 and Google Ads

Nothing is tracked while `gtmId` in `content/site.mjs` is empty (the current
state). There is no consent banner and no Google request until it is set.

## Before you switch it on

1. Update `datenschutz.html`, section 4: name the GA4 property, Google Ads
   (if used), retention period, and the consent-based legal basis. The
   paragraph there already describes consent-only loading; check it matches
   the tags you add.
2. Create a GTM web container. Put its ID in `content/site.mjs`
   (`gtmId: "GTM-XXXXXXX"`), run `npm run build`, deploy.

## How consent works (`assets/js/consent.js`)

- Consent Mode v2 defaults are set inline in `<head>` before anything else:
  `ad_storage`, `ad_user_data`, `ad_personalization`, `analytics_storage` all
  `denied` (`wait_for_update: 500`), plus `ads_data_redaction`.
- The GTM script is **not** loaded until the visitor accepts. It is a
  hard block, not only Consent Mode.
- Choice is stored in `localStorage` (`gb-consent-v1`). "Cookie-Einstellungen"
  in the footer reopens the banner. Withdrawing deletes Google cookies (`_ga*`, `_gid`, `_gcl*` …)
  and reloads the page.
- No CSP nonce is used. If you add a Content-Security-Policy header later,
  allow `www.googletagmanager.com` and `www.google-analytics.com` (and the
  Ads domains), plus the inline consent-default script by hash.

## dataLayer events

All events carry `page_path`; all except `map_loaded` also carry `page_language`.

| Event | When | Extra parameters |
| --- | --- | --- |
| `generate_lead` | Quote form delivered (not for filtered spam) | `form_id`, `form_location`, `lead_service`, `lead_channel` |
| `click_phone` | Click on any `tel:` link | `link_url`, `link_text`, `click_location` |
| `click_email` | Click on any `mailto:` link | same |
| `click_whatsapp` | Click on a `wa.me` link | same |
| `click_quote_cta` | Click on a link to `/kontakt` or `#anfrage` | same |
| `map_loaded` | Visitor loads the Google Map on /kontakt | none |

`click_location` comes from the nearest `data-track-location` attribute:
`header`, `hero`, `sticky_bar`, `footer`, `cta_section`, `service_intro`,
`faq`, `contact`, `contact_form`, `post_related`, or `page` if none.

## GTM setup

Variables (Data Layer Variable, version 2): `form_location`, `lead_service`,
`lead_channel`, `click_location`, `link_url`, `page_path`, `page_language`.

Triggers (Custom Event): one per event name above, or one regex trigger
`^(click_phone|click_email|click_whatsapp|click_quote_cta)$`.

Tags:

- **Google tag** (GA4 measurement ID), trigger: Initialization – All Pages.
- **GA4 Event** `{{Event}}` on the custom-event triggers, passing the
  variables above as event parameters.
- **Google Ads Conversion** (optional) on `generate_lead` (primary) and
  `click_phone` (secondary). Turn on Enhanced Conversions only after updating
  the privacy policy.

## GA4

- Mark `generate_lead` as a key event. Optionally `click_phone` and
  `click_whatsapp`.
- Register custom dimensions (event scope): `form_location`, `lead_service`,
  `click_location`.
- Data retention 14 months; IP data is not stored by GA4.

## Testing

GTM Preview (Tag Assistant) → accept the banner → submit the form with real
data or click the phone number → check the event and its parameters, then
GA4 DebugView.
