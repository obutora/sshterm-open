// The guides' copy button: puts the page's Markdown digest on the clipboard.
// Without this script the digest is still in the page, and as a file.

const STRINGS = {
  en: { copied: 'Copied. Paste it into your AI.', failed: 'Could not copy. The text below is selected: copy it from there.' },
  ja: { copied: 'コピーしました。AI に貼り付けてください。', failed: 'コピーできませんでした。下の文を選んであるので、そこからコピーしてください。' },
};

export function run({ document, navigator, getSelection }) {
  const t = STRINGS[document.documentElement.lang];
  const button = document.getElementById('digest-copy');
  const text = document.getElementById('digest-text');
  const status = document.getElementById('digest-status');
  button.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(text.textContent);
      status.textContent = t.copied;
    } catch {
      document.getElementById('digest').open = true;
      getSelection().selectAllChildren(text);
      status.textContent = t.failed;
    }
  });
  button.hidden = false;
}

if (typeof document !== 'undefined') run({ document, navigator, getSelection: () => window.getSelection() });
