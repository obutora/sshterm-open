const demo = document.querySelector('.sandbox');
const find = selector => demo.querySelector(selector);
const column = ['ja', 'en', 'ko', 'zh-Hant'].indexOf(document.documentElement.lang);
const text = (...byLanguage) => byLanguage[column];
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
  status.textContent = text('承認待ち', 'Needs approval', '승인 필요', '需要核准');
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
    status.textContent = text('拒否', 'Denied', '거부', '已拒絕');
    find('.reply').textContent = text('あなた › 拒否', 'You › Denied', '나 › 거부', '你 › 拒絕');
    result.textContent = text(
      '変更せずに終了しました。待ち時間は 3 秒のままです。',
      'No changes applied. Timeout remains 3 seconds.',
      '변경하지 않고 끝냈습니다. 대기 시간은 3초 그대로입니다.',
      '未做任何變更。等待時間維持 3 秒。',
    );
    focusControl(again);
    return;
  }

  demo.dataset.state = 'running';
  status.textContent = text('実行中', 'Running', '실행 중', '執行中');
  find('.reply').textContent = text(
    `あなた › ${limit / 1000} 秒で許可`,
    `You › Approved ${limit / 1000} s`,
    `나 › ${limit / 1000}초로 승인`,
    `你 › 以 ${limit / 1000} 秒核准`,
  );
  result.textContent = text(
    'api.ts を更新。応答をテスト中…',
    'Updated api.ts. Testing response…',
    'api.ts를 수정했습니다. 응답을 테스트하는 중…',
    '已更新 api.ts。正在測試回應…',
  );
  focusControl(again);
  // Simulate the same response time for each run, without making a request.
  timer = setTimeout(() => {
    const passed = limit >= responseMs;
    demo.dataset.state = passed ? 'passed' : 'failed';
    status.textContent = passed ? text('完了', 'Done', '완료', '完成') : text('失敗', 'Failed', '실패', '失敗');
    result.textContent = passed
      ? text(
        '成功 › 4 秒で応答が届きました。',
        'PASS › Response received in 4 seconds.',
        '성공 › 4초 만에 응답이 왔습니다.',
        '成功 › 4 秒後收到回應。',
      )
      : text(
        '失敗 › タイムアウト。4 秒以上で試してください。',
        'FAIL › Timed out. Try at least 4 seconds.',
        '실패 › 타임아웃. 4초 이상으로 해 보세요.',
        '失敗 › 逾時。請設定 4 秒以上再試。',
      );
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
