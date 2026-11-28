const ROWS = 6;
const COLS = 7;
let board = [];
let currentPlayer = 'red';
const boardDiv = document.getElementById('board');
const status = document.getElementById('status');

// Create board
for (let r = 0; r < ROWS; r++) {
  board[r] = [];
  for (let c = 0; c < COLS; c++) {
    const cell = document.createElement('div');
    cell.classList.add('cell');
    cell.dataset.row = r;
    cell.dataset.col = c;
    boardDiv.appendChild(cell);
    board[r][c] = null;
  }
}

// Handle clicks
boardDiv.addEventListener('click', e => {
  if (!e.target.classList.contains('cell')) return;
  const col = parseInt(e.target.dataset.col);

  for (let r = ROWS - 1; r >= 0; r--) {
    if (!board[r][col]) {
      board[r][col] = currentPlayer;
      const cell = document.querySelector(`.cell[data-row="${r}"][data-col="${col}"]`);
      cell.classList.add(currentPlayer);

      if (checkWinner(r, col)) {
        status.textContent = `Player ${currentPlayer === 'red' ? '🔴' : '🟡'} wins!`;
        boardDiv.style.pointerEvents = 'none';
      } else {
        currentPlayer = currentPlayer === 'red' ? 'yellow' : 'red';
        status.textContent = `Player ${currentPlayer === 'red' ? '🔴' : '🟡'}'s turn`;
      }
      break;
    }
  }
});

// Winner check
function checkWinner(row, col) {
  const directions = [
    [0, 1], [1, 0], [1, 1], [1, -1]
  ];

  for (let [dr, dc] of directions) {
    let count = 1;

    // Check both directions
    for (let dir of [-1, 1]) {
      let r = row + dir * dr;
      let c = col + dir * dc;
      while (r >= 0 && r < ROWS && c >= 0 && c < COLS && board[r][c] === currentPlayer) {
        count++;
        r += dir * dr;
        c += dir * dc;
      }
    }

    if (count >= 4) return true;
  }
  return false;
}
