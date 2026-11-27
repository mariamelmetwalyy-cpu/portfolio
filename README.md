# Mariam Elmetwally — Portfolio

Files: index.html, style.css, script.js, images/ (profile.jpg, certificates/)

## Run locally
Open index.html in a browser, or run `python3 -m http.server` in this folder and visit http://localhost:8000
(Fonts load from Google Fonts, so an internet connection gives the intended look. The feedback form needs a server URL like the one above, or the live site, to submit.)

## Profile photo
Replace `images/profile.jpg` with a new photo, keeping the same file name. Portrait (about 4:5) works best; the crop favors the top of the image so the face stays visible.

## Certificates
1. Put the image in `images/certificates/`.
2. Add one entry to the `CERTIFICATES` list at the top of `script.js` (title, issuer, date, detail, image, alt).
The gallery card and click-to-enlarge preview are created automatically.

## Projects, experience, contact
Edit the matching blocks in `index.html` (look for the HTML comments). Project Arabic text lives inside each `.post` block; the modal copies it automatically.

## Feedback form (real delivery)
Feedback is posted to a form service and delivered to you privately. It is never shown on the site. In `script.js`, fill in `FEEDBACK_CONFIG`:
- **Formspree:** create a form at formspree.io, then set `endpoint: 'https://formspree.io/f/YOUR_FORM_ID'`
- **Web3Forms:** get a free access key at web3forms.com, then set `endpoint: 'https://api.web3forms.com/submit'` and `accessKey: 'YOUR_ACCESS_KEY'`
Until one is set, the form shows a "not connected" message instead of a fake success.
