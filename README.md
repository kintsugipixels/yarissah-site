# Yarissah — Official Artist Website

A single-page golden-hour modern Americana / country website for **Yarissah**, built with clean, dependency-free HTML, CSS, and JavaScript.

## How to Customize Content

All artist details, streaming links, tracks, lyrics, bio, and AI disclosure copy live in [`data.js`](./data.js):

1. **Artist Info & Streaming Links:** Update `YARISSAH_DATA.artist` with real Spotify, Apple Music, and YouTube URLs and your contact email.
2. **Songs & Embedded Players:** Edit the `tracks` array in `data.js`:
   - Set `vocalType` to `"yarissah"` (shows the **Yarissah Vocals** badge) or `"early-ai"` (shows the **Early AI Vocal** badge).
   - Paste an embed URL into `embedUrl` (for example, a Spotify embed URL like `https://open.spotify.com/embed/track/...` or a YouTube/Apple Music embed URL) to display an inline player directly inside the track card.
   - Replace `lyrics` with the full lyrics for each song.
3. **Photos:** Replace `assets/hero.jpg` and `assets/about.jpg` with Yarissah's own photography when ready.
4. **Contact & Mailing List:** Hook `#contactForm` up to a static form handler (such as Netlify Forms or Formspree) and `#newsletterForm` to your email provider (such as Buttondown, Mailchimp, or ConvertKit) when deploying.

## Preview Locally

Run any static server from this folder, for example:

```bash
python3 -m http.server 8765
```

Then open `http://localhost:8765`.
