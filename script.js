(function () {
  var LINES = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
  var state = {
    board: Array(9).fill(''),
    turn: 'X',
    over: false,
    win: null,
    mode: 'cpu',
    level: 'hard',
    human: 'X',
    scores: { X: 0, O: 0, D: 0 },
    thinking: false
  };
  var timer = null;

  var $ = function (id) { return document.getElementById(id); };
  var boardEl = $('board'), statusEl = $('status'), winSvg = $('winline');
  var cells = [];

  var MARK_X = '<svg class="mx" viewBox="0 0 100 100" aria-hidden="true"><path pathLength="1" d="M14 14 L86 86"/><path pathLength="1" d="M86 14 L14 86"/></svg>';
  var MARK_O = '<svg class="mo" viewBox="0 0 100 100" aria-hidden="true"><circle pathLength="1" cx="50" cy="50" r="38"/></svg>';

  for (var i = 0; i < 9; i++) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'cell';
    b.dataset.i = i;
    b.addEventListener('click', onCell);
    boardEl.appendChild(b);
    cells.push(b);
  }

  function winnerOf(bd) {
    for (var k = 0; k < LINES.length; k++) {
      var l = LINES[k];
      if (bd[l[0]] && bd[l[0]] === bd[l[1]] && bd[l[0]] === bd[l[2]]) return { mark: bd[l[0]], line: l };
    }
    return null;
  }
  function full(bd) { return bd.every(function (c) { return c; }); }
  function other(m) { return m === 'X' ? 'O' : 'X'; }
  function isCpuTurn() { return state.mode === 'cpu' && state.turn !== state.human; }

  function minimax(bd, player, cpu, depth) {
    var w = winnerOf(bd);
    if (w) return w.mark === cpu ? 10 - depth : depth - 10;
    if (full(bd)) return 0;
    var best = player === cpu ? -Infinity : Infinity;
    for (var i = 0; i < 9; i++) {
      if (bd[i]) continue;
      bd[i] = player;
      var s = minimax(bd, other(player), cpu, depth + 1);
      bd[i] = '';
      best = player === cpu ? Math.max(best, s) : Math.min(best, s);
    }
    return best;
}