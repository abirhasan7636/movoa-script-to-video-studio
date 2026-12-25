#!/usr/bin/env node
import { readFileSync } from 'node:fs';
import { parseScriptToBeats } from './parser.mjs';

const args = process.argv.slice(2);
const fileIdx = args.indexOf('--file');
const script = fileIdx >= 0
  ? readFileSync(args[fileIdx + 1], 'utf8')
  : 'INT. COFFEE SHOP - MORNING\nMAYA: We have three minutes before the train leaves.\nLEO: Then take the cup and run.';

const result = parseScriptToBeats(script, { maxBeatSeconds: 10, aspectRatio: '16:9', model: 'minimax-h3' });
console.log(JSON.stringify(result, null, 2));
