# Personalizing Your Anniversary Website ❤️

Everything you need to customize—photos, captions, dates, timeline memories, your love letter, and background music—lives in **one simple file**:

`src/data/anniversaryData.js`

---

## Step 1: Adding or Changing Photos
All 36 images from your folder are already copied into `public/photos/` as `memory-01.jpeg` through `memory-36.jpeg`.

- To **add a new photo**:
  1. Copy your image file (e.g. `date-night.jpg`) into `public/photos/`.
  2. Open `src/data/anniversaryData.js` and add a new entry inside `galleryPhotos` (or update the `src` of an existing one to `'./photos/date-night.jpg'`).

---

## Step 2: Updating Captions, Dates & Occasions
In `src/data/anniversaryData.js`, look for `galleryPhotos`:
- Change `caption` to your handwritten Polaroid caption.
- Change `date` to the real date (e.g. `'18 Dec 2024'`).
- Change `category` to one of: `'Chapter Highlights'`, `'Date Days'`, `'Candid & Funny'`, `'Little Moments'`, `'Forever Favourites'`.
- Change `storyNote` to the full story shown when your partner clicks the Polaroid.

---

## Step 3: Personalizing the 4 Relationship Chapters
In `src/data/anniversaryData.js`, edit `timelineChapters`:
1. **Started as Enemies 😈**
2. **Then Became Friends 🤝**
3. **Turned Into Best Friends 🫂**
4. **And Then You Became My Life ❤️**

Update each chapter's `date`, `memory`, `captionNote`, and `photos`.

---

## Step 4: Writing Your Special Moments & Love Letter
- Edit `specialMoments` for the 5 milestone cards (`Our first conversation`, `Our first picture together`, `Our funniest moments`, `Our favourite memories`, `The moments I never want to forget`).
- Edit `loveLetter` (`salutation`, `paragraphs`, `signoff`) with your own heartfelt words.
- Edit `specialReasons` to customize the interactive flip cards.

---

## Step 5: Adding Your Own Background Song (Optional)
Right now, the site plays a built-in soft romantic piano melody. To use your own song:
1. Create a folder `public/music/` and place your MP3 inside as `our-song.mp3`.
2. In `src/data/anniversaryData.js`, change `customAudioSrc: null` to `customAudioSrc: './music/our-song.mp3'`.

---

## Running & Building the Website
- **Preview locally:** `npm run dev`
- **Build for hosting (Vercel / Netlify / GitHub Pages):** `npm run build` (outputs to `dist/`)
