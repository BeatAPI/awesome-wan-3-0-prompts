<p align="center">
  <a href="https://beatapi.io/wan-3-0-api?utm_source=github&utm_medium=referral&utm_campaign=awesome-wan-3-0-prompts">
    <img src="./assets/readme-hero.webp" alt="Wan 3.0 & Wan 3.0 Prime Prompt Gallery by BeatAPI" width="100%" />
  </a>
</p>

# Awesome Wan 3.0 Prompts

Verified prompt-and-video gallery for **Wan 3.0** (`wan-3.0`) and **Wan 3.0 Prime** (`wan-3.0-prime`) — covering 2–30s multi-beat storytelling, anime action choreography, image-to-video fashion/lifestyle edits, and reference-guided motion. Maintained by [BeatAPI](https://beatapi.io/wan-3-0-api?utm_source=github&utm_medium=referral&utm_campaign=awesome-wan-3-0-prompts).

**[Use Wan 3.0 API](https://beatapi.io/wan-3-0-api?utm_source=github&utm_medium=referral&utm_campaign=awesome-wan-3-0-prompts)** · **[Use Wan 3.0 Prime API](https://beatapi.io/wan-3-0-prime-api?utm_source=github&utm_medium=referral&utm_campaign=awesome-wan-3-0-prompts)** · **[Pricing](https://beatapi.io/pricing?utm_source=github&utm_medium=referral&utm_campaign=awesome-wan-3-0-prompts)** · **[API Docs](https://beatapi.io/docs/api-reference/video-api/wan-3-0)** · **[简体中文](./README.zh-CN.md)** · **[Contribute](https://github.com/BeatAPI/awesome-wan-3-0-prompts/issues/new?template=prompt.yml)**

[Verified Gallery](#verified-video-prompt-gallery) · [API Quickstart](#beatapi-wan-30--wan-30-prime-api-quickstart) · [Acceptance Standard](#acceptance-standard--evidence-boundary)

## Verified Video Prompt Gallery

All **5 verified entries** pair full unaltered prompts with BeatAPI CDN-hosted WebM video outputs and starting reference frames where applicable. Click any card to inspect the complete prompt and shot breakdown:

<table>
  <tr>
    <td width="33%" valign="top">
      <a href="./prompts/cases/five-shot-mountain-story.md"><img src="./assets/previews/five-shot-mountain-story.webp" alt="Five-shot mountain story" width="100%" /></a><br />
      <strong><a href="./prompts/cases/five-shot-mountain-story.md">Five-shot mountain story</a></strong><br />
      <a href="./prompts/cases/five-shot-mountain-story.md">Full prompt</a> · <a href="https://cdn.beatapi.io/model-pages/078db5fad159f6f67e984b18bd046fe587e84a99b68901510cf1f8aad36d0103.webm">Watch video</a><br />
      <sub>Wan 3.0 · Text to Video · 30s</sub>
    </td>
    <td width="33%" valign="top">
      <a href="./prompts/cases/knight-battle-above-cloud-sea.md"><img src="./assets/previews/knight-battle-above-cloud-sea.webp" alt="Knight battle above the cloud sea" width="100%" /></a><br />
      <strong><a href="./prompts/cases/knight-battle-above-cloud-sea.md">Knight battle above the cloud sea</a></strong><br />
      <a href="./prompts/cases/knight-battle-above-cloud-sea.md">Full prompt</a> · <a href="https://cdn.beatapi.io/model-pages/528453c13026676394e56a65b99c552c8161943b0eac1cee9d7ed39aa2ce23d3.webm">Watch video</a><br />
      <sub>Wan 3.0 Prime · Text to Video · 30s</sub>
    </td>
    <td width="33%" valign="top">
      <a href="./prompts/cases/fashion-sunlit-white-wall.md"><img src="./assets/previews/fashion-sunlit-white-wall.webp" alt="Fashion performance against a sunlit white wall" width="100%" /></a><br />
      <strong><a href="./prompts/cases/fashion-sunlit-white-wall.md">Fashion performance against a sunlit white wall</a></strong><br />
      <a href="./prompts/cases/fashion-sunlit-white-wall.md">Full prompt</a> · <a href="https://cdn.beatapi.io/model-pages/9b41fd9c0952359b4ad3fa2d62b64f8a869aa368819811d8794c4a93bb7256be.webm">Watch video</a><br />
      <sub>Wan 3.0 Prime · Image to Video · 15s</sub>
    </td>
  </tr>
  <tr>
    <td width="33%" valign="top">
      <a href="./prompts/cases/harbor-portrait-walk.md"><img src="./assets/previews/harbor-portrait-walk.webp" alt="A portrait moves into a harbor walk" width="100%" /></a><br />
      <strong><a href="./prompts/cases/harbor-portrait-walk.md">A portrait moves into a harbor walk</a></strong><br />
      <a href="./prompts/cases/harbor-portrait-walk.md">Full prompt</a> · <a href="https://cdn.beatapi.io/model-pages/361f086ca7a5739d88c18a9027e105423d6c7adbc149ddcb7c735ada31bbc7b5.webm">Watch video</a><br />
      <sub>Wan 3.0 Prime · Image to Video · 15s</sub>
    </td>
    <td width="33%" valign="top">
      <a href="./prompts/cases/sky-courier-glowing-canyon.md"><img src="./assets/previews/sky-courier-glowing-canyon.webp" alt="Sky courier above a glowing canyon" width="100%" /></a><br />
      <strong><a href="./prompts/cases/sky-courier-glowing-canyon.md">Sky courier above a glowing canyon</a></strong><br />
      <a href="./prompts/cases/sky-courier-glowing-canyon.md">Full prompt</a> · <a href="https://cdn.beatapi.io/prompt-gallery/wan-3-0/sky-courier/video-316774fa3f00.webm">Watch video</a><br />
      <sub>Wan 3.0 Prime · Reference to Video · 20s</sub>
    </td>
    <td width="33%" valign="top"></td>
  </tr>
</table>

Browse the table index in [`prompts/README.md`](./prompts/README.md), machine-readable records in [`prompts/catalog.json`](./prompts/catalog.json), or unverified community leads in [`sources/candidates.json`](./sources/candidates.json).

## BeatAPI Wan 3.0 & Wan 3.0 Prime API Quickstart

Both **Wan 3.0** and **Wan 3.0 Prime** are live on BeatAPI via the unified asynchronous video task API (`POST /v1/videos/tasks` → `GET /v1/tasks/{id}`), supporting 480p, 720p, and 1080p across 16:9, 9:16, 1:1, 4:3, and 3:4 aspect ratios:

| Model | Model ID | Duration | Supported Inputs | Model Page | API Docs |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Wan 3.0** | `wan-3.0` | 2–30s | Text-to-video, opening frame / up to 10 image refs, or up to 5 video + 5 audio refs (mutually exclusive with images) | [Wan 3.0 API](https://beatapi.io/wan-3-0-api?utm_source=github&utm_medium=referral&utm_campaign=awesome-wan-3-0-prompts) | [Docs](https://beatapi.io/docs/api-reference/video-api/wan-3-0) |
| **Wan 3.0 Prime** | `wan-3.0-prime` | 4–30s | Text-to-video, opening frame / up to 10 image refs, or up to 5 video + 5 audio refs (mutually exclusive with images) | [Wan 3.0 Prime API](https://beatapi.io/wan-3-0-prime-api?utm_source=github&utm_medium=referral&utm_campaign=awesome-wan-3-0-prompts) | [Docs](https://beatapi.io/docs/api-reference/video-api/wan-3-0-prime) |

Check live per-second rates by resolution on the [BeatAPI Pricing page](https://beatapi.io/pricing?utm_source=github&utm_medium=referral&utm_campaign=awesome-wan-3-0-prompts).

```bash
# 1. Create a Wan 3.0 or Wan 3.0 Prime async video task
curl -X POST "https://api.beatapi.io/v1/videos/tasks" \
  -H "Authorization: Bearer $BEATAPI_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "model": "wan-3.0-prime",
    "prompt": "A slow orbital shot across a sunlit harbor pier at golden hour, warm 35mm film grain.",
    "duration": 10,
    "aspect_ratio": "16:9",
    "resolution": "720p"
  }'

# 2. Poll until data.status is succeeded, then read data.output.media
curl "https://api.beatapi.io/v1/tasks/<task_id>" \
  -H "Authorization: Bearer $BEATAPI_API_KEY"
```

## Acceptance Standard & Evidence Boundary

- Every verified gallery entry includes a complete reusable prompt, a matching video output, explicit model identity (`wan-3.0` or `wan-3.0-prime`), generation mode, duration, aspect ratio, and rights notes. Unverified clips missing complete prompts stay in [`sources/candidates.json`](./sources/candidates.json).
- This is an independent BeatAPI editorial project and is not affiliated with or endorsed by Alibaba, Tongyi Lab, or the Wan team. Third-party prompts, videos, and trademarks retain their original rights.

## License

BeatAPI-authored documentation is licensed under CC BY 4.0. Validation and build scripts are licensed under MIT. See [LICENSE.md](./LICENSE.md).
