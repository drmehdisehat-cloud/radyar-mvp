'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { spawnSync } = require('node:child_process');

const documentPath = path.join(__dirname, '..', 'docs', 'IRANHOST-RESTORE-SANDBOX-REQUEST-FA.md');
const documentText = fs.readFileSync(documentPath, 'utf8');
const sectionHeading = '## کپی کنترل‌شده پیش‌نمایش به محیط staging مستقل';

test('isolated staging copy command uses one shell continuation per wrapped line', () => {
  const headingAt = documentText.indexOf(sectionHeading);
  assert.notEqual(headingAt, -1, 'operator handoff section must exist');
  const nextHeadingAt = documentText.indexOf('\n## ', headingAt + sectionHeading.length);
  const section = documentText.slice(headingAt, nextHeadingAt === -1 ? undefined : nextHeadingAt);
  const match = section.match(/```sh\s*\n([\s\S]*?)\n```/);
  assert.ok(match, 'the isolated staging copy command must be in a shell code block');

  const lines = match[1].split('\n');
  assert.equal(lines.length, 5, 'command must contain the executable and four explicit arguments');
  for (const [index, line] of lines.slice(0, 4).entries()) {
    const trailing = line.match(/\\\\+$/)?.[0] || '';
    assert.equal(trailing.length, 1, `line ${index + 1} must end in exactly one shell continuation backslash`);
  }
  const argumentsWithoutContinuations = lines.map((line, index) => index < 4 ? line.slice(0, -1).trimEnd() : line);
  assert.equal(argumentsWithoutContinuations[0].trim(), 'node scripts/stage-preview-isolated.cjs');
  assert.ok(argumentsWithoutContinuations[1].endsWith('/TRUSTED-CHECKOUT/dadyar-preview/index.html'));
  assert.ok(argumentsWithoutContinuations[2].endsWith('ISOLATED-STAGING-ROOT'));
  assert.ok(argumentsWithoutContinuations[3].endsWith('PRODUCTION-DOCUMENT-ROOT'));
  assert.equal(argumentsWithoutContinuations[4], '  EXPECTED_REVIEWED_GIT_BLOB_SHA1', 'final argument must not continue onto another command');

  const syntax = spawnSync('bash', ['-n'], { input: lines.join('\n') + '\n', encoding: 'utf8' });
  assert.equal(syntax.status, 0, syntax.stderr || 'shell syntax check failed');
  assert.match(documentText, /deployment_authorized: false/);
  assert.match(documentText, /restore_proven: false/);
});
