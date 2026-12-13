# DSH 推理等级滑条 · Codex 对标版

> 给 DeepSeek Harness 的模型菜单装上一条**与 Codex 真身同构**的推理等级滑条。

[![npm](https://img.shields.io/npm/v/dsh-codex-effort-slider?label=npm&color=007ec6)](https://www.npmjs.com/package/dsh-codex-effort-slider)
[在线试玩](https://zerin-emm.github.io/dsh-codex-effort-slider/)

**在线试玩**：[https://zerin-emm.github.io/dsh-codex-effort-slider/](https://zerin-emm.github.io/dsh-codex-effort-slider/) —— 直接拖那根滑条，紫色条纹会随 tint 弹簧淡入。

---

## 它长什么样

![Codex 对标四态](preview/screenshots/codex-parity.png)

![Max 档细节](preview/screenshots/codex-detail.png)

---

## 安装

**DSH Desktop**：设置 → 插件 → 添加插件 → 输入

~~~
github:Zerin-emm/dsh-codex-effort-slider
~~~

装完**完全退出并重开** DSH（关窗口不够，要退出进程），再打开模型菜单，「推理等级」那一行下面就是滑条。

**TUI / CLI**：

~~~sh
dsh plugin add github:Zerin-emm/dsh-codex-effort-slider
~~~

---

## 和 Codex 真身对上了什么

| Codex 真身 | 本实现 |
|---|---|
| 实心蓝填充 `--blue-400` | `.ces-fill` 实心底色，起始色写进 `--cx-blue`（仍可自定义） |
| 紫色条纹遮罩 `:before`，四停靠点 20% / 43% / 65% / 84% | `.ces-energy` 内联同款条纹（深紫 → 紫罗兰 → 深紫 → 紫罗兰） |
| `--power-slider-fill-tint` 同时驱动遮罩 opacity 与填充 `calc(1 - .28 * tint)` | `--cx-tint` 同款双重驱动 |
| tint 由内部状态直接给出 | tint 由**真实弹簧**（stiffness 170 / damping 26 / mass 1）驱动，停下后会「呼吸」一下再收敛 |
| 刻度每档一枚图标 | 刻度带档位首字字形（`.ces-tick__glyph`）与 `data-locked` 态 |
| canvas 粒子 + 环形轨道 | `.ces-canvas` 画布轨道粒子（22 颗，强度随 tint） |
| 隐藏原生 `input[type=range]` + `role=slider` | 轨道保留 `role=slider` / aria-valuenow / aria-valuetext，另挂隐藏 range 镜像做值同步 |
| 拖动中只预览，松手才提交 | 沿用上游：**拖动不写宿主**，松手提交一次 |

## 按你的要求**没有**做的两件

1. **Ultra 门禁**：Codex 的 Ultra 档会切 agentMode 并弹「继续用完全访问」确认框 —— 本实现**不做**，档位完全由模型提供。
2. **固定 9 档**：Codex 的 None/Minimal/Light/Medium/High/Extra High/Max/Ultra/Persistent 是写死的 —— 本实现**不做**，档位列表来自模型目录（Auto + 若干手动档），最右端 = 模型的最高**手动**档。

---

## 右键菜单

在滑条上点右键（触屏长按 / 键盘 `Shift+F10`）打开设置：配色、刻度、粒子形状、四个特效开关、动画手感。设置即时生效并保存在当前客户端。

> 配色仍可自定义。Codex 条纹用的是「深紫 ↔ 紫罗兰」两支色，
> 在设置里对应 **起始色 = 填充蓝**、**中段色 = 紫罗兰（持久档实色）**、**最高档颜色 = 深紫（条纹暗部）**。

---

## 开发

~~~sh
npm test         # 离线回归（660 项）
npm run preview  # 生成 preview/panel.html 本地交互页
npm run preview:css  # 从真实产物导出 preview/bundle.css
~~~

运行时逻辑全在 `lib/client.js`（零依赖、无构建）；`lib/index.js` 是宿主半边，只做产物静态审计。
离线测试台在 `test/`：假官方菜单 + 假宿主 + 真产物。

---

## 致谢与许可

DSH 接入层、提交协议、诊断与设置面板来自 [Microqian2th/dsh-codex-effort-slider](https://github.com/Microqian2th/dsh-codex-effort-slider)（MIT）。
Codex 对标层的结构来自对 Codex 桌面端产物的逆向分析。

MIT License，见 [LICENSE](LICENSE)；归属说明见 [NOTICE](NOTICE)。