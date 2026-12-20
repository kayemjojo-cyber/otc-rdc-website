# VIDEO.md — how OTC adds its own footage

The site is ready for video, but it ships **without any**. Every video slot shows a
real OTC photo (the poster) and downloads nothing extra. When OTC films its own
work, drop the files in and add a few lines of configuration. Nothing else in the
code changes.

**Rules (client decision): only OTC's own footage. No AI-generated video, no stock
footage, no upscaling.** If a clip is smaller than the target size, export it at its
own size.

## 1. The slots

| Slot name        | Where it shows                          | Shot idea (real site, real OTC team)            | Length |
|------------------|-----------------------------------------|-------------------------------------------------|--------|
| `hero-video`     | Hero, world "Vidéosurveillance"          | Slow pan on an installed camera, then the monitor | 6–10 s loop |
| `hero-acces`     | Hero, "Contrôle d'accès"                 | A badge or fingerprint opens a door              | 6–10 s |
| `hero-perimetre` | Hero, "Clôture électrique"               | Tracking shot along an installed fence           | 6–10 s |
| `hero-alarme`    | Hero, "Alarmes et incendie"              | Fire panel / siren test, detector close-up       | 6–10 s |
| `hero-reseau`    | Hero, "Réseaux et fibre"                 | Patching a rack, fibre splicing                  | 6–10 s |
| `hero-satellite` | Hero, "Internet satellite"               | Dish or Starlink being aligned on a roof         | 6–10 s |
| `hero-gps`       | Hero, "GPS"                              | Tracker fitted in a truck, map on a phone        | 6–10 s |
| `hero-voix`      | Hero, "Téléphonie IP"                    | IP phone on a reception desk, call answered      | 6–10 s |
| `en-action`      | Accueil, band "En action" (left)         | A technician at work on site                     | 8–15 s loop |
| `pose-camera`    | Accueil, band "En action" (right), **scroll-scrubbed image sequence** | One continuous shot: a camera being mounted on its pole, from the ground up | 4–6 s, steady (tripod or gimbal) |

### Visite du site (Expérience OTC): 5 stops

These stops use photos today. When the pro-shoot photos arrive, replace the files below with the same names (each photo as .webp plus a .jpg copy for old browsers) (keep the same framing so the pins still sit on the equipment, or send the new files and the pin positions get updated):

| Stop | File today | Replace with (pro shoot) | Pins on |
|------|-----------|--------------------------|---------|
| 1 Lecteur biométrique | `assets/images/pointeuse-biometrique.webp` (from otc-real-pointeuse-biometrique) | `assets/images/pointeuse-biometrique.webp`, at least 1600 px wide | the reader |
| 2 PTZ sur clôture | `assets/images/ptz-cloture.webp` (otc-real-ptz-cloture) | `assets/images/ptz-cloture.webp` | PTZ camera, fence |
| 3 PTZ solaire | `assets/images/ptz-solaire.webp` (otc-real-ptz-solaire) | `assets/images/ptz-solaire.webp` | camera, solar panel |
| 4 Baie réseau | `assets/images/baie-reseau-2.webp` (otc-real-baie-reseau-2) | `assets/images/baie-reseau-2.webp` | the rack |
| 5 Mur d'écrans | `assets/images/supervision-bureaux.webp` (otc-real-supervision-bureaux) | `assets/images/supervision-bureaux.webp` | the video wall |

A stop shows full-bleed (edge to edge, about 70 % of the screen height) only when its photo is large enough to cover the screen without being enlarged; otherwise it is shown framed on paper. Photos 2000 px wide or more will be full-bleed on most screens. Export: `ffmpeg -i photo.jpg -vf "scale='min(2400,iw)':-2" -quality 80 assets/images/ptz-cloture.webp` (never enlarged). Update the width and height in index.html (`data-iw`, `data-ih` on the stop) if the new photo has another size.

Tips for filming: shoot in landscape (portrait for `pose-camera`), at least 1080p,
steady, no faces of clients' staff without consent, no customer site that OTC is not
allowed to show. Loops look best when the first and last second are similar.

## 2. Files and folders

Put the files in `assets/media/` (create the folder):

```
assets/media/
  hero-video.mp4      hero-video.webm      hero-video.jpg   (poster, optional)
  hero-acces.mp4      hero-acces.webm
  …                   (one pair per hero world you have)
  en-action.mp4       en-action.webm
  seq/pose-camera/0001.webp 0002.webp … 0120.webp
```

You don't need every slot. A slot with no files keeps its photo.

## 3. Export commands (ffmpeg)

Background loops, silent, max 1280 px wide (never enlarged):

```bash
# MP4 (H.264): plays everywhere
ffmpeg -i source.mov -t 10 -an -vf "scale='min(1280,iw)':-2,fps=25" \
  -c:v libx264 -preset slow -crf 26 -pix_fmt yuv420p -movflags +faststart \
  assets/media/en-action.mp4

# WebM (VP9): smaller, used first by browsers that support it
ffmpeg -i source.mov -t 10 -an -vf "scale='min(1280,iw)':-2,fps=25" \
  -c:v libvpx-vp9 -crf 36 -b:v 0 -row-mt 1 -deadline good \
  assets/media/en-action.webm

# Poster (first frame) if you want a poster other than the current photo
ffmpeg -i assets/media/en-action.mp4 -frames:v 1 -q:v 3 assets/media/en-action.jpg
```

Aim for **under 2 MB per loop** (raise `-crf` by 2 to shrink, lower it to sharpen).
Hero loops: same commands with the names `assets/media/hero-<world>.mp4/.webm`.

Scroll-scrubbed image sequence (`pose-camera`), 24 frames a second, max 1400 px:

```bash
mkdir -p assets/media/seq/pose-camera
ffmpeg -i pose.mov -an -vf "fps=24,scale='min(1400,iw)':-2" \
  -c:v libwebp -quality 72 assets/media/seq/pose-camera/%04d.webp
ls assets/media/seq/pose-camera | wc -l      # = count below
ffprobe -v error -select_streams v -show_entries stream=width,height -of csv=p=0 \
  assets/media/seq/pose-camera/0001.webp     # = w,h below
```

Keep it around **90–150 frames** (cut the clip to 4–6 s) so the total stays under ~6 MB.

## 4. Switch the slots on

In `index.html`, find the line

```html
<script id="otc-media">window.OTC_MEDIA={video:{},seq:{}};</script>
```

and list what you have, for example:

```html
<script id="otc-media">window.OTC_MEDIA={
  video:{
    'en-action':  {mp4:'assets/media/en-action.mp4',  webm:'assets/media/en-action.webm'},
    'hero-video': {mp4:'assets/media/hero-video.mp4', webm:'assets/media/hero-video.webm'},
    'hero-acces': {mp4:'assets/media/hero-acces.mp4', webm:'assets/media/hero-acces.webm'}
  },
  seq:{
    'pose-camera':{path:'assets/media/seq/pose-camera/', count:120, ext:'webp', w:1050, h:1400}
  }
};</script>
```

That's all. The components then:

- load a video only when its slot comes near the screen, muted, looping, inline
  (`muted autoplay loop playsinline`), WebM first then MP4, with the photo as poster;
- play hero videos only for the world that is showing;
- play nothing for visitors with "reduce motion" or data saver on (they keep the photo);
- for the image sequence: load frame 1, then the rest in the background, and draw
  the frame that matches the scroll position on a canvas.

## 5. Check

Open the page, scroll to each slot: the photo should turn into the video within a
second. In the browser's Network tab, a slot you have not reached should not load
anything.
