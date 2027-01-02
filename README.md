# whythenoise-website
WHY THE NOISE – Official Artist Website

Static, responsive official artist website published with GitHub Pages from main / root. Italian is the default; English (/en/), Romanian (/ro/) and Korean (/ko/) have separate crawlable static URLs. Legacy ?lang=en links redirect to the corresponding English page, preserving campaign parameters.

## Maintenance
- Update the six featured release cards in index.html, en/index.html, ro/index.html and ko/index.html together; catalog.json remains a reference manifest. The cards are rendered as static HTML so they are discoverable even without JavaScript. Keep the four discography pages synchronized.
- Each language has native static copy. English pages are in en/ (Christmas: en/christmas/); Romanian pages are in ro/ (Christmas: ro/craciun/); Korean pages are in ko/ (Christmas: ko/christmas/). Update titles, descriptions, localized navigation, social metadata, structured data and visible copy in all relevant pages when editing.
- Keep creator's personal name only in the four press-kit pages and the linked press PDFs. Use artist-brand text elsewhere; review the privacy contact link to the press kit.
- Use intrinsic image dimensions and responsive srcset variants (320w/480w/800w where useful), eager-loading only the first content image and lazy-loading lower images. Retain the original art for high-resolution visitors and press downloads.
- Keep the matching self-referencing canonical and reciprocal hreflang links in each language version and update sitemap.xml when URLs change.
- Update the localized press pages and the original PDF together if metadata changes. The original Fuori posto press kit remains available; refresh the separate bilingual 2027 artist overview whenever the campaign focus changes.
- Use assets/ for promotional images. Do not upload unpublished master audio.
- Official contact: contact@whythenoise.it. Preserve Instagram as an alternative contact.
- Domain: whythenoise.it is the verified custom domain. Preserve the CNAME file and existing mailbox DNS settings.

## 2027 campaign tracking
Use the following canonical landing pages for owned social links. Replace `SOURCE` with instagram, tiktok, youtube or facebook and `CONTENT` with a unique post identifier. Use UTMs on incoming campaign links, never on internal navigation. No paid promotion is required.

- prima_o_poi: https://whythenoise.it/come-i-jalisse-a-sanremo/?utm_source=SOURCE&utm_medium=organic_social&utm_campaign=prima_o_poi&utm_content=CONTENT
- mi_ami_come_gucci: https://whythenoise.it/mi-ami-come-gucci/?utm_source=SOURCE&utm_medium=organic_social&utm_campaign=mi_ami_come_gucci&utm_content=CONTENT
- geotdora_kr: https://whythenoise.it/ko/fuori-posto/?utm_source=SOURCE&utm_medium=organic_social&utm_campaign=geotdora_kr&utm_content=CONTENT
- fuori_posto: https://whythenoise.it/?utm_source=SOURCE&utm_medium=organic_social&utm_campaign=fuori_posto&utm_content=CONTENT

GA4 events after analytics consent: `music_click` (music-platform outbound click, not a confirmed stream), `reel_click`, `campaign_landing_click`, `social_click`, `presskit_download`, `spotify_player_open`, and `christmas_landing_click`. Set `music_click` as a key event in GA4 after verifying it in Realtime. `campaign_name` is a custom parameter; register as an event-scoped custom dimension if needed. Keep the existing consent-first loader and never include personal identifiers in UTM parameters.

2027 discography verification: Spotify artist discography, YouTube Official Artist Channel / Releases and YouTube Music album, Apple Music artist catalog and Deezer artist discography were checked on 2027-01-01. Every release has verified Spotify, YouTube, YouTube Music (official audio video IDs), Apple Music, Amazon Music and Deezer links. Track-level Deezer is consolidated at album level. The Gucci Amazon release URL is the verified AU storefront; link retained until the Italian storefront is confirmed. No links point to unverified artist names.

