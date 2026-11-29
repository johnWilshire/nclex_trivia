'use strict';

/* Builds a shareable zip of the game, one level above the project folder.
   Excludes the copyrighted source PDFs in docs/ and local clutter.
   Usage: npm run zip   (or: node scripts/make-zip.js) */

const { execFileSync } = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');

const projectDir = path.join(__dirname, '..');
const outFile = path.resolve(projectDir, '..', `${path.basename(projectDir)}.zip`);
const excludes = ['docs/*', '*.DS_Store', 'node_modules/*', 'graphify-out/*', '.git/*'];

if (fs.existsSync(outFile)) fs.unlinkSync(outFile);

const args = ['-r', '-q', outFile, '.'];
for (const pattern of excludes) args.push('-x', pattern);

execFileSync('zip', args, { cwd: projectDir, stdio: 'inherit' });

const kb = Math.round(fs.statSync(outFile).size / 1024);
console.log(`Wrote ${outFile} (${kb} KB)`);
