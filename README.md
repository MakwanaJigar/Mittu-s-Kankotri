# ચિ. ડૉ. મિત્તલ સંગ ચિ. ધ્રુવ — Animated Wedding Kankotri

Shubh Vivah · Thursday 28-01-2027 (Vikram Samvat 2083, Posh Vad 7) · Gomati Party Plot, Fatehpura Bypass, Mehsana-2.
All content comes from the family's printed card and is written in Gujarati. The couple's names and the section headings stay in English script lettering.

A mobile-first, animated wedding invitation in plain HTML, CSS and JavaScript (no frameworks, no libraries). It recreates the reference video's flow:

1. **Cover**: sage-green embossed double doors with a "Tap to open" plaque. Tapping swings the doors open in 3D.
2. **Curtains**: ivory satin curtains part to reveal the garden scene (balustrade, fountain, cypress trees, rose urns, tied-back drapes).
3. **Hero text**: the Ganesha emblem fades in, then "Together with their families". The names are written by hand, followed by the flourish and "Are getting married".
4. **Invitation card**: hanging lanterns and an arched, pearl-bordered frame with the shloka, parents' names, date and venue.
5. **Save the date**: a scratch-to-reveal heart (touch or mouse) with a petal burst, plus a "Save the date" calendar (.ics) button.
6. **The Celebrations**: event cards for Haldi, Mehendi, Sangeet and Wedding, each with an illustration and a map link.
7. **Countdown**: "Our Forever", a live countdown in arched tiles.
8. **Our Moments**: a photo carousel in an ornate green frame, with arrows, swipe, dots and thumbnails.
9. **RSVP**: "Will You Join Us?" form (accept/decline, guests, message).
10. **Thank you** card with "Send a blessing" (a butterfly flies up), then the garden finale with fluttering butterflies.

The page also has falling rose petals, an auto-scroll mode (it waits at the scratch heart, and scratches it by itself if nobody does), a pause button, and a music toggle.

## Run locally

Any static server works. From this folder:

```powershell
npx --yes http-server -p 8080 -c-1
```

or, with Python installed:

```powershell
python -m http.server 8080
```

Then open http://localhost:8080 on your computer. To test on a phone, open `http://<your-PC-IP>:8080` while both devices are on the same Wi-Fi.

Opening `index.html` directly by double-clicking also works.

## Project structure

```
index.html          all content (names, text, events, dates)
style.css           layout, theme colours, responsive rules, CSS animations
script.js           intro sequence, reveals, scratch card, countdown, gallery, RSVP, petals, auto-scroll, music
assets/fonts/       self-hosted Great Vibes, Lora, Noto Serif Devanagari, Noto Serif Gujarati (+ fonts.css)
assets/svg/         all artwork (original vector illustrations)
assets/images/      put your real photos here
assets/audio/       put your music here (optional)
```

## Customising

- **Names, families, text, venues and event details**: edit `index.html`.
- **Countdown target**: the `data-target` attribute on `<section id="countdown">` (ISO date with timezone).
- **Calendar file** (Save the date button): `CONFIG.event` at the top of `script.js`.
- **Photos**: copy your photos to `assets/images/` (portrait, about 4:5, ~1200 px wide JPG/WebP). Then change the four `src="assets/svg/photo-N.svg"` in the gallery section of `index.html` to point at them. The bundled photos are illustrated placeholders.
- **Music**: copy an mp3 to `assets/audio/music.mp3` and set `music: 'assets/audio/music.mp3'` in `CONFIG` (top of `script.js`). Without it, a soft generated santoor-style melody with a tanpura drone plays after the doors are tapped. Browsers only allow sound after a tap.
- **Colours**: CSS variables at the top of `style.css` (`--sage`, `--mauve`, `--gold`, …).
- **Gujarati text**: Noto Serif Gujarati is bundled, so Gujarati typed anywhere in `index.html` renders correctly. The reference itself uses a Sanskrit (Devanagari) shloka, which uses Noto Serif Devanagari.
- **Artwork**: every SVG is in `assets/svg/` and can be edited in any vector editor (Figma, Illustrator, Inkscape).

## Notes

- **RSVP**: answers are saved in the guest's own browser (`localStorage`) and confirmed on screen. To collect them centrally, point the form's submit handler in `script.js` at a Google Form, Formspree or your own endpoint.
- **Content source**: text, names, ceremonies and timings come from the printed card. The card gives no venue for Mandap Muhurat and Ras Garba, so none is shown for those two. It also has no RSVP deadline, so the RSVP section just says "આપની હાજરી જણાવશો". The countdown counts down to Hast Melap (28-01-2027, 7:30 pm IST).
- **Reduced motion**: `prefers-reduced-motion` is respected, which turns animations off.
- **Tested in Chromium** at 320×568, 375×812, 812×375 (landscape), 768×1024 and 1280×800: no horizontal scroll and no console errors.
