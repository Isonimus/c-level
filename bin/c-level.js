#!/usr/bin/env node

import { copyFileSync, existsSync, mkdirSync, appendFileSync, readdirSync, writeFileSync, readFileSync } from 'fs';
import { resolve, join, dirname } from 'path';
import { createInterface } from 'readline';
import { fileURLToPath } from 'url';

const PKG_ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const PKG = JSON.parse(readFileSync(join(PKG_ROOT, 'package.json'), 'utf8'));

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function copyDir(src, dest) {
  mkdirSync(dest, { recursive: true });
  for (const entry of readdirSync(src, { withFileTypes: true })) {
    const srcPath = join(src, entry.name);
    const destPath = join(dest, entry.name);
    if (entry.isDirectory()) copyDir(srcPath, destPath);
    else copyFileSync(srcPath, destPath);
  }
}

function updateGitignore(targetDir) {
  const gitignorePath = join(targetDir, '.gitignore');
  const block = '# c-level reports\nreports/*.md\n!reports/.gitkeep\n';
  if (existsSync(gitignorePath)) {
    const content = readFileSync(gitignorePath, 'utf8');
    if (content.includes('reports/*.md')) return 'already configured';
    appendFileSync(gitignorePath, '\n' + block);
    return 'updated';
  }
  writeFileSync(gitignorePath, block);
  return 'created';
}

function scaffoldReports(targetDir) {
  mkdirSync(join(targetDir, 'reports'), { recursive: true });
  const gitkeep = join(targetDir, 'reports', '.gitkeep');
  if (!existsSync(gitkeep)) writeFileSync(gitkeep, '');
}

function ask(rl, question) {
  return new Promise(resolve => rl.question(question, resolve));
}

// ---------------------------------------------------------------------------
// Adapters
// ---------------------------------------------------------------------------

const ADAPTERS = [
  {
    id: 'claude-code',
    name: 'Claude Code',
    note: 'Full multi-phase pipeline with slash commands',
  },
  {
    id: 'cursor',
    name: 'Cursor',
    note: 'Agent rules via @rule-name in Cursor Chat',
  },
];

function installClaudeCode(targetDir) {
  const results = [];

  const promptsSrc = join(PKG_ROOT, 'prompts');
  copyDir(promptsSrc, join(targetDir, 'prompts'));
  results.push(`✔  prompts/  (${readdirSync(promptsSrc).length} files)`);

  const commandsSrc = join(PKG_ROOT, '.claude', 'commands');
  copyDir(commandsSrc, join(targetDir, '.claude', 'commands'));
  results.push(`✔  .claude/commands/  (${readdirSync(commandsSrc).length} files)`);

  scaffoldReports(targetDir);
  results.push('✔  reports/.gitkeep');

  results.push(`✔  .gitignore  (${updateGitignore(targetDir)})`);

  return {
    results,
    next: 'Open Claude Code in this directory and run /assess <repo_path> to get started.',
  };
}

function installCursor(targetDir) {
  const results = [];

  const promptsSrc = join(PKG_ROOT, 'prompts');
  copyDir(promptsSrc, join(targetDir, 'prompts'));
  results.push(`✔  prompts/  (${readdirSync(promptsSrc).length} files)`);

  const rulesSrc = join(PKG_ROOT, 'adapters', 'cursor', 'commands');
  copyDir(rulesSrc, join(targetDir, '.cursor', 'rules'));
  results.push(`✔  .cursor/rules/  (${readdirSync(rulesSrc).length} files)`);

  scaffoldReports(targetDir);
  results.push('✔  reports/.gitkeep');

  results.push(`✔  .gitignore  (${updateGitignore(targetDir)})`);

  return {
    results,
    next: 'In Cursor Chat or Agent, type @assess <repo_path> to run a full assessment.',
  };
}

// ---------------------------------------------------------------------------
// Commands
// ---------------------------------------------------------------------------

function showHelp() {
  console.log(`
  c-level v${PKG.version}
  AI-powered executive advisory for software projects

  Usage:
    c-level init [path]                   Install in current dir (or [path])
    c-level init --adapter <id> [path]    Non-interactive install

  Options:
    --adapter <id>   claude-code | cursor
    --version, -v    Print version
    --help, -h       Show this help

  Examples:
    npx c-level init
    npx c-level init /path/to/my-project
    npx c-level init --adapter cursor
`);
}

async function cmdInit(args) {
  let adapterId = null;
  let targetDir = process.cwd();

  for (let i = 0; i < args.length; i++) {
    if (args[i] === '--adapter' && args[i + 1]) {
      adapterId = args[++i];
    } else if (!args[i].startsWith('--')) {
      targetDir = resolve(args[i]);
    }
  }

  if (!existsSync(targetDir)) {
    console.error(`\n  Error: directory not found: ${targetDir}\n`);
    process.exit(1);
  }

  console.log('\n  C-Level Advisory System\n');

  if (!adapterId) {
    const rl = createInterface({ input: process.stdin, output: process.stdout });
    console.log('  Which AI assistant do you use?\n');
    ADAPTERS.forEach((a, i) => {
      console.log(`    ${i + 1}.  ${a.name}  —  ${a.note}`);
    });
    console.log();
    const answer = await ask(rl, '  Enter number [1]: ');
    rl.close();
    const idx = answer.trim() === '' ? 0 : parseInt(answer.trim(), 10) - 1;
    const chosen = ADAPTERS[idx];
    if (!chosen) {
      console.error('  Invalid selection.\n');
      process.exit(1);
    }
    adapterId = chosen.id;
  }

  const adapter = ADAPTERS.find(a => a.id === adapterId);
  if (!adapter) {
    console.error(`\n  Unknown adapter: "${adapterId}". Available: ${ADAPTERS.map(a => a.id).join(', ')}\n`);
    process.exit(1);
  }

  console.log(`  Installing for ${adapter.name}\n  Target: ${targetDir}\n`);

  const output =
    adapterId === 'claude-code' ? installClaudeCode(targetDir) :
    installCursor(targetDir);

  output.results.forEach(r => console.log('  ' + r));
  console.log(`\n  Done.\n  ${output.next}\n`);
}

// ---------------------------------------------------------------------------
// Entry point
// ---------------------------------------------------------------------------

const [,, command, ...rest] = process.argv;

if (!command || command === '--help' || command === '-h') {
  showHelp();
} else if (command === '--version' || command === '-v') {
  console.log(PKG.version);
} else if (command === 'init') {
  cmdInit(rest).catch(err => {
    console.error('\n  Error:', err.message, '\n');
    process.exit(1);
  });
} else {
  console.error(`\n  Unknown command: ${command}`);
  showHelp();
  process.exit(1);
}
