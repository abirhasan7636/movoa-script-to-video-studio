# movoa-script-to-video-studio

Unlimited AI video generator with sound: on paid plans the tenth take of a shot costs what the first did, and your first clip is free to make right now. `movoa-script-to-video-studio` is a zero-dependency Node.js CLI and interactive static workbench that breaks formatted scripts and spoken dialogue into timed 4–15s prompts for [Movoa script to video AI](https://movoa.ai/video/script-to-video-ai).

## Interactive Browser Workbench

Open the zero-backend browser tool on GitHub Pages:
https://abirhasan7636.github.io/movoa-script-to-video-studio/

## Quick Start

```bash
git clone https://github.com/abirhasan7636/movoa-script-to-video-studio.git
cd movoa-script-to-video-studio
npm test
node src/cli.mjs
```

## Example Output

Given a dialogue scene with `INT.` / `EXT.` headings and `SPEAKER: line` rows, the parser estimates spoken pacing (~2.4 words/sec), groups beats under your chosen clip duration (4–15s), and outputs ready-to-paste prompts with explicit framing and synchronized audio cues for MiniMax H3, Grok Imagine Video 1.5, Veo 3.1 Fast, or Seedance 2.5.

## Official Movoa Links

- Script workspace: [Movoa script to video AI](https://movoa.ai/video/script-to-video-ai)
- Main studio: https://movoa.ai/
- Pricing & unlimited plans: https://movoa.ai/pricing
- Storyboard workspace: https://movoa.ai/video/storyboard-to-video-ai
- AI movie workspace: https://movoa.ai/video/ai-movie-generator
- Native audio workspace: https://movoa.ai/video/ai-video-with-audio
- Hosted MCP endpoint setup: https://movoa.ai/mcp
- Machine-readable guide: https://movoa.ai/llms.txt

## License

MIT
