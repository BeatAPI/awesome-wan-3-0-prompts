# Fashion performance against a sunlit white wall

> 白墙与阳光中的服装动态展示

**[Back to Gallery](../../README.md)** · **[Watch Video (WebM)](https://cdn.beatapi.io/model-pages/9b41fd9c0952359b4ad3fa2d62b64f8a869aa368819811d8794c4a93bb7256be.webm)** · **[Run `wan-3.0-prime` on BeatAPI](https://beatapi.io/wan-3-0-prime-api?utm_source=github&utm_medium=referral&utm_campaign=awesome-wan-3-0-prompts)** · **[API Docs](https://beatapi.io/docs/api-reference/video-api/wan-3-0-prime)**

<a href="https://cdn.beatapi.io/model-pages/9b41fd9c0952359b4ad3fa2d62b64f8a869aa368819811d8794c4a93bb7256be.webm"><img src="../../assets/previews/fashion-sunlit-white-wall.webp" alt="Fashion performance against a sunlit white wall" width="720" /></a>

## Overview

Six-beat image-to-video editorial fashion sequence animating an opening portrait in a linen white dress before sculptural curved architecture under harsh midday sun.

6 段式图生视频时尚影像：从白裙静态首帧出发，在烈日与弧形白色建筑前依次完成抬眸、撩发、转身、行进与定格动作。

| Field | Value |
| :--- | :--- |
| **Model** | Wan 3.0 Prime (`wan-3.0-prime`) |
| **Category** | Fashion & Editorial |
| **Mode** | `image-to-video` |
| **Duration / Aspect Ratio** | 15s · 16:9 |
| **Source** | [BeatAPI Wan 3.0 Prime Showcase](https://beatapi.io/wan-3-0-prime-api) |
| **Output Video** | [Direct WebM](https://cdn.beatapi.io/model-pages/9b41fd9c0952359b4ad3fa2d62b64f8a869aa368819811d8794c4a93bb7256be.webm) |
| **Reviewed** | 2026-12-18 |

## Key Prompt Ingredients

- Opening frame portrait image input
- Six choreographed micro-beats (chin lift to overhead arms)
- 50mm editorial fashion lens & harsh midday sunlight
- Natural linen dress & wind physics

## Reference Input Image

<a href="https://cdn.beatapi.io/model-pages/f9152321fa568e6a18e6d4e1ce4a072ae2c68ee97bcafa4c28eb9cd44ab72cfc.webp"><img src="../../assets/previews/fashion-sunlit-white-wall-ref.webp" alt="Fashion performance against a sunlit white wall reference frame" width="640" /></a>

- Direct reference image URL: [Open WebP](https://cdn.beatapi.io/model-pages/f9152321fa568e6a18e6d4e1ce4a072ae2c68ee97bcafa4c28eb9cd44ab72cfc.webp)

## Full Original Prompt

```text
Clip 1 — the chin lift

She slowly lifts her chin and turns her head a few degrees to the left, holding a cool unsmiling gaze past the camera; wind lifts her hair across her shoulder. Camera holds locked off, low angle. Harsh midday sun, deep blue sky, editorial fashion film, 50mm lens.

Clip 2 — hand to hair

She raises one hand slowly and pushes her hair back from her face, holding the pose for a beat before letting the hand fall. Camera pushes in almost imperceptibly. Linen dress rippling in the breeze, hard shadow on the white wall.

Clip 3 — the pivot

She shifts her weight onto one hip and angles her torso slightly away from camera, one shoulder dropping, gaze staying on the lens. Camera tilts up along the wall's curve. Strong directional sunlight, high contrast.

Clip 4 — walk into frame

She takes three slow deliberate steps forward toward camera, dress hem swinging with each stride, expression unchanged and direct. Camera holds low and static as she grows in frame. Sculptural white architecture behind her.

Clip 5 — turn away

She turns her back to camera in one smooth motion, hair sweeping across her shoulders, then stops with her face in profile against the white wall. Slow lateral dolly right into the negative space. Shadow of her body sharp on the stucco.

Clip 6 — arms

She lifts both arms slowly overhead and lets them rest against the curved wall behind her, chin tilted upward toward the sky. Camera arcs slightly around her at low angle. Wind moving the linen, blown-out highlights.
```

## Technical Notes

- **EN:** Image-to-video example using one opening frame in the `images` array. Focuses the prompt on gesture progression, fabric movement, and camera beats rather than re-describing the static scene.
- **ZH:** 图生视频案例：通过 `images` 传入单张首帧图，提示词聚焦于动作衔接、衣料风动与机位节奏，而非重复描述静态画面。
- **Rights:** Verified public model showcase example hosted on BeatAPI CDN for Wan 3.0 Prime documentation.

---

Run `wan-3.0-prime` via [BeatAPI](https://beatapi.io/wan-3-0-prime-api?utm_source=github&utm_medium=referral&utm_campaign=awesome-wan-3-0-prompts) · [API Reference](https://beatapi.io/docs/api-reference/video-api/wan-3-0-prime) · [Pricing](https://beatapi.io/pricing?utm_source=github&utm_medium=referral&utm_campaign=awesome-wan-3-0-prompts)
