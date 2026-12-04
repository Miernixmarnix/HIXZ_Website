# HIXZ Website — Handoff Summary

Paste this at the start of a new chat to pick up where we left off.

---

## 1. Context

I'm Marnix, I run **HIXZ** — guided hiking + cinematic filming in Aruba (hixzofficial.com, @hixzofficial on all platforms).
The website is a static site hosted on **GitHub Pages**, repo **Miernixmarnix/HIXZ_Website**, custom domain hixzofficial.com (no www).

**My computer folder (connected to Claude):** `C:\Users\Momo\Documents\GitHub\HIXZ_Website`

---

## 2. How we work (the flow that works — keep it)

1. I describe a change, or send photos/files in chat.
2. **Claude edits the files directly in my connected folder** (no zip files, no copy-paste).
3. Claude tests changes before handing them over (renders pages at desktop + phone size, checks links, checks dates/expiry logic).
4. **I open GitHub Desktop → write a summary → Commit to main → Push origin.**
5. Wait ~1 minute for GitHub Pages, then hard refresh (Ctrl+Shift+R).

**Pitfalls we hit repeatedly — check these first if something "didn't work":**
- **Committing is not publishing.** The change only goes live after **Push origin**. "No local changes" usually means it's committed but unpushed.
- If I uploaded files through github.com, my computer is behind → **Fetch origin, then Pull origin, then Push**.
- If GitHub Desktop offers a **force push → always Cancel.** A normal push is correct.
- Never click **Discard changes** (it has wiped Claude's edits before).
- If a file Claude just wrote still looks old, wait a few seconds and re-check; the read can be stale.
- Merge conflict on an image = same filename added in two places; pick one side, then Continue merge.

---

## 3. Site structure

| File | What it is |
|---|---|
| `index.html` | Homepage: hero, trail cards, email-unlock for secret trails, video grid |
| `unlocked.html` | VIP version of the homepage, unlocked after email signup. `noindex` so Google can't bypass the signup |
| `booking.html` | Hike packages, booking flow, Aruba fun facts, waiver link |
| `generic.html` | About Me page (banner + "The HIXZ Mission" blocks + filming packages) |
| `gallery.html` | **NEW** photo gallery with lightbox |
| `links.html` | Link-in-bio page for social profiles |
| `404.html` | Branded "You've wandered off the trail" page |
| `maps/map-*.html` | Leaflet trail maps, each loads a GPX file |
| `GPX/` | Trail route files (all currently from AllTrails) |
| `images/`, `videos/` | Media |
| `sitemap.xml`, `robots.txt` | SEO |

**Key mechanisms built:**
- **Auto-expiring hike cards.** Each card has `data-expires="YYYY-MM-DDTHH:MM:SS-04:00"` (Aruba time). The card hides itself after that moment; when no cards are left, a "Packages Coming Soon" block appears automatically. Old cards are kept commented out in the file as templates.
- **GoatCounter analytics** (cookieless) on every page → dashboard at hixzofficial.goatcounter.com
- **Google Search Console**: domain property `hixzofficial.com`, sitemap submitted and succeeding.
- **Footer phone button**: big green pill, `tel:+2976616966`, on index + unlocked + gallery.
- **Email unlock** uses EmailJS to send a welcome email.

---

## 4. Brand

- Background **#1E2B22**, accent **#5EA66E**, text **#FFFFFF**
- Support: **#050A06** (near-black panels), **#4A8559** (hover)
- Fonts: **Archivo Black** (headings), **Inter** (body)

---

## 5. Image workflow

Slots use CSS `object-fit: cover`, so **the site crops automatically** — don't pre-crop to a fixed shape.

- Upload **landscape**, subject roughly centred
- Resize so the **longest side is 1600 px** (hero image: 2000–2400 px)
- MozJPEG **quality 70–75**, aim **under ~350 KB** (hero may be ~500 KB)
- Easiest path: **send Claude the original**; Claude resizes, compresses, names it and wires it in.
- Files sent in chat arrive at full quality. Moving/renaming my personal copy afterwards does **not** affect the site — the site uses its own copy inside the repo folder.

---

## 6. What's been done so far

- Fixed all social links to @hixzofficial; restored `bookhixz@gmail.com` as the contact email
- Added trail cards + map pages for **HIXZ Trail** (formerly Spooky Trail, Pos Chiquito) and **Ayo Rock Formations**
- Built the **auto-expire hike card system** + ran several hikes through it (HIXZ Trail Sept/Oct, free filmed promo hike, Natural Bridge group hike)
- **SEO**: meta descriptions, canonical URLs, sitemap.xml, robots.txt, noindex on the VIP page
- **GoatCounter** analytics added; **custom 404 page**
- Map cleanup: removed dead photo popups, replaced blocking browser alerts with styled messages, removed a missing `banner.jpg` reference
- Compressed the six homepage background videos (26 MB → 10 MB)
- Replaced the booking page YouTube embed; refreshed the Aruba fun facts
- **About Me section rebuilt**: new coastline group photo, new cave filming photo as a third block, banner crop adjusted to `center 40%` and switched off `background-attachment: fixed` (it failed to render on my desktop Chrome)
- **New homepage hero**: `images/HeroBlackstone.jpg` (also updates the preload + social share preview)
- **Photo gallery page** built: responsive grid, lightbox with keyboard/swipe nav, lazy loading, linked in every page's menu, added to sitemap

---

## 7. Open items / next ideas

**Waiting on me:**
- Send 8–15 best photos + location names → Claude builds out the gallery properly (thumbnails + full-size, stored in `images/gallery/`)
- **Check the gallery captions** — they were guessed from filenames and some may be wrong
- Add `images/DiffGroupNB.jpg` (booking page "Coming Soon" card already points at it, with a fallback until it exists)
- Add `images/AyoRocks.jpg` (Ayo trail card falls back to another photo until then)
- Record my **own GPX routes** with the Geo Tracker app — all current GPX files came from AllTrails, so I can't honestly claim I mapped them
- **EmailJS**: restrict sending to hixzofficial.com + add a rate limit (still not done)

**Ideas we agreed are worth doing:**
- Refresh stale trail card photos (Conchi uses `NaturalBridge.jpg`, Malmok uses `Park.jpg`)
- Reviews / testimonials section once Viator or Google reviews exist
- "What to bring" / FAQ block on the booking page
- Refresh the six video tiles with newer footage
- Gallery categories + photo→trail links once there are 20+ photos

**Housekeeping notes:**
- The booking page's "How booking works" still describes Arubabank payment, which doesn't fit free hikes
- `images/BackgroundBlackstone.jpg` is now unused (replaced by the hero)
- Conchi, Dos Playa and Jamanota are inside Arikok National Park — I'm not pursuing ACF permits, so they stay as free trail guides, never sold as guided tours

---

## 8. How I like to work

- Direct, honest feedback; push back if I'm about to make a bad call
- Clear step-by-step instructions
- Keep me disciplined on scope — one or two things per session
- ~2-hour sessions, steady progress over rushing
