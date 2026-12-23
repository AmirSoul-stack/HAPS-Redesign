# High Altitude Property Services website

Four pages in plain HTML, CSS and JavaScript. No build step.

| Page | File |
| --- | --- |
| Home | `index.html` |
| Services | `services.html` |
| How we work | `how-we-work.html` |
| Private consultation | `consultation.html` |

- `assets/site.js`: menu, hero video, 52-week calendar, sample report and form
- `assets/site.css`: fonts and shared styles

## Good to know

- **Form:** it opens the visitor's email app with the request written to the office. To collect requests directly, replace the `location.href` line in `assets/site.js` with a call to a form service.
- **Referral links:** add `?ref=jane-smith` to the consultation page address to fill in "Who referred you?".
- **Search engines:** each page has a `noindex` line so this address does not compete with highaltitudepropertyservices.com. Remove it, and update the `og:` addresses, when the site moves to that domain.
