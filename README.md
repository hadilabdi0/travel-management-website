# Go Fly Travel — Visa Application Portal

A responsive, multi-step visa application form built with HTML, CSS and vanilla JavaScript.

## Features
- Responsive layout for desktop, tablet and mobile.
- Four-step guided form with progress indicator and back/continue navigation.
- Field validation and date checks: birth date not in the future and applicant at least 18, issue date not in the future, passport not expired, travel dates not in the past, and passport valid through the whole trip.
- Automatic calculation of length of stay.
- Supporting document selection.
- Review screen before completion.
- Travel advice on hotels and destinations.
- Complete English/Arabic (RTL) translation of the welcome page, form, review, error messages and confirmation screen. The chosen language is remembered.
- Simulated submission: Finish shows a short “submitting” state, then a confirmation screen with a unique reference number (GFT-YYMMDD-XXXXXX), a summary, copy and print buttons.  
- Accessible labels, keyboard focus styles, live validation messages and reduced-motion support.
- Full set of fields from the paper visa form: personal, passport, contact, trip, companions, dependents and fee payment details.

- Help center (#help): FAQ, date rules, checklist and contact card, fully bilingual. Opened from the sidebar, the support card and the welcome page's "Need help?" button.
- Saved progress: typed entries and added travellers are kept in sessionStorage so a refresh does not erase them. Uploaded files
