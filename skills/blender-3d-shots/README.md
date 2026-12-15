# blender-3d-shots · 给短视频加 3D 镜头

版本 1.0.0。先判断 3D 放在片子的哪一下，再选路线：让 Claude 通过 Blender MCP 在 Blender 里搭场景渲染（主路线）、用 Three.js 写零件拆解网页动画逐帧录成视频、或 Blender 定镜头再交 AI 视频模型重绘。产出透明底或干净版 3D 素材，接进原片。

*Add a few high-quality 3D shots to short videos: decide where 3D earns its place, then build it in Blender via Blender MCP, as a Three.js teardown page recorded frame by frame, or (paid) re-rendered by an AI video model.*

适合：发布片、私域片、商品视频的开头钩子、「几样东西变成一个成果」那一下、结尾价格卡、产品拆解。
不适合：整条片子的结构和文案；数字人口播；纯平面海报。

## 文件

| 文件 | 说明 |
|---|---|
| `SKILL.md` | 主入口：安装、放哪、三条路线、Blender 做法、网页拆解做法、出片前检查 |
| `references/pitfalls.md` | 16 条踩坑（对齐参数、颜色、渲染速度、预览不可信……） |

## 依赖

- [Blender](https://www.blender.org/)（免费）
- [Blender MCP](https://github.com/ahujasid/blender-mcp)（开源，作者 Siddharth Ahuja）：Blender 插件＋`uvx blender-mcp`
- B 路线另需 Node 或 Python 的 Playwright、ffmpeg

## 安装（Claude Code）

```bash
cp -R blender-3d-shots ~/.claude/skills/blender-3d-shots
claude mcp add blender -s user -- uvx blender-mcp
```

Blender 插件的装法见 `SKILL.md` 第〇节。装完**先打开 Blender，再新开会话**。

## 怎么用

「给这条片子开头加个 3D」「把这几张发票做成飞成一张表的 3D」「把这个产品做成零件拆解动画」。Claude 会先给 1–3 处候选方案让你选，再动手。

## 许可

MIT（本 skill 的文字）。Blender MCP 和 Blender 各自遵循它们自己的许可证。
