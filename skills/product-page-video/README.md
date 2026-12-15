# product-page-video · 从商品页出短视频

版本 1.1.0。已经上架的课程或产品，用广告思路先挖用户痛点、再找产品卖点，配成「角度」，每条片子只讲一个核心信息；按商品页先出一条发布片，再按角度和「视角 × 形式」一条条迭代。片里每句话都标商品页出处；逐字稿先让模拟用户只读，再交只读预审 Agent 审，人只看成片。适合团队里的新人批量出片。

*Turn a live product page into short videos with ad thinking: mine real user pain points, match them to product selling points, and make each video carry one message. One launch video first, then iterate. Every line traces back to the product page; scripts go through simulated viewers and a read-only review agent before anything is filmed.*

适合：课程、知识产品、电商商品的发布片、商品主图视频、私域激活片；负责人想让实习生批量出片又不想每条看方案。
不适合：还没有商品页的新品；纯口播日更、直播切片；剪辑软件本身的操作。

## 文件

| 文件 | 说明 |
|---|---|
| `SKILL.md` | 主入口：四条铁律、工作流 0–7、团队模式、踩过的坑 |
| `references/00-message.md` | 广告思路：原话库挖痛点、卖点池、角度地图、五拍结构、钩子四要素和打分卡、红线、效果不好先换什么 |
| `references/01-product-card.md` | 商品卡怎么建：主线、渠道版本、可以说／不能说、真素材、不答的问题 |
| `references/02-angles.md` | 六个视角 × 四种形式、钩子、起步选题表怎么排、迭代规则 |
| `references/03-script-and-review.md` | 逐字稿要点、模拟用户提示词、预审 Agent 提示词 |
| `references/04-checklist.md` | 出片检查清单（28 条） |
| `assets/product-card-template.md` | 商品卡模板（含原话库、卖点池、角度地图） |
| `assets/script-template.md` | 逐字稿模板 |
| `assets/variants-template.md` | 片子登记表模板 |

## 安装（Claude Code）

```bash
cp -R product-page-video ~/.claude/skills/product-page-video
```

只给某个项目用就放进 `你的项目/.claude/skills/`。装完新开一个会话生效。文件夹名必须和 `SKILL.md` 里的 `name` 一致。

## 怎么用

1. 先把商品页上的每个字转写成 `product_page.md`。
2. 说「按商品页给这个课建商品卡」，补上负责人定的主线和素材清单。
3. 说「按商品页出一条发布片」或「换 ② 痛点 × B 录屏再做一条」。

出片用你自己的剪辑工具或出片脚本；这个 skill 管的是「说什么、凭什么能说、怎么审、怎么迭代」。

## 许可

MIT。
