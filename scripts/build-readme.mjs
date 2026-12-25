import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const check = process.argv.includes('--check');
const catalog = JSON.parse(readFileSync(join(root, 'prompts/catalog.json'), 'utf8'));
const utm = 'utm_source=github&utm_medium=referral&utm_campaign=awesome-wan-3-0-prompts';

function escHtml(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function modelLabel(variant) {
  return variant === 'wan-3.0-prime' ? 'Wan 3.0 Prime' : 'Wan 3.0';
}

function modeLabel(mode, lang) {
  const map = {
    'text-to-video': ['Text to Video', '文生视频'],
    'image-to-video': ['Image to Video', '图生视频'],
    'reference-to-video': ['Reference to Video', '参考生视频'],
  };
  const pair = map[mode] ?? [mode, mode];
  return lang === 'zh' ? pair[1] : pair[0];
}

function renderCardGrid(items, lang) {
  const cn = lang === 'zh';
  const rows = [];
  for (let i = 0; i < items.length; i += 3) {
    const slice = items.slice(i, i + 3);
    const cells = slice.map((item) => {
      const title = escHtml(item.title[lang]);
      const caseHref = `./prompts/cases/${item.slug}.md`;
      const img = escHtml(item.media.localPreview);
      const vid = escHtml(item.media.video);
      const badge = `${modelLabel(item.modelVariant)} · ${modeLabel(item.mode, lang)} · ${item.duration}`;
      const watchText = cn ? '播放视频' : 'Watch video';
      const promptText = cn ? '查看完整 Prompt' : 'Full prompt';
      return [
        `    <td width="33%" valign="top">`,
        `      <a href="${caseHref}"><img src="${img}" alt="${title}" width="100%" /></a><br />`,
        `      <strong><a href="${caseHref}">${title}</a></strong><br />`,
        `      <a href="${caseHref}">${promptText}</a> · <a href="${vid}">${watchText}</a><br />`,
        `      <sub>${escHtml(badge)}</sub>`,
        `    </td>`,
      ].join('\n');
    });
    while (cells.length < 3) {
      cells.push('    <td width="33%" valign="top"></td>');
    }
    rows.push(`  <tr>\n${cells.join('\n')}\n  </tr>`);
  }
  return `<table>\n${rows.join('\n')}\n</table>`;
}

function renderReadme(lang) {
  const cn = lang === 'zh';
  const heroHref = cn
    ? `https://beatapi.io/zh/wan-3-0-api?${utm}`
    : `https://beatapi.io/wan-3-0-api?${utm}`;
  const heroAlt = cn
    ? 'Wan 3.0 与 Wan 3.0 Prime 提示词画廊 — BeatAPI'
    : 'Wan 3.0 & Wan 3.0 Prime Prompt Gallery by BeatAPI';
  const wanUrl = cn ? `https://beatapi.io/zh/wan-3-0-api?${utm}` : `https://beatapi.io/wan-3-0-api?${utm}`;
  const primeUrl = cn ? `https://beatapi.io/zh/wan-3-0-prime-api?${utm}` : `https://beatapi.io/wan-3-0-prime-api?${utm}`;
  const pricingUrl = cn ? `https://beatapi.io/zh/pricing?${utm}` : `https://beatapi.io/pricing?${utm}`;
  const wanDocs = 'https://beatapi.io/docs/api-reference/video-api/wan-3-0';
  const primeDocs = 'https://beatapi.io/docs/api-reference/video-api/wan-3-0-prime';

  const grid = renderCardGrid(catalog.prompts, lang);

  if (cn) {
    return `<p align="center">
  <a href="${heroHref}">
    <img src="./assets/readme-hero.webp" alt="${heroAlt}" width="100%" />
  </a>
</p>

# Awesome Wan 3.0 Prompts

精选 **Wan 3.0**（\`wan-3.0\`）与 **Wan 3.0 Prime**（\`wan-3.0-prime\`）已核验视频提示词与真实成片画廊，涵盖 2–30 秒多镜头叙事、动作动画、首帧图生视频与参考素材引导，由 [BeatAPI](https://beatapi.io/zh/wan-3-0-api?${utm}) 持续维护。

**[使用 Wan 3.0 API](${wanUrl})** · **[使用 Wan 3.0 Prime API](${primeUrl})** · **[查看价格](${pricingUrl})** · **[API 文档](${wanDocs})** · **[English](./README.md)** · **[提交案例](https://github.com/BeatAPI/awesome-wan-3-0-prompts/issues/new?template=prompt.yml)**

[已核验画廊](#已核验视频提示词画廊) · [API 快速接入](#beatapi-wan-30-与-wan-30-prime-api-快速接入) · [收录标准](#收录标准与证据边界)

## 已核验视频提示词画廊

以下 **${catalog.prompts.length} 条**案例均附完整原始 Prompt、BeatAPI CDN 永久托管成片（WebM）及起始参考图（如适用），点击卡片查看详情页与参数说明：

${grid}

查看结构化目录：[\`prompts/README.md\`](./prompts/README.md) · 原始 JSON 数据：[\`prompts/catalog.json\`](./prompts/catalog.json) · 待复核研究线索：[\`sources/candidates.json\`](./sources/candidates.json)。

## BeatAPI Wan 3.0 与 Wan 3.0 Prime API 快速接入

Wan 3.0 与 Wan 3.0 Prime 均已在 BeatAPI 正式上线，通过统一的异步视频任务接口（\`POST /v1/videos/tasks\` → \`GET /v1/tasks/{id}\`）调用，支持 480p / 720p / 1080p 与 16:9、9:16、1:1、4:3、3:4 五种画幅：

| 模型 | Model ID | 单次时长 | 支持输入模式 | 官网页面 | API 文档 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Wan 3.0** | \`wan-3.0\` | 2–30 秒 | 文生视频、首帧图/多图参考（≤10）、视频/音频参考（各 ≤5，与图片互斥） | [Wan 3.0 API](${wanUrl}) | [文档](${wanDocs}) |
| **Wan 3.0 Prime** | \`wan-3.0-prime\` | 4–30 秒 | 文生视频、首帧图/多图参考（≤10）、视频/音频参考（各 ≤5，与图片互斥） | [Wan 3.0 Prime API](${primeUrl}) | [文档](${primeDocs}) |

最新按秒计费与分辨率阶梯见 [BeatAPI 官方价格页](${pricingUrl})。

\`\`\`bash
# 1. 创建 Wan 3.0 / Wan 3.0 Prime 异步视频任务
curl -X POST "https://api.beatapi.io/v1/videos/tasks" \\
  -H "Authorization: Bearer $BEATAPI_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "model": "wan-3.0-prime",
    "prompt": "A slow orbital shot across a sunlit harbor pier at golden hour, warm 35mm film grain.",
    "duration": 10,
    "aspect_ratio": "16:9",
    "resolution": "720p"
  }'

# 2. 轮询任务状态并读取 data.output.media
curl "https://api.beatapi.io/v1/tasks/<task_id>" \\
  -H "Authorization: Bearer $BEATAPI_API_KEY"
\`\`\`

## 收录标准与证据边界

- 每条正式案例均需具备完整可复用 Prompt、对应成片视频、明确模型版本（\`wan-3.0\` 或 \`wan-3.0-prime\`）以及可追溯来源；只有单条转发视频而缺少完整提示词的内容继续保留在 [\`sources/candidates.json\`](./sources/candidates.json)。
- 本仓库由 BeatAPI 独立维护，与阿里巴巴、通义实验室及 Wan 团队无官方隶属关系。第三方提示词、视频与商标权利归各自权利人所有。

## 许可证

BeatAPI 原创文档采用 CC BY 4.0，脚本采用 MIT。详见 [LICENSE.md](./LICENSE.md)。
`;
  }

  return `<p align="center">
  <a href="${heroHref}">
    <img src="./assets/readme-hero.webp" alt="${heroAlt}" width="100%" />
  </a>
</p>

# Awesome Wan 3.0 Prompts

Verified prompt-and-video gallery for **Wan 3.0** (\`wan-3.0\`) and **Wan 3.0 Prime** (\`wan-3.0-prime\`) — covering 2–30s multi-beat storytelling, anime action choreography, image-to-video fashion/lifestyle edits, and reference-guided motion. Maintained by [BeatAPI](https://beatapi.io/wan-3-0-api?${utm}).

**[Use Wan 3.0 API](${wanUrl})** · **[Use Wan 3.0 Prime API](${primeUrl})** · **[Pricing](${pricingUrl})** · **[API Docs](${wanDocs})** · **[简体中文](./README.zh-CN.md)** · **[Contribute](https://github.com/BeatAPI/awesome-wan-3-0-prompts/issues/new?template=prompt.yml)**

[Verified Gallery](#verified-video-prompt-gallery) · [API Quickstart](#beatapi-wan-30--wan-30-prime-api-quickstart) · [Acceptance Standard](#acceptance-standard--evidence-boundary)

## Verified Video Prompt Gallery

All **${catalog.prompts.length} verified entries** pair full unaltered prompts with BeatAPI CDN-hosted WebM video outputs and starting reference frames where applicable. Click any card to inspect the complete prompt and shot breakdown:

${grid}

Browse the table index in [\`prompts/README.md\`](./prompts/README.md), machine-readable records in [\`prompts/catalog.json\`](./prompts/catalog.json), or unverified community leads in [\`sources/candidates.json\`](./sources/candidates.json).

## BeatAPI Wan 3.0 & Wan 3.0 Prime API Quickstart

Both **Wan 3.0** and **Wan 3.0 Prime** are live on BeatAPI via the unified asynchronous video task API (\`POST /v1/videos/tasks\` → \`GET /v1/tasks/{id}\`), supporting 480p, 720p, and 1080p across 16:9, 9:16, 1:1, 4:3, and 3:4 aspect ratios:

| Model | Model ID | Duration | Supported Inputs | Model Page | API Docs |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Wan 3.0** | \`wan-3.0\` | 2–30s | Text-to-video, opening frame / up to 10 image refs, or up to 5 video + 5 audio refs (mutually exclusive with images) | [Wan 3.0 API](${wanUrl}) | [Docs](${wanDocs}) |
| **Wan 3.0 Prime** | \`wan-3.0-prime\` | 4–30s | Text-to-video, opening frame / up to 10 image refs, or up to 5 video + 5 audio refs (mutually exclusive with images) | [Wan 3.0 Prime API](${primeUrl}) | [Docs](${primeDocs}) |

Check live per-second rates by resolution on the [BeatAPI Pricing page](${pricingUrl}).

\`\`\`bash
# 1. Create a Wan 3.0 or Wan 3.0 Prime async video task
curl -X POST "https://api.beatapi.io/v1/videos/tasks" \\
  -H "Authorization: Bearer $BEATAPI_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "model": "wan-3.0-prime",
    "prompt": "A slow orbital shot across a sunlit harbor pier at golden hour, warm 35mm film grain.",
    "duration": 10,
    "aspect_ratio": "16:9",
    "resolution": "720p"
  }'

# 2. Poll until data.status is succeeded, then read data.output.media
curl "https://api.beatapi.io/v1/tasks/<task_id>" \\
  -H "Authorization: Bearer $BEATAPI_API_KEY"
\`\`\`

## Acceptance Standard & Evidence Boundary

- Every verified gallery entry includes a complete reusable prompt, a matching video output, explicit model identity (\`wan-3.0\` or \`wan-3.0-prime\`), generation mode, duration, aspect ratio, and rights notes. Unverified clips missing complete prompts stay in [\`sources/candidates.json\`](./sources/candidates.json).
- This is an independent BeatAPI editorial project and is not affiliated with or endorsed by Alibaba, Tongyi Lab, or the Wan team. Third-party prompts, videos, and trademarks retain their original rights.

## License

BeatAPI-authored documentation is licensed under CC BY 4.0. Validation and build scripts are licensed under MIT. See [LICENSE.md](./LICENSE.md).
`;
}

function renderPromptsIndex() {
  const rows = catalog.prompts.map(
    (item) =>
      `| [${item.title.en}](./cases/${item.slug}.md) | \`${item.modelVariant}\` | ${item.mode} | ${item.duration} · ${item.aspectRatio} | [Watch WebM](${item.media.video}) |`
  );
  return `# Verified Wan 3.0 & Wan 3.0 Prime Prompt Catalog

All ${catalog.prompts.length} entries below are generated from [\`catalog.json\`](./catalog.json) with BeatAPI CDN-hosted outputs.

| Case | Model ID | Mode | Specs | Video |
| :--- | :--- | :--- | :--- | :--- |
${rows.join('\n')}

[Back to main gallery](../README.md) · [Use Wan 3.0 API](https://beatapi.io/wan-3-0-api?${utm}) · [Use Wan 3.0 Prime API](https://beatapi.io/wan-3-0-prime-api?${utm})
`;
}

function renderCasePage(item) {
  const isPrime = item.modelVariant === 'wan-3.0-prime';
  const apiPage = isPrime
    ? `https://beatapi.io/wan-3-0-prime-api?${utm}`
    : `https://beatapi.io/wan-3-0-api?${utm}`;
  const apiDocs = isPrime
    ? 'https://beatapi.io/docs/api-reference/video-api/wan-3-0-prime'
    : 'https://beatapi.io/docs/api-reference/video-api/wan-3-0';
  const relPreview = `../../${item.media.localPreview.replace(/^\.\//, '')}`;
  const refSection = item.media.localReferencePreview
    ? `\n## Reference Input Image\n\n<a href="${item.media.referenceImage}"><img src="../../${item.media.localReferencePreview.replace(/^\.\//, '')}" alt="${escHtml(item.title.en)} reference frame" width="640" /></a>\n\n- Direct reference image URL: [Open WebP](${item.media.referenceImage})\n`
    : '';
  const ingredients = item.ingredients.map((x) => `- ${x}`).join('\n');

  return `# ${item.title.en}

> ${item.title.zh}

**[Back to Gallery](../../README.md)** · **[Watch Video (WebM)](${item.media.video})** · **[Run \`${item.modelVariant}\` on BeatAPI](${apiPage})** · **[API Docs](${apiDocs})**

<a href="${item.media.video}"><img src="${relPreview}" alt="${escHtml(item.title.en)}" width="720" /></a>

## Overview

${item.description.en}

${item.description.zh}

| Field | Value |
| :--- | :--- |
| **Model** | ${modelLabel(item.modelVariant)} (\`${item.modelVariant}\`) |
| **Category** | ${item.category} |
| **Mode** | \`${item.mode}\` |
| **Duration / Aspect Ratio** | ${item.duration} · ${item.aspectRatio} |
| **Source** | [${item.source.name}](${item.source.url}) |
| **Output Video** | [Direct WebM](${item.media.video}) |
| **Reviewed** | ${item.reviewedAt} |

## Key Prompt Ingredients

${ingredients}
${refSection}
## Full Original Prompt

\`\`\`text
${item.prompt}
\`\`\`

## Technical Notes

- **EN:** ${item.notes.en}
- **ZH:** ${item.notes.zh}
- **Rights:** ${item.rightsStatus}

---

Run \`${item.modelVariant}\` via [BeatAPI](${apiPage}) · [API Reference](${apiDocs}) · [Pricing](https://beatapi.io/pricing?${utm})
`;
}

function writeOrCheck(relPath, content) {
  const full = join(root, relPath);
  const next = content.trimEnd() + '\n';
  if (check) {
    const current = readFileSync(full, 'utf8');
    if (current !== next) {
      throw new Error(`Generated file out of date: ${relPath}`);
    }
  } else {
    writeFileSync(full, next, 'utf8');
  }
}

if (!check) {
  mkdirSync(join(root, 'prompts/cases'), { recursive: true });
}
writeOrCheck('README.md', renderReadme('en'));
writeOrCheck('README.zh-CN.md', renderReadme('zh'));
writeOrCheck('prompts/README.md', renderPromptsIndex());
for (const item of catalog.prompts) {
  writeOrCheck(`prompts/cases/${item.slug}.md`, renderCasePage(item));
}

console.log(`${check ? 'Checked' : 'Built'} Wan 3.0 gallery with ${catalog.prompts.length} verified entries.`);
