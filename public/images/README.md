# IMAGE ASSET SYSTEM & PORTRAIT REPLACEMENT GUIDE

This folder contains the visual assets for the cinematic 3D portfolio.

---

## 1. Foreground Portrait (`public/images/portrait.png`)

The hero section uses an **Apple iPhone Lock Screen Depth Effect**, where your photo stands physically in front of your oversized name, with your head and shoulders overlapping the typography.

### How to use your own photo:

1. **Take or select a portrait photo:**
   - A front or 3/4 angle portrait (bust or half-body shot).
   - Good lighting with clear contrast between you and the background.
   - High resolution (e.g., at least 1000px wide by 1400px tall).

2. **Remove the background (make it a transparent cutout):**
   - **Option A (iOS Photos App):** On iPhone / iPad, open your photo in the Photos app, long-press on your body/portrait, and tap **Share → Save as Image** or **Copy**. This creates a PNG cutout with transparent background.
   - **Option B (macOS Preview / Quick Look):** Open image in Preview → Tools → Remove Background.
   - **Option C (Free Web Tools):** Use [remove.bg](https://www.remove.bg), [adobe.com/express/feature/image/remove-background](https://www.adobe.com/express/feature/image/remove-background), or Photopea.
   - **Option D (Photoshop / Affinity):** Use Subject Select → refine edges with soft brush → export as transparent PNG or WebP.

3. **Save your file:**
   - Save the file as `portrait.png` directly in this directory (`public/images/portrait.png`).
   - Done! Next.js will automatically display your real portrait with the exact same 3D depth, parallax, and lock screen overlap!

---

## 2. Project Previews (`public/images/projects/`)

Place project screenshots or mockups here:
- `project-aura.jpg` (or `.png`)
- `project-lumina.jpg`
- `project-nexus.jpg`
- `project-hyperion.jpg`

Recommended aspect ratio: **16:10 or 16:9** (e.g., 1200×750 or 1920×1080).

---

## 3. Editing Text, Links, and Data

To update your name, bio, skills, timeline, and links, edit:
📁 `src/data/portfolio.ts`
All portfolio content is centralized there in a single file!
