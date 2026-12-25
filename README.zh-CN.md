<p align="center">
  <a href="https://beatapi.io/zh/wan-3-0-api?utm_source=github&utm_medium=referral&utm_campaign=awesome-wan-3-0-prompts">
    <img src="./assets/readme-hero.webp" alt="Wan 3.0 与 Wan 3.0 Prime 提示词画廊 — BeatAPI" width="100%" />
  </a>
</p>

# Awesome Wan 3.0 Prompts

精选 **Wan 3.0**（`wan-3.0`）与 **Wan 3.0 Prime**（`wan-3.0-prime`）已核验视频提示词与真实成片画廊，涵盖 2–30 秒多镜头叙事、动作动画、首帧图生视频与参考素材引导，由 [BeatAPI](https://beatapi.io/zh/wan-3-0-api?utm_source=github&utm_medium=referral&utm_campaign=awesome-wan-3-0-prompts) 持续维护。

**[使用 Wan 3.0 API](https://beatapi.io/zh/wan-3-0-api?utm_source=github&utm_medium=referral&utm_campaign=awesome-wan-3-0-prompts)** · **[使用 Wan 3.0 Prime API](https://beatapi.io/zh/wan-3-0-prime-api?utm_source=github&utm_medium=referral&utm_campaign=awesome-wan-3-0-prompts)** · **[查看价格](https://beatapi.io/zh/pricing?utm_source=github&utm_medium=referral&utm_campaign=awesome-wan-3-0-prompts)** · **[API 文档](https://beatapi.io/docs/api-reference/video-api/wan-3-0)** · **[English](./README.md)** · **[提交案例](https://github.com/BeatAPI/awesome-wan-3-0-prompts/issues/new?template=prompt.yml)**

[已核验画廊](#已核验视频提示词画廊) · [API 快速接入](#beatapi-wan-30-与-wan-30-prime-api-快速接入) · [收录标准](#收录标准与证据边界)

## 已核验视频提示词画廊

以下 **5 条**案例均附完整原始 Prompt、BeatAPI CDN 永久托管成片（WebM）及起始参考图（如适用），点击卡片查看详情页与参数说明：

<table>
  <tr>
    <td width="33%" valign="top">
      <a href="./prompts/cases/five-shot-mountain-story.md"><img src="./assets/previews/five-shot-mountain-story.webp" alt="五镜头山地惊险叙事" width="100%" /></a><br />
      <strong><a href="./prompts/cases/five-shot-mountain-story.md">五镜头山地惊险叙事</a></strong><br />
      <a href="./prompts/cases/five-shot-mountain-story.md">查看完整 Prompt</a> · <a href="https://cdn.beatapi.io/model-pages/078db5fad159f6f67e984b18bd046fe587e84a99b68901510cf1f8aad36d0103.webm">播放视频</a><br />
      <sub>Wan 3.0 · 文生视频 · 30s</sub>
    </td>
    <td width="33%" valign="top">
      <a href="./prompts/cases/knight-battle-above-cloud-sea.md"><img src="./assets/previews/knight-battle-above-cloud-sea.webp" alt="云海上空的骑士战斗" width="100%" /></a><br />
      <strong><a href="./prompts/cases/knight-battle-above-cloud-sea.md">云海上空的骑士战斗</a></strong><br />
      <a href="./prompts/cases/knight-battle-above-cloud-sea.md">查看完整 Prompt</a> · <a href="https://cdn.beatapi.io/model-pages/528453c13026676394e56a65b99c552c8161943b0eac1cee9d7ed39aa2ce23d3.webm">播放视频</a><br />
      <sub>Wan 3.0 Prime · 文生视频 · 30s</sub>
    </td>
    <td width="33%" valign="top">
      <a href="./prompts/cases/fashion-sunlit-white-wall.md"><img src="./assets/previews/fashion-sunlit-white-wall.webp" alt="白墙与阳光中的服装动态展示" width="100%" /></a><br />
      <strong><a href="./prompts/cases/fashion-sunlit-white-wall.md">白墙与阳光中的服装动态展示</a></strong><br />
      <a href="./prompts/cases/fashion-sunlit-white-wall.md">查看完整 Prompt</a> · <a href="https://cdn.beatapi.io/model-pages/9b41fd9c0952359b4ad3fa2d62b64f8a869aa368819811d8794c4a93bb7256be.webm">播放视频</a><br />
      <sub>Wan 3.0 Prime · 图生视频 · 15s</sub>
    </td>
  </tr>
  <tr>
    <td width="33%" valign="top">
      <a href="./prompts/cases/harbor-portrait-walk.md"><img src="./assets/previews/harbor-portrait-walk.webp" alt="从人物特写到海港漫步" width="100%" /></a><br />
      <strong><a href="./prompts/cases/harbor-portrait-walk.md">从人物特写到海港漫步</a></strong><br />
      <a href="./prompts/cases/harbor-portrait-walk.md">查看完整 Prompt</a> · <a href="https://cdn.beatapi.io/model-pages/361f086ca7a5739d88c18a9027e105423d6c7adbc149ddcb7c735ada31bbc7b5.webm">播放视频</a><br />
      <sub>Wan 3.0 Prime · 图生视频 · 15s</sub>
    </td>
    <td width="33%" valign="top">
      <a href="./prompts/cases/sky-courier-glowing-canyon.md"><img src="./assets/previews/sky-courier-glowing-canyon.webp" alt="发光峡谷上方的空中信使" width="100%" /></a><br />
      <strong><a href="./prompts/cases/sky-courier-glowing-canyon.md">发光峡谷上方的空中信使</a></strong><br />
      <a href="./prompts/cases/sky-courier-glowing-canyon.md">查看完整 Prompt</a> · <a href="https://cdn.beatapi.io/prompt-gallery/wan-3-0/sky-courier/video-316774fa3f00.webm">播放视频</a><br />
      <sub>Wan 3.0 Prime · 参考生视频 · 20s</sub>
    </td>
    <td width="33%" valign="top"></td>
  </tr>
</table>

查看结构化目录：[`prompts/README.md`](./prompts/README.md) · 原始 JSON 数据：[`prompts/catalog.json`](./prompts/catalog.json) · 待复核研究线索：[`sources/candidates.json`](./sources/candidates.json)。

## BeatAPI Wan 3.0 与 Wan 3.0 Prime API 快速接入

Wan 3.0 与 Wan 3.0 Prime 均已在 BeatAPI 正式上线，通过统一的异步视频任务接口（`POST /v1/videos/tasks` → `GET /v1/tasks/{id}`）调用，支持 480p / 720p / 1080p 与 16:9、9:16、1:1、4:3、3:4 五种画幅：

| 模型 | Model ID | 单次时长 | 支持输入模式 | 官网页面 | API 文档 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Wan 3.0** | `wan-3.0` | 2–30 秒 | 文生视频、首帧图/多图参考（≤10）、视频/音频参考（各 ≤5，与图片互斥） | [Wan 3.0 API](https://beatapi.io/zh/wan-3-0-api?utm_source=github&utm_medium=referral&utm_campaign=awesome-wan-3-0-prompts) | [文档](https://beatapi.io/docs/api-reference/video-api/wan-3-0) |
| **Wan 3.0 Prime** | `wan-3.0-prime` | 4–30 秒 | 文生视频、首帧图/多图参考（≤10）、视频/音频参考（各 ≤5，与图片互斥） | [Wan 3.0 Prime API](https://beatapi.io/zh/wan-3-0-prime-api?utm_source=github&utm_medium=referral&utm_campaign=awesome-wan-3-0-prompts) | [文档](https://beatapi.io/docs/api-reference/video-api/wan-3-0-prime) |

最新按秒计费与分辨率阶梯见 [BeatAPI 官方价格页](https://beatapi.io/zh/pricing?utm_source=github&utm_medium=referral&utm_campaign=awesome-wan-3-0-prompts)。

```bash
# 1. 创建 Wan 3.0 / Wan 3.0 Prime 异步视频任务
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

# 2. 轮询任务状态并读取 data.output.media
curl "https://api.beatapi.io/v1/tasks/<task_id>" \
  -H "Authorization: Bearer $BEATAPI_API_KEY"
```

## 收录标准与证据边界

- 每条正式案例均需具备完整可复用 Prompt、对应成片视频、明确模型版本（`wan-3.0` 或 `wan-3.0-prime`）以及可追溯来源；只有单条转发视频而缺少完整提示词的内容继续保留在 [`sources/candidates.json`](./sources/candidates.json)。
- 本仓库由 BeatAPI 独立维护，与阿里巴巴、通义实验室及 Wan 团队无官方隶属关系。第三方提示词、视频与商标权利归各自权利人所有。

## 许可证

BeatAPI 原创文档采用 CC BY 4.0，脚本采用 MIT。详见 [LICENSE.md](./LICENSE.md)。
