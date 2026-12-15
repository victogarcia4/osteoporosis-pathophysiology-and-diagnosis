# Osteoporosis handoff

Video approval received on December 15, 2026. [Netlify site](https://dr-garcia-osteoporosis.netlify.app/) · [GitHub](https://github.com/victogarcia4/osteoporosis-pathophysiology-and-diagnosis) · [Chapter home](https://dr-garcia-bones-and-joints.netlify.app/)

Repository · [victogarcia4/osteoporosis-pathophysiology-and-diagnosis](https://github.com/victogarcia4/osteoporosis-pathophysiology-and-diagnosis)

In the instructor’s local workspace, the complete 02:46 local master is in `Video/Osteoporosis.mp4`. The video, descriptive text companion and English WebVTT are together in Video. Open app/index.html directly or run `python production/preview.py` on port 4704. The local chapter link uses the surrounding Chapter 7 folder. Only the web application, deployment settings and documentation are in this repository. The master and production tools stay in the instructor’s local archive.

## Production

The film uses realistic CGI textures generated for this chapter, projected onto triangulated surfaces with estimated depth. ModernGL renders limited camera movement, local surface changes and scene-specific geometry or particles. Depth is inferred from a single view. These are teaching reconstructions with compressed time and altered scales. They cannot be used for diagnosis or measurement. Smaller laboratory images are from the supplied chapter folder. The compact bone micrograph was compared with the supplied histology atlas. Only OpenStax appears in the course reading list.

Kokoro v1 af_heart, en-us, speed 1.02. Captions follow the synthesized passages. Within each passage, timings are proportional to text length. Keep the GPU render, audio cache, masters and model weights outside the public app. The processed textures and depth buffers in production support local rerendering. Chapter-wide scripts and rebuild instructions are in the neighboring Studio directory.

## Course images

- skeletal_vertebra_lumbar_suspected_lateral_view_uncertain.webp
- skeletal_vertebral_column_pelvis_lateral_view.webp
- skeletal_pelvis_model_anterior_view_01.webp
- skeletal_femur_view_uncertain_01.webp

## Checks

PyAV decoded every frame and audio packet in the master and web film. Both contain 3,985 frames at 24 fps. The 1080p master has nine chapter entries including credits and a selectable English track. The 720p version has external English WebVTT captions. The 39 ordered cues match all 16 narrative passages. Audio and video lengths differ by less than 0.09 seconds in both files.

Chrome via Playwright opened all four local apps and the review page. All eight chapter seeks per app, play and pause, 1.5× speed, captions, transcript seek and still-frame listening worked. All eight atlas views opened in each lesson and the video return worked. All four case recordings per app started. The identification, matching and quiz rounds ran through all questions with an intentional error, retry, first-attempt score check and reset.

The five activity views per lesson fit at 320, 390, 768, 1024 and 1366 CSS pixels with default settings and with 200% text, extra spacing and high contrast together. Alt+A, Escape, saved preferences, reset and operating-system reduced motion were tested. The visible CC label is now included in the accessible name. A repeat axe-core scan found zero violations for the selected WCAG A and AA rules on the chapter home and the 20 lesson activity views. Chrome reported no page exceptions during the final interaction test.

Automated tests do not certify accessibility. The instructor approved the videos. Human screen-reader and physical-device reviews are separate.

## SHA-256

- Master `35a82a57aa716e6de52ff589080f075640fe074c3fc6aaa6363790cf2e3e6839`
- Web `491f71299ddb2a40f4bf32016cef49246b1697fcbcc3bcea03511b1886f8d70a`

## Published release

Published on December 15, 2026. Netlify is connected directly to the GitHub main branch. The publish directory is `app` and no build command is required. The public files matched the committed app files. Each lesson links back to the chapter home. Open the original chapter folder locally to use the offline links.

The production review in Chrome covered the chapter links, playback, seeking, English captions, listening with stills, transcript navigation, the atlas, the four narrated predictions and the three scored activities. Scores, retries and resets worked. Responsive checks included 320 to 1366 CSS pixels, 200% text, extended spacing, high contrast and reduced motion. Automated axe-core checks reported no violations on the chapter home and the 20 activity views under the selected WCAG A and AA rules. Physical devices and human screen-reader review remain outside those checks.

The [initial application commit](https://github.com/victogarcia4/osteoporosis-pathophysiology-and-diagnosis/commit/c185551f1f17c45144bf8a83800eed16e3102964) contains 38 published files. The server returned HTTP 206 for a video byte range and served the captions as text/vtt.
