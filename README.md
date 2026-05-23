# MPC · RUNAWAY

A premium, hardware-inspired soundboard for the samples from Kanye West's *Runaway* (My Beautiful Dark Twisted Fantasy, 2010). Built as a 16-pad MPC interface with real phosphor LCD, knurled metal knobs, and rubber-pad illumination.

[Live demo](https://zant.zo.space/runaway)

## Stack

- Vite + React 19 + TypeScript
- Tailwind CSS 4
- Web Audio (HTMLAudioElement with blob preloading)
- Fonts: Big Shoulders Display, JetBrains Mono, Instrument Serif

## Controls

| Keys | Pads |
| --- | --- |
| `A` `S` `D` `F` `G` `H` `J` `K` | Piano 1–8 |
| `Z` `X` `C` `V` `B` `N` | Beat · Stars · Hey! · Loop · Ladies · LookAtCha |
| `M` | Reset all |
| `?` / `/` | Toggle info |
| `Esc` | Close info |

Toggle **SPAM MODE** to layer overlapping triggers instead of cutting.

## Run locally

\`\`\`bash
bun install
bun run dev
\`\`\`

## Credit

Sounds mirrored from [runaway.haidrr.com](https://runaway.haidrr.com). Original samples by Kanye West. Interface design and code by [@zant](https://zant.zo.computer).

## License

MIT — for the interface code. Audio samples are property of their respective owners.
