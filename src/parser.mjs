/**
 * Deterministic screenplay / dialogue script parser for Movoa multi-take clips.
 * Splits formatted lines into 4–15s spoken beats with camera framing and audio cues.
 */
export const WORDS_PER_SECOND = 2.4;

export function parseScriptToBeats(scriptText, { maxBeatSeconds = 12, aspectRatio = '16:9', model = 'minimax-h3' } = {}) {
  const lines = String(scriptText || '')
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);
  if (!lines.length) throw new Error('scriptText must contain at least one non-empty line');

  const rawEntries = [];
  let currentScene = 'Interior — natural daylight';
  for (const line of lines) {
    if (/^(INT\.|EXT\.|SCENE\b)/i.test(line)) {
      currentScene = line;
      continue;
    }
    const dlg = line.match(/^([A-Z][A-Za-z0-9 _-]{1,24}):\s*(.+)$/);
    if (dlg) {
      const words = dlg[2].split(/\s+/).filter(Boolean).length;
      rawEntries.push({
        type: 'dialogue',
        scene: currentScene,
        speaker: dlg[1].trim(),
        line: dlg[2].trim(),
        estSeconds: Math.max(2, Math.ceil(words / WORDS_PER_SECOND)),
      });
    } else {
      rawEntries.push({
        type: 'action',
        scene: currentScene,
        speaker: null,
        line,
        estSeconds: 3,
      });
    }
  }

  const beats = [];
  let bucket = [];
  let accSec = 0;
  for (const entry of rawEntries) {
    if (bucket.length && accSec + entry.estSeconds > maxBeatSeconds) {
      beats.push(finalizeBeat(beats.length + 1, bucket, accSec, aspectRatio, model));
      bucket = [];
      accSec = 0;
    }
    bucket.push(entry);
    accSec += entry.estSeconds;
  }
  if (bucket.length) {
    beats.push(finalizeBeat(beats.length + 1, bucket, Math.min(15, Math.max(4, accSec)), aspectRatio, model));
  }
  return {
    model,
    aspectRatio,
    totalBeats: beats.length,
    totalEstimatedSeconds: beats.reduce((s, b) => s + b.durationSeconds, 0),
    beats,
  };
}

function finalizeBeat(beatNumber, entries, durationSeconds, aspectRatio, model) {
  const scene = entries[0].scene;
  const speakers = [...new Set(entries.filter((e) => e.speaker).map((e) => e.speaker))];
  const actions = entries.filter((e) => e.type === 'action').map((e) => e.line);
  const dialogues = entries.filter((e) => e.type === 'dialogue').map((e) => `${e.speaker} says: "${e.line}"`);
  const prompt = [
    `[${aspectRatio} | ${durationSeconds}s | ${model}]`,
    `Setting: ${scene}.`,
    actions.length ? `Visual action: ${actions.join(' ')}` : 'Medium shot holding steady lighting and framing.',
    dialogues.length ? `Spoken audio: ${dialogues.join(' ')}` : 'Ambient room tone and natural foley sound.',
  ].join(' ');
  return { beatNumber, durationSeconds, scene, speakers, prompt };
}
