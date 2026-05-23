# MPC · RUNAWAY

A premium, hardware-inspired soundboard for the samples from Kanye West's *Runaway* (My Beautiful Dark Twisted Fantasy, 2010). Built as a 16-pad MPC interface with real phosphor LCD, knurled metal knobs, and rubber-pad illumination.

**[Live demo →](https://mctooter.github.io/runaway-mpc/)**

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

```bash
bun install
bun run dev
```

Then visit `http://localhost:5173`.

## Build for production

```bash
bun run build
```

Outputs static files to `dist/`. The GitHub Actions workflow at `.github/workflows/deploy.yml` builds and deploys to GitHub Pages automatically on every push to `main`.

## Credit

Sample audio mirrored from [runaway.haidrr.com](https://runaway.haidrr.com). Original samples by Kanye West, *Runaway*, from *My Beautiful Dark Twisted Fantasy* (Def Jam / Roc-A-Fella, 2010). Interface design and code by [@McTooter](https://github.com/McTooter).

## License

MIT — for the interface code. Audio samples remain the property of their respective owners.
