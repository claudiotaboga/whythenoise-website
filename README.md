# whythenoise-website
WHY THE NOISE – Official Artist Website

Static, responsive official artist website published with GitHub Pages from main / root. Italian is the default, with an English interface toggle; Romanian and Korean have separate crawlable URLs.

## Maintenance
- Edit catalog.json to update releases, images and verified direct streaming links. The catalog is loaded from the root in every language. Optional status.ro and status.ko strings override the localized defaults. Keep the static HTML catalog fallback in index.html, ro/index.html and ko/index.html synchronized for SEO and visitors without JavaScript.
- Italian and English interface copy use data-it / data-en. Romanian pages are in ro/ (Christmas: ro/craciun/); Korean pages are in ko/ (Christmas: ko/christmas/). Update titles, descriptions, localized navigation and visible copy in all relevant pages when editing.
- Keep the matching self-referencing canonical and reciprocal hreflang links in each language version and update sitemap.xml when URLs change.
- Update the localized press pages and the original PDF together if metadata changes. The downloadable PDF remains the original press kit.
- Use assets/ for promotional images. Do not upload unpublished master audio.
- Official contact: contact@whythenoise.it. Preserve Instagram as an alternative contact.
- Domain: whythenoise.it is the verified custom domain. Preserve the CNAME file and existing mailbox DNS settings.
