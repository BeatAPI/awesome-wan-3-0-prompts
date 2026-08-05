<p align="center">
  <img src="./assets/readme-hero.webp" alt="BeatAPI Wan 3.0 Prompt 画廊" width="100%" />
</p>

# Awesome Wan 3.0 Prompts

由 [BeatAPI](https://beatapi.io) 维护的 Wan 3.0 视频 Prompt、对应输出与创作者来源研究仓库。

**[English](./README.md)** ·
**[提交候选案例](https://github.com/BeatAPI/awesome-wan-3-0-prompts/issues/new?template=prompt.yml)**

> [!IMPORTANT]
> 本仓库目前将 Wan 3.0 视为预览阶段模型。截至 2026 年 8 月 5 日，Wan 官方
> GitHub 组织与阿里云模型目录尚未公开 Wan 3.0 仓库或模型 ID。时长、分辨率、
> 音频、价格和是否开放权重等信息，在官方来源确认前均标记为未核验。

## 为什么现在建立仓库

X 上已经出现 Wan 3.0 Demo，但大多数帖子都在重复传播少数视频，缺少完整 Prompt
或官方模型证据。我们先建立稳定的公开入口和证据规范，再持续补充可核验案例。

最终只发布能够审计的组合：

```text
完整 Prompt + 对应输出 + 原始来源 + 模型证据
```

## 当前状态

- 仓库基础结构：已完成
- 候选来源清单：已建立
- 已核验 Prompt/输出组合：暂时为 0
- Wan 3.0 官方发布证据：等待确认
- BeatAPI 站内公开 Gallery：尚未发布

首批线索保存在 [`sources/candidates.json`](./sources/candidates.json)。候选记录不等于正式收录案例。

## 正式收录标准

每条已核验案例必须包含：

- 完整且可复用的 Prompt；
- 能与 Prompt 对应的公开视频；
- 明确的 Wan 3.0 模型证据；
- 原始帖子、作者和 Prompt 来源 URL；
- 生成模式、时长、画幅和参考素材职责；
- 真实的核验状态与复核日期；
- 任何拟转载媒体的权利说明。

只有发布消息、转发 Demo，或者只有视频没有对应 Prompt 的内容，继续留在候选池，
不会进入正式 Gallery。

## 计划分类

- 电影故事与多镜头叙事
- 产品广告与品牌短片
- 人物与参考素材驱动视频
- 音乐、表演与对白
- 动作、奇幻与视觉特效
- Vlog、UGC 与社交短视频
- Wan 3.0 与其他模型的同 Prompt 对比

## 证据边界

这是 BeatAPI 独立维护的编辑研究项目，与阿里巴巴、通义实验室和 Wan 团队没有隶属或
官方合作关系。公开帖子不能单独证明模型身份，也不会自动转让版权或授予媒体转载权。

正式收录前需要持续核对：

- [Wan 官方 GitHub](https://github.com/Wan-Video)
- [Wan 官方 X 账号](https://x.com/Alibaba_Wan)
- [阿里云模型更新列表](https://www.alibabacloud.com/help/en/model-studio/newly-released-models)

## 许可证

BeatAPI 原创文档采用 CC BY 4.0；验证代码采用 MIT。第三方 Prompt、视频、截图、
姓名、来源帖子和商标仍属于各自权利人。详见 [LICENSE.md](./LICENSE.md)。
