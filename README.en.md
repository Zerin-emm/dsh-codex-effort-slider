# DSH Reasoning-Effort Slider · Codex Parity

> A Codex-parity reasoning-effort slider for DeepSeek Harness: solid blue fill + striped purple tint mask driven by a real spring + canvas particles.

[Online playground](https://zerin-emm.github.io/dsh-codex-effort-slider/)

## Install

**DSH Desktop**: Settings → Plugins → Add plugin, enter

~~~
github:Zerin-emm/dsh-codex-effort-slider
~~~

Then fully quit and restart DSH. The slider appears under the “Reasoning effort” row of the model menu.

**TUI / CLI**:

~~~sh
dsh plugin add github:Zerin-emm/dsh-codex-effort-slider
~~~

## Parity with Codex

| Codex | Here |
|---|---|
| Solid `--blue-400` fill | `.ces-fill` solid base, start colour exposed as `--cx-blue` |
| Striped purple tint mask (20/43/65/84%) | `.ces-energy` same four-stop stripe |
| `--power-slider-fill-tint` drives both mask opacity and `calc(1 - .28 * tint)` | `--cx-tint` drives both |
| Tint from internal state | Tint from a real spring (stiffness 170 / damping 26 / mass 1) |
| One icon per tick | Per-level glyph ticks + `data-locked` state |
| Canvas particles | `.ces-canvas` orbit particles |
| Hidden native range input | `role=slider` + hidden range mirror |

## Not implemented (by request)

1. **Ultra gate** — no agentMode switch, no full-access confirmation.
2. **Fixed 9 levels** — levels come from the model directory instead.

## Development

~~~sh
npm test
npm run preview
~~~

MIT License — see [LICENSE](LICENSE) and [NOTICE](NOTICE).