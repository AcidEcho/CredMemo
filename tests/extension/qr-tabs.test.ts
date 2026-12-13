import test from 'node:test';
import assert from 'node:assert/strict';
import { scanTab, scanTabs } from '../../extension/src/qr-tabs.ts';

test('scan tabs keep only ordinary http and https pages', () => {
  const tabs = [
    { id: 1, url: 'https://login.example.test/setup', title: 'Setup', active: true },
    { id: 2, url: 'chrome-extension://abc/popup.html', title: 'Popup', active: false },
    { id: 3, url: 'https://user:pass@secret.example.test/', title: 'Bad creds', active: false },
    { id: 4, url: 'http://second.example.test/', title: 'Second', active: false },
    { id: -1, url: 'https://closed.example.test/', title: 'Unavailable', active: false },
  ] as chrome.tabs.Tab[];
  assert.deepEqual(scanTabs(tabs), [
    { id: 1, title: 'Setup', active: true },
    { id: 4, title: 'Second', active: false },
  ]);
  assert.equal(scanTab({ id: 9, url: 'file:///tmp/qr.png', title: 'Local', active: false } as chrome.tabs.Tab), null);
});
