import assert from 'node:assert/strict';
import test from 'node:test';

import { atLeast, desktopVersion, playVersion, waitsFor } from '../.github/merge-after-release.mjs';

test('a PR waits for every version its body names', () => {
  assert.equal(waitsFor('Just text about Merge-After: mobile 1.2.3'), null);
  assert.equal(waitsFor(null), null);
  assert.deepEqual(waitsFor('Text\r\nMerge-After: mobile 2.101.1\r\nMerge-After: desktop 1.21.2\r\n'), [
    { app: 'mobile', version: '2.101.1' },
    { app: 'desktop', version: '1.21.2' },
  ]);
});

test('a line that can\'t be read is an error, not a PR that waits for nothing', () => {
  for (const line of ['Merge-After: mobile', 'Merge-After: mobile 2.101', 'Merge-After: phone 2.101.1', 'Merge-After: mobile 2.101.1 or so']) {
    assert.throws(() => waitsFor(line), /Can't read/);
  }
});

test('versions compare by number', () => {
  assert.equal(atLeast('2.101.1', '2.101.1'), true);
  assert.equal(atLeast('2.99.3', '2.101.1'), false);
  assert.equal(atLeast('2.102.0', '2.101.1'), true);
  assert.equal(atLeast('3.0.0', '2.101.1'), true);
  assert.equal(atLeast('2.101.0', '2.101.1'), false);
});

test('the version on the Google Play page', () => {
  assert.equal(playVersion('x,[[["2.101.1"]],[[[36]]]'), '2.101.1');
  assert.equal(playVersion('Varies with device'), undefined);
});

test('a desktop release counts once Mac, Windows and Linux are all there', () => {
  const release = (...names) => ({ tag_name: 'ssh-term-desktop-v1.22.0', assets: names.map((name) => ({ name })) });
  assert.equal(desktopVersion(release('SSHTermDesktop.dmg')), null);
  assert.equal(
    desktopVersion(release('SSHTermDesktop.dmg', 'SSHTermDesktop-Setup.exe', 'SSHTermDesktop-linux-x86_64.tar.gz', 'other')),
    '1.22.0',
  );
});
