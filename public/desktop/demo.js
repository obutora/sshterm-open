const demo = document.querySelector('.sandbox');
const find = selector => demo.querySelector(selector);
const text = (ja, en) => document.documentElement.lang === 'ja' ? ja : en;
const timeout = find('select');
const status = find('.current span');
const decision = find('.decision');
const outcome = find('.outcome');
const result = find('.result');
const again = find('.again');
const responseMs = 4000;
let timer;

function showProposal() {
  find('.patch span').textContent = timeout.value;
}

function reset() {
  clearTimeout(timer);
  demo.dataset.state = 'waiting';
  status.textContent = text('承認待ち', 'Needs approval');
  outcome.hidden = true;
  result.textContent = '';
  decision.hidden = false;
  showProposal();
}

function focusControl(control) {
  control.focus({ preventScroll: true });
  control.scrollIntoView({ block: 'nearest', behavior: 'instant' });
}

function respond(approved) {
  const limit = Number(timeout.value);
  decision.hidden = true;
  outcome.hidden = false;
  if (!approved) {
    demo.dataset.state = 'denied';
    status.textContent = text('拒否', 'Denied');
    find('.reply').textContent = text('あなた › 拒否', 'You › Denied');
    result.textContent = text('変更せずに終了しました。待ち時間は 3 秒のままです。', 'No changes applied. Timeout remains 3 seconds.');
    focusControl(again);
    return;
  }

  demo.dataset.state = 'running';
  status.textContent = text('実行中', 'Running');
  find('.reply').textContent = text(`あなた › ${limit / 1000} 秒で許可`, `You › Approved ${limit / 1000} s`);
  result.textContent = text('api.ts を更新。応答をテスト中…', 'Updated api.ts. Testing response…');
  focusControl(again);
  // Simulate the same response time for each run, without making a request.
  timer = setTimeout(() => {
    const passed = limit >= responseMs;
    demo.dataset.state = passed ? 'passed' : 'failed';
    status.textContent = passed ? text('完了', 'Done') : text('失敗', 'Failed');
    result.textContent = passed
      ? text('成功 › 4 秒で応答が届きました。', 'PASS › Response received in 4 seconds.')
      : text('失敗 › タイムアウト。4 秒以上で試してください。', 'FAIL › Timed out. Try at least 4 seconds.');
  }, Math.min(limit, responseMs));
}

timeout.addEventListener('change', showProposal);
find('.approve').addEventListener('click', () => respond(true));
find('.deny').addEventListener('click', () => respond(false));
again.addEventListener('click', () => {
  reset();
  focusControl(timeout);
});
reset();
demo.hidden = false;
