import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
import {mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import path from 'node:path';
import {test} from 'node:test';
import {fileURLToPath} from 'node:url';

const script = fileURLToPath(new URL('./sync-notes.mjs', import.meta.url));

function syncFixture(t, relativeFile) {
  const root = mkdtempSync(path.join(tmpdir(), 'notes-schema-'));
  t.after(() => rmSync(root, {recursive: true, force: true}));
  const file = path.join(root, relativeFile);
  mkdirSync(path.dirname(file), {recursive: true});
  writeFileSync(file, '# A readable title\n\nNotes.\n');
  const result = spawnSync(process.execPath, [script], {cwd: root, encoding: 'utf8'});
  return {root, result};
}

test('uses the heading for the title and the date for the stable URL', (t) => {
  const {root, result} = syncFixture(t, '2024/Feb/29.md');
  assert.equal(result.status, 0, result.stderr);
  const note = readFileSync(path.join(root, 'docs/notes/2024/2-29.md'), 'utf8');
  assert.match(note, /title: "A readable title"/);
  assert.match(note, /slug: \/2024\/2\/29/);
});

test('rejects impossible dates', (t) => {
  for (const name of ['2025/Feb/29.md', '2026/Apr/31.md', '2026/May/32.md']) {
    const {result} = syncFixture(t, name);
    assert.notEqual(result.status, 0);
    assert.match(result.stderr, /Invalid calendar date/);
  }
});

test('rejects noncanonical dated paths', (t) => {
  for (const name of ['2026/May/06.md', '2026/5/6.md', '2026/May/meeting.md', '2026/May/6.MD']) {
    const {result} = syncFixture(t, name);
    assert.notEqual(result.status, 0);
    assert.match(result.stderr, /Use YYYY\/Mon\/D\.md/);
  }
});
