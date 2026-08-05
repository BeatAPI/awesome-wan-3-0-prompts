<p align="center">
  <img src="./assets/readme-hero.webp" alt="Wan 3.0 Prompt Gallery by BeatAPI" width="100%" />
</p>

# Awesome Wan 3.0 Prompts

A source-transparent research repository for Wan 3.0 video prompts, matching
outputs, and creator attribution, maintained by
[BeatAPI](https://beatapi.io).

**[中文说明](./README.zh-CN.md)** ·
**[Contribute a candidate](https://github.com/BeatAPI/awesome-wan-3-0-prompts/issues/new?template=prompt.yml)**

> [!IMPORTANT]
> Wan 3.0 is still treated as a preview in this repository. As of August 5,
> 2026, the official Wan GitHub organization and Alibaba Cloud model catalog do
> not expose a Wan 3.0 release or model ID. Preview claims such as duration,
> resolution, audio support, pricing, and open-weight availability remain
> unverified until an official source confirms them.

## Why this repository exists

Early Wan 3.0 demos are already circulating on X, but most posts repeat a small
number of videos without a complete prompt or official model evidence. This
repository reserves a stable public location and defines the evidence standard
before the gallery grows.

The goal is to publish pairs that can be audited:

```text
complete prompt + matching output + original source + model evidence
```

## Current status

- Repository scaffold: ready
- Candidate-source ledger: open
- Verified prompt/output pairs: none yet
- Official Wan 3.0 release evidence: pending
- Public BeatAPI gallery: not published yet

See [`sources/candidates.json`](./sources/candidates.json) for the first source
leads. Candidate records are not accepted gallery entries.

## Acceptance standard

A verified entry must include:

- a complete, reusable prompt;
- a public output video that maps to that prompt;
- explicit Wan 3.0 model evidence;
- the original post, author, and prompt-source URL;
- generation mode, duration, aspect ratio, and reference roles;
- an honest verification state and review date;
- a rights note for any media proposed for republication.

Announcements, reposted demos, or videos without a matching prompt remain in
the candidate ledger instead of the verified gallery.

## Planned collections

- Cinematic stories and multi-shot scenes
- Product commercials and brand films
- Character and reference-driven video
- Music, performance, and dialogue
- Action, fantasy, and visual effects
- Vlog, UGC, and social video
- Wan 3.0 versus other-model comparisons

## Repository layout

```text
assets/readme-hero.webp  repository cover
prompts/                 accepted prompt entries, added after verification
schema/prompt.schema.json
sources/candidates.json  unverified leads for research
.github/ISSUE_TEMPLATE/  structured contribution form
scripts/validate.mjs     catalog and evidence-ledger checks
```

## Evidence boundary

This is an independent BeatAPI editorial project. It is not affiliated with or
endorsed by Alibaba, Tongyi Lab, or the Wan team. A public post does not prove
model identity, transfer copyright, or grant media republication rights.

Official surfaces to recheck before accepting entries:

- [Wan on GitHub](https://github.com/Wan-Video)
- [Wan on X](https://x.com/Alibaba_Wan)
- [Alibaba Cloud model updates](https://www.alibabacloud.com/help/en/model-studio/newly-released-models)

## License

BeatAPI-authored documentation is licensed under CC BY 4.0. Validation code is
licensed under MIT. Third-party prompts, videos, screenshots, names, source
posts, and trademarks retain their original rights. See [LICENSE.md](./LICENSE.md).
