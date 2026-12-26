'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');
const os = require('node:os');
const fs = require('node:fs');
const crypto = require('node:crypto');
const { spawnSync } = require('node:child_process');

const cli = path.join(__dirname, '..', 'scripts', 'stage-preview-isolated.cjs');
const source = path.join(__dirname, '..', 'dadyar-preview', 'index.html');

function run(args) {
  return spawnSync(process.execPath, [cli, ...args], {
    encoding: 'utf8',
    timeout: 5000,
    env: { PATH: process.env.PATH }
  });
}

test('missing CLI arguments print a real newline and return usage status', () => {
  const result = run([]);
  assert.equal(result.status, 2, result.stderr);
  assert.match(result.stderr, /^Usage: node scripts\/stage-preview-isolated\.cjs /);
  assert.ok(result.stderr.endsWith('\n'), 'usage output must end with an LF');
  assert.ok(!result.stderr.endsWith('\\n'), 'usage output must not end with a literal backslash-n');
});

test('refused staging prints a real newline and does not touch staging paths', () => {
  const stagingRoot = path.join(os.tmpdir(), 'dadyar-cli-output-staging-must-not-be-created');
  const productionRoot = path.join(os.tmpdir(), 'dadyar-cli-output-production-must-not-be-created');
  const result = run([source, stagingRoot, productionRoot, 'not-a-git-blob']);
  assert.equal(result.status, 1, result.stdout + result.stderr);
  assert.match(result.stderr, /^STAGING_REFUSED: a non-zero reviewed source Git blob SHA-1 is required/);
  assert.ok(result.stderr.endsWith('\n'), 'refusal output must end with an LF');
  assert.ok(!result.stderr.endsWith('\\n'), 'refusal output must not end with a literal backslash-n');
  assert.ok(!result.stdout, 'refused invocation must not emit a success payload');
});


test('successful isolated staging emits parseable JSON followed by a real newline', t => {
  const stagingRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'dadyar-cli-success-staging-'));
  const productionRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'dadyar-cli-success-production-'));
  fs.chmodSync(stagingRoot, 0o700);
  fs.chmodSync(productionRoot, 0o755);
  t.after(() => {
    fs.rmSync(stagingRoot, { recursive: true, force: true });
    fs.rmSync(productionRoot, { recursive: true, force: true });
  });

  const bytes = fs.readFileSync(source);
  const blob = crypto.createHash('sha1')
    .update('blob ' + bytes.length + String.fromCharCode(0))
    .update(bytes)
    .digest('hex');
  const result = run([source, stagingRoot, productionRoot, blob]);

  assert.equal(result.status, 0, result.stderr);
  assert.ok(result.stdout.endsWith('\n'), 'success output must end with an LF');
  assert.ok(!result.stdout.endsWith('\\n'), 'success output must not end with a literal backslash-n');
  const payload = JSON.parse(result.stdout);
  assert.equal(payload.status, 'ISOLATED_STAGING_COPY_VERIFIED_NOT_DEPLOYED');
  assert.equal(payload.deployment_authorized, false);
  assert.equal(payload.restore_proven, false);
  assert.equal(payload.production_document_root_untouched, true);
  assert.equal(payload.files.length, 1);
  assert.equal(payload.files[0], 'index.html');
  assert.deepEqual(
    fs.readdirSync(path.join(stagingRoot, 'dadyar-preview')),
    ['index.html']
  );
});
