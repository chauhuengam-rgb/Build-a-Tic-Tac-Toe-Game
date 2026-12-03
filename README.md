# Tic-Tac-Toe Game (`Board`)

A Tic-Tac-Toe game board component built with [React](https://react.dev/) (`useState`) featuring turn switching (`X` and `O`), win and draw detection across all eight winning lines, and a board reset control.

## Features

- Two-player turn alternating between `"X"` and `"O"` on a 3x3 grid.
- Win detection via `calculateWinner(squares)` checking rows, columns, and diagonals defined in `LINES`.
- Draw detection (`isDraw`) when all nine squares are filled with no winner.
- Guard in `handleClick` preventing overwriting occupied squares or continuing moves after a win.
- Game reset button (`#reset`) restoring the board to nine empty squares and `"X"` starting first.

## Tech Stack

- **React** (`useState`)
- **JavaScript (ES6+)**

## How It Works

1. `squares` holds an array of 9 elements initialized to `null`, while `xIsNext` tracks whether `"X"` plays next.
2. On each turn, `handleClick(index)` clones `squares`, places `"X"` or `"O"` at `index` if the square is empty and no winner exists, updates state, and flips `xIsNext`.
3. `calculateWinner(squares)` iterates over `LINES` and returns `"X"` or `"O"` when three matching non-null marks align.
4. `status` displays `Winner: <player>` when someone wins, `Draw` when all cells are filled without a winner, or remains empty while play continues.
5. Clicking `#reset` (`handleReset`) clears the board and sets `xIsNext` back to `true`.

## Usage

```jsx
import { Board } from "./Board";

export default function App() {
  return <Board/>;
}