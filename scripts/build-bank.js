'use strict';

/* Build the shipped question bank from the topic files in questions/.
   Source of truth:   questions/*.js (one file per topic), meta.js
   Generated output:  dist/questions.js

   Usage:
     npm run build                     approved items -> dist/questions.js
     node scripts/build-bank.js --pending
                                       approved + pending -> dist/questions.preview.js
     node scripts/build-bank.js --check
                                       verify dist/questions.js is up to date
     node scripts/build-bank.js --out <file>
                                       write to a specific path

   The build validates ids, answers, options, rationale, wiki titles, test-plan
   names, and the priority/calculation flags. A bad source item fails the build
   instead of shipping. */

const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const ROOT = path.join(__dirname, '..');
const SOURCE_DIR = path.join(ROOT, 'questions');
const META_FILE = path.join(ROOT, 'meta.js');
const HYPOTHETICALS_FILE = path.join(ROOT, 'hypotheticals.js');
const CASES_FILE = path.join(ROOT, 'cases.js');
const DEFAULT_OUT = path.join(ROOT, 'dist', 'questions.js');
const PREVIEW_OUT = path.join(ROOT, 'dist', 'questions.preview.js');
const STATUSES = ['approved', 'pending', 'rejected'];

const problems = [];

function problem(where, message) {
  problems.push(`${where}: ${message}`);
}

function readScript(file, names) {
  const context = {};
  vm.createContext(context);
  vm.runInContext(fs.readFileSync(file, 'utf8'), context, { filename: file });
  const values = {};
  for (const name of names) values[name] = vm.runInContext(name, context);
  return values;
}

function validateOptions(q, where) {
  if (!Array.isArray(q.options) || q.options.length < 4 || q.options.length > 5) {
    problem(where, 'needs 4 or 5 options');
    return;
  }
  for (const option of q.options) {
    if (typeof option !== 'string' || !option.trim()) {
      problem(where, 'has an empty or non-string option');
      break;
    }
  }
  if (new Set(q.options).size !== q.options.length) {
    problem(where, 'has duplicate options');
  }
}

function validateAnswer(q, where) {
  const hasAnswers = Array.isArray(q.answers);
  const hasAnswer = q.answer !== undefined;

  if (hasAnswers && hasAnswer) {
    problem(where, 'must use either `answer` or `answers`, not both');
    return;
  }
  if (!hasAnswers && !hasAnswer) {
    problem(where, 'has no `answer` or `answers` field');
    return;
  }
  if (q.type === 'sata' && !hasAnswers) {
    problem(where, 'is type "sata" but has no `answers` array');
    return;
  }

  const indices = hasAnswers ? q.answers : [q.answer];
  if (!Array.isArray(indices) || !indices.length) {
    problem(where, 'has an empty answer key');
    return;
  }
  for (const index of indices) {
    if (!Number.isInteger(index) || index < 0 || index >= (q.options || []).length) {
      problem(where, `answer index ${index} is out of range`);
    }
  }
  if (new Set(indices).size !== indices.length) {
    problem(where, 'has duplicate answer indices');
  }
}

function validateQuestion(q, where, testplans) {
  if (!q || typeof q !== 'object' || Array.isArray(q)) {
    problem(where, 'is not an object');
    return;
  }
  if (!Number.isInteger(q.id) || q.id < 1) {
    problem(where, 'needs a positive integer `id`');
  }
  if (typeof q.category !== 'string' || !q.category.trim()) {
    problem(where, 'needs a `category`');
  }
  if (typeof q.question !== 'string' || q.question.trim().length < 10) {
    problem(where, 'needs question text');
  }
  validateOptions(q, where);
  validateAnswer(q, where);
  if (typeof q.rationale !== 'string' || q.rationale.trim().length <= 20) {
    problem(where, 'needs a rationale longer than 20 characters');
  }
  if (typeof q.wiki !== 'string' || !q.wiki || /\s/.test(q.wiki)) {
    problem(where, 'needs a Wikipedia title without spaces');
  }
  if (q.status !== undefined && !STATUSES.includes(q.status)) {
    problem(where, `status must be one of ${STATUSES.join(', ')}`);
  }
  if (q.testplan !== undefined && !testplans.has(q.testplan)) {
    problem(where, `unknown test-plan area "${q.testplan}"`);
  }
  if (q.priority !== undefined && typeof q.priority !== 'boolean') {
    problem(where, '`priority` must be true or false');
  }
  if (q.calc !== undefined && typeof q.calc !== 'boolean') {
    problem(where, '`calc` must be true or false');
  }
}

function validateCase(q, where) {
  if (!q || typeof q !== 'object') {
    problem(where, 'is not an object');
    return;
  }
  for (const field of ['caseId', 'caseTitle', 'caseText', 'question']) {
    if (typeof q[field] !== 'string' || !q[field].trim()) problem(where, `needs \`${field}\``);
  }
  validateOptions(q, where);
  validateAnswer(q, where);
  if (typeof q.rationale !== 'string' || q.rationale.trim().length <= 20) {
    problem(where, 'needs a rationale longer than 20 characters');
  }
  if (typeof q.wiki !== 'string' || !q.wiki || /\s/.test(q.wiki)) {
    problem(where, 'needs a Wikipedia title without spaces');
  }
}

function parseArgs(argv) {
  const options = { includePending: false, check: false, out: null };
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === '--pending' || arg === '--include-pending') options.includePending = true;
    else if (arg === '--check') options.check = true;
    else if (arg === '--out') options.out = path.resolve(argv[++i] || '');
    else if (arg.startsWith('--out=')) options.out = path.resolve(arg.slice(6));
    else {
      console.error(`Unknown argument: ${arg}`);
      process.exit(2);
    }
  }
  return options;
}

function main() {
  const options = parseArgs(process.argv.slice(2));
  const outFile = options.out || (options.includePending ? PREVIEW_OUT : DEFAULT_OUT);

  const meta = readScript(META_FILE, ['TESTPLAN_TARGETS', 'TESTPLAN_MAP', 'TESTPLAN_WIKI']);
  const testplans = new Set(meta.TESTPLAN_TARGETS.map(t => t.name));

  const topicFiles = fs.readdirSync(SOURCE_DIR)
    .filter(file => file.endsWith('.js'))
    .sort();

  if (!topicFiles.length) {
    console.error('No topic files found in questions/.');
    process.exit(1);
  }

  const sources = [];
  for (const file of topicFiles) {
    const filePath = path.join(SOURCE_DIR, file);
    const context = {};
    vm.createContext(context);
    vm.runInContext(fs.readFileSync(filePath, 'utf8'), context, { filename: filePath });
    const items = vm.runInContext('TOPIC_QUESTIONS', context);
    if (!Array.isArray(items)) {
      problem(file, 'must define a TOPIC_QUESTIONS array');
      continue;
    }
    items.forEach((q, index) => {
      const where = `${file}[${index}]${q && q.id !== undefined ? ` (id ${q.id})` : ''}`;
      validateQuestion(q, where, testplans);
      sources.push({ q, where, file });
    });
  }

  const seenIds = new Map();
  for (const { q, where } of sources) {
    if (!q || !Number.isInteger(q.id)) continue;
    if (seenIds.has(q.id)) problem(where, `duplicate id ${q.id} also used in ${seenIds.get(q.id)}`);
    else seenIds.set(q.id, where);
  }

  const included = sources.filter(({ q }) => {
    if (!q) return false;
    const status = q.status || 'approved';
    return status === 'approved' || (options.includePending && status === 'pending');
  });

  const bank = included.map(({ q }) => {
    const item = Object.assign({}, q);
    item.status = item.status || 'approved';
    item.testplan = item.testplan || meta.TESTPLAN_MAP[item.id] || 'Management of Care';
    return item;
  });

  const includedIds = new Set(bank.map(q => q.id));
  const priorityIds = bank.filter(q => q.priority === true).map(q => q.id).sort((a, b) => a - b);
  const calcIds = bank.filter(q => q.calc === true).map(q => q.id).sort((a, b) => a - b);

  const { HYPOTHETICAL_BANK } = readScript(HYPOTHETICALS_FILE, ['HYPOTHETICAL_BANK']);
  const hypotheticalIds = new Set();
  HYPOTHETICAL_BANK.forEach((q, index) => {
    const where = `hypotheticals.js[${index}] (id ${q && q.id})`;
    if (!q || typeof q.id !== 'string' || !q.id.trim()) problem(where, 'needs a string `id`');
    else if (hypotheticalIds.has(q.id)) problem(where, `duplicate id ${q.id}`);
    else hypotheticalIds.add(q.id);
    validateOptions(q, where);
    validateAnswer(q, where);
    if (typeof q.rationale !== 'string' || q.rationale.trim().length <= 20) {
      problem(where, 'needs a rationale longer than 20 characters');
    }
    if (typeof q.wiki !== 'string' || !q.wiki || /\s/.test(q.wiki)) {
      problem(where, 'needs a Wikipedia title without spaces');
    }
    if (!includedIds.has(q.baseId)) {
      problem(where, `base item ${q.baseId} is not in the built bank`);
    }
  });

  const { CASE_BANK } = readScript(CASES_FILE, ['CASE_BANK']);
  CASE_BANK.forEach((q, index) => validateCase(q, `cases.js[${index}] (${q && q.caseId})`));

  if (problems.length) {
    console.error(`\n${problems.length} source problem${problems.length === 1 ? '' : 's'} found:\n`);
    for (const message of problems) console.error(`  • ${message}`);
    console.error('\nBuild stopped. Fix the source files and run again.\n');
    process.exit(1);
  }

  const statusLabel = options.includePending ? 'approved + pending' : 'approved';
  const output = `/* AUTO-GENERATED FILE — do not edit by hand.
   Built from questions/*.js and meta.js by scripts/build-bank.js.
   Included statuses: ${statusLabel}
   Rebuild with: npm run build */

const QUESTION_BANK = ${JSON.stringify(bank, null, 2)};

const TESTPLAN_TARGETS = ${JSON.stringify(meta.TESTPLAN_TARGETS, null, 2)};

const TESTPLAN_MAP = ${JSON.stringify(meta.TESTPLAN_MAP, null, 2)};

const TESTPLAN_WIKI = ${JSON.stringify(meta.TESTPLAN_WIKI, null, 2)};

const PRIORITY_IDS = ${JSON.stringify(priorityIds)};

const CALC_IDS = ${JSON.stringify(calcIds)};
`;

  fs.mkdirSync(path.dirname(outFile), { recursive: true });

  const existing = fs.existsSync(outFile) ? fs.readFileSync(outFile, 'utf8') : null;
  if (options.check) {
    if (existing !== output) {
      console.error(`${path.relative(ROOT, outFile)} is out of date. Run: npm run build`);
      process.exit(1);
    }
    console.log(`${path.relative(ROOT, outFile)} is up to date (${bank.length} questions).`);
    return;
  }

  if (existing !== output) fs.writeFileSync(outFile, output);

  console.log(`Built ${path.relative(ROOT, outFile)}: ${bank.length} questions (${statusLabel}), ` +
    `${priorityIds.length} priority, ${calcIds.length} calc.`);
}

main();
