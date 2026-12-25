import test from 'node:test';
import assert from 'node:assert/strict';
import { parseScriptToBeats } from '../src/parser.mjs';

test('parseScriptToBeats splits dialogue and scene headings into timed Movoa prompts', () => {
  const script = `
INT. ROOFTOP STUDIO - DUSK
Wide crane push toward a glass desk overlooking the harbor.
MAYA: Every single take has to match the rain outside.
LEO: Keep the microphone rolling and let us run take four right now.
EXT. HARBOR WALKWAY - NIGHT
MAYA: That cut works cleanly with the sound of the ferry horn.
`;
  const res = parseScriptToBeats(script, { maxBeatSeconds: 8, aspectRatio: '16:9', model: 'grok-imagine-video-1-5' });
  assert.ok(res.totalBeats >= 2);
  assert.equal(res.aspectRatio, '16:9');
  assert.match(res.beats[0].prompt, /MAYA says:/);
});

test('parseScriptToBeats rejects empty script', () => {
  assert.throws(() => parseScriptToBeats('   '), /non-empty/);
});
