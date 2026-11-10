# TESTRIGHTNOW Demo Video Specifications

This directory contains the production video assets embedded inside the realistic MacBook Pro and Android smartphone mockups on the TESTRIGHTNOW marketing website.

When real recordings are added to this directory, the website will automatically play them continuously in an optimized, muted, playsInline, accessible loop with zero layout shifts.

---

## 1. Laptop Video: `mock-test-demo.mp4`

- **Filename:** `public/videos/mock-test-demo.mp4`
- **Device Frame:** MacBook Pro (Website Hero & Product Demo)
- **Target Container Aspect Ratio:** ~2.11:1 (matching genuine test interface `1024 x 485` or `1920 x 910`)
- **Codec:** MP4 / H.264 (yuv420p pixel format, faststart enabled)
- **Framerate:** 24–30 fps
- **Bitrate:** 1.0 – 1.8 Mbps (target file size: under 3 MB for fast mobile loading)
- **Duration:** 10–18 seconds (seamless loop without hard jumps)
- **Audio:** None / Muted

### Storyboard Actions Required
1. **Initial State:** Real TESTRIGHTNOW mock-test interface loaded with a live question (e.g., *Number System: LCM & HCF Practice, Question 3*).
2. **Answer Selection:** Cursor clicks an answer option (e.g., `42 cm`), and the radio button activates.
3. **Save & Next:** Cursor clicks `Save & Next` or `Mark & Next`.
4. **Palette Transition:** The question navigation palette on the right updates (Question 3 status box changes to Answered / Green).
5. **Next Question:** Question 4 displays immediately with its distinct problem statement and choices.
6. **Live Timer:** The countdown timer in the top right continues ticking seamlessly.
7. **Loop Point:** Seamlessly transitions back to the beginning question or loops smoothly.

---

## 2. Mobile Video: `guided-learning-mobile-demo.mp4`

- **Filename:** `public/videos/guided-learning-mobile-demo.mp4`
- **Device Frame:** Android Smartphone (Website Hero & Product Demo)
- **Target Container Aspect Ratio:** 9:19.5 or 9:20 (e.g., `1080 x 2340` or `720 x 1560`)
- **Codec:** MP4 / H.264 (yuv420p pixel format, faststart enabled)
- **Framerate:** 24–30 fps
- **Bitrate:** 800 kbps – 1.4 Mbps (target file size: under 2.5 MB)
- **Duration:** 12–20 seconds (seamless loop)
- **Audio:** None / Muted

### Storyboard Actions Required
1. **Student Dashboard:** Start on the actual student home screen showing daily streak, target percentile, and preparation focus.
2. **Navigate to Guided Learning:** Tap `Journey` / `Guided Learning` in bottom navigation or tap `Continue Learning`.
3. **Milestone Expansion:** Tap and expand `Milestone 1 – Getting Started` showing the list of sessions (Sessions 1–6).
4. **Session Expansion:** Tap `Session 4` to display discrete learning activities (concept readings and practice exercises).
5. **Open Concept Lesson:** Tap `Quick Refresher: Ratio Basics` concept card.
6. **Lesson Interaction:** Smooth vertical scroll through the concept explanation, visual formula/diagram, and key takeaways.
7. **Loop Point:** Clean fade/transition back to the top dashboard.

---

## 3. Fallback Posters
If video playback is not supported by the visitor's browser, network conditions prevent video loading, or the user has enabled `prefers-reduced-motion`, the site automatically falls back to:
- **MacBook:** `src/assets/mock-test-screen.png`
- **Android Phone:** `src/assets/product/mobile-screen-1.jpg`

