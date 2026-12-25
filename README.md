# Northgate Dental Studio

**Concept demo — fictional clinic, built to show booking-website design.**
No real clinic, patients or reviews. Plain HTML, CSS and JavaScript, no build step.

## Run
Open `index.html`, or run `python -m http.server 8000` and visit http://localhost:8000

## File map
| File | Purpose |
|---|---|
| `index.html` | Page structure and static text |
| `css/styles.css` | Design; colours at the top |
| `js/config.js` | Clinic details, hours, currency (UK and Pune presets) |
| `js/data.js` | Services, prices, dentists, FAQs, sample reviews |
| `js/booking.js` | Dates, slots, validation, confirmation |
| `js/app.js` | Rendering and JSON-LD |

## Customise for a real clinic
1. Edit `js/config.js` (for India, use the Pune preset).
2. Replace services, prices, dentists and FAQs in `js/data.js`.
3. Replace sample reviews only with genuine ones used with permission, and change that heading.
4. In `index.html`, update the title, description, Open Graph tags, headline fallback text and trust bar. Remove the `noindex` tag, demo wording and footer label.
5. Add `og:url` and `og:image` once hosted. Social crawlers read the static tags, not JavaScript.

## Limits
- Bookings are **not** sent or saved. A real site needs a backend or booking service to check availability and prevent double bookings, plus a privacy notice.
- Times use the visitor's device clock. Holidays are not handled.
