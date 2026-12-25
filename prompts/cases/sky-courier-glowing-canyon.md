# Sky courier above a glowing canyon

> 发光峡谷上方的空中信使

**[Back to Gallery](../../README.md)** · **[Watch Video (WebM)](https://cdn.beatapi.io/prompt-gallery/wan-3-0/sky-courier/video-316774fa3f00.webm)** · **[Run `wan-3.0-prime` on BeatAPI](https://beatapi.io/wan-3-0-prime-api?utm_source=github&utm_medium=referral&utm_campaign=awesome-wan-3-0-prompts)** · **[API Docs](https://beatapi.io/docs/api-reference/video-api/wan-3-0-prime)**

<a href="https://cdn.beatapi.io/prompt-gallery/wan-3-0/sky-courier/video-316774fa3f00.webm"><img src="../../assets/previews/sky-courier-glowing-canyon.webp" alt="Sky courier above a glowing canyon" width="720" /></a>

## Overview

Reference-driven 20-second sci-fi action sequence tracking silver-haired courier Nova sprinting across a maglev train roof above a bioluminescent canyon at night.

20 秒参考引导科幻动作镜头：银发空中信使 Nova 沿着夜间发光峡谷上方的磁悬浮列车车顶疾驰，躲避无人机并迎来金色灯笼无人机升空。

| Field | Value |
| :--- | :--- |
| **Model** | Wan 3.0 Prime (`wan-3.0-prime`) |
| **Category** | Reference-Guided Action |
| **Mode** | `reference-to-video` |
| **Duration / Aspect Ratio** | 20s · 16:9 |
| **Source** | [BeatAPI Wan 3.0 Prime Showcase](https://beatapi.io/wan-3-0-prime-api) |
| **Output Video** | [Direct WebM](https://cdn.beatapi.io/prompt-gallery/wan-3-0/sky-courier/video-316774fa3f00.webm) |
| **Reviewed** | 2026-12-18 |

## Key Prompt Ingredients

- Character identity reference (silver braids, amber visor, cobalt jacket, orange scarf)
- Timed 5-second action beats across moving train roof
- Low tracking shot → 3/4 orbit → backward canyon travel → crane reveal
- Explicit negative constraints (no duplicated character, no captions/logos)

## Reference Input Image

<a href="https://cdn.beatapi.io/prompt-gallery/wan-3-0/sky-courier/ref-0432712cff1b.webp"><img src="../../assets/previews/sky-courier-glowing-canyon-ref.webp" alt="Sky courier above a glowing canyon reference frame" width="640" /></a>

- Direct reference image URL: [Open WebP](https://cdn.beatapi.io/prompt-gallery/wan-3-0/sky-courier/ref-0432712cff1b.webp)

## Full Original Prompt

```text
Create one seamless 30-second cinematic action sequence using the exact sky courier from Image 1. Preserve her identity and appearance throughout: short silver braids, translucent amber visor, cobalt flight jacket with the white comet patch, burnt orange scarf, black utility trousers, facial features, body proportions, and clothing details. Use the athletic full-body choreography, grounded movement, and left-to-right tracking-camera language from Video 1 as motion reference, then naturally extend the performance into a complete story. 0-5 seconds: a low tracking shot races beside Nova as she sprints across the roof of a maglev train flying above a vast bioluminescent canyon at night; match the rhythm and physicality of Video 1, with strong wind pulling her scarf and jacket. 5-10 seconds: the camera rises into a fast three-quarter orbit as she clears the gap between two train cars, lands with believable weight, and keeps running while blue light streaks across her visor. 10-15 seconds: three small pursuit drones sweep in behind her; she ducks beneath one, pivots around another, and slides under a glowing overhead signal as sparks scatter across the roof. 15-20 seconds: without cutting, the camera swings in front of her and travels backward as the train enters a narrow crystalline canyon; luminous rock walls rush past, reflections moving naturally over her face and clothing. 20-25 seconds: she reaches the lead car, turns, and drops to one knee as the spoken line from Audio 1 plays clearly in the original voice; preserve the supplied voice, timing, and emotion while the train, wind, and distant mechanical ambience remain underneath it. 25-30 seconds: on the final words, Nova looks upward and hundreds of warm golden lantern drones ignite in waves across the sky; the camera cranes rapidly away to reveal the entire train crossing the glowing canyon, ending on a majestic wide shot with Nova still clearly recognizable at the center. Continuous spatial continuity, fluid cinematic camera movement, physically plausible motion, consistent character identity, rich cobalt-and-amber color contrast, detailed wind interaction, synchronized production sound, train hum, rushing air, drone passes, subtle rising orchestral score, no duplicated character, no morphing, no wardrobe changes, no captions, no logos, no text.
```

## Technical Notes

- **EN:** Rendered at 20s / 720p (16:9). Note on BeatAPI public gateway contract: `images` cannot be combined with `reference_videos` or `reference_audios` in the same request—choose either the image-reference route (up to 10 images) or the video/audio-reference route (up to 5 videos + 5 audios).
- **ZH:** 该参考案例成片为 20 秒 / 720p（16:9）。注意 BeatAPI 公开网关契约规则：同一次请求中 `images` 与 `reference_videos`/`reference_audios` 互斥——请按场景选择纯图片参考路线（最多 10 张）或纯视频/音频参考路线（最多各 5 段）。
- **Rights:** Verified public model showcase example hosted on BeatAPI CDN for Wan 3.0 Prime documentation.

---

Run `wan-3.0-prime` via [BeatAPI](https://beatapi.io/wan-3-0-prime-api?utm_source=github&utm_medium=referral&utm_campaign=awesome-wan-3-0-prompts) · [API Reference](https://beatapi.io/docs/api-reference/video-api/wan-3-0-prime) · [Pricing](https://beatapi.io/pricing?utm_source=github&utm_medium=referral&utm_campaign=awesome-wan-3-0-prompts)
