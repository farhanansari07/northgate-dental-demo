# Northgate Dental Studio

Portfolio website concept for a calm, contemporary dental practice. Built with plain HTML, CSS and JavaScript; there is no build step.

## Run locally

Open `index.html`, or run `python -m http.server 8000` and visit `http://localhost:8000`.

## Files

| File | Purpose |
| --- | --- |
| `index.html` | Page structure, metadata and content sections |
| `css/styles.css` | Responsive visual system and layout |
| `js/config.js` | Clinic contact details, currency and opening hours |
| `js/data.js` | Services, guide fees and FAQs |
| `js/booking.js` | Appointment availability, validation and request confirmation |
| `js/app.js` | Content rendering, links and structured data |

## Before using for a real practice

- Replace the fictional clinic details in `js/config.js` and review all service descriptions and fees in `js/data.js`.
- Use real team photography and only publish genuine patient feedback with permission.
- Connect the form to a booking provider or secure backend. The current form is a front-end demo and does not save, send or reserve appointments.
- Add a privacy notice and confirm accessibility, clinical, advertising and local regulatory requirements.
- Update the page metadata and footer concept label in `index.html` once the site represents a real practice. Add the canonical URL and social sharing image after deployment.

## Demo limitations

Contact details, availability and fees are fictional. Appointment times are generated in the visitor's device time zone, and the demo does not prevent double booking.
