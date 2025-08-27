export const initialState = {
    currentPlayer: "X",
    isGameEnded: false,
    isDraw: false,
    field: ["", "", "", "", "", "", "", "", ""],
    win: null,
    winCombo: null,
}

import { MOTION_CLICK, RESTART_GAME } from './actions';

const checkWin = (field, currentPlayer) => {
    const WIN_PATTERNS = [
      [0, 1, 2],
      [3, 4, 5],
      [6, 7, 8],
      [0, 3, 6],
      [1, 4, 7],
      [2, 5, 8],
      [0, 4, 8],
      [2, 4, 6],
    ];

    for (const pattern of WIN_PATTERNS) {
      if (pattern.every((index) => field[index] === currentPlayer)) {
        return pattern;
      }
    }
    return null;
  };

export const appReducer = (state = initialState, action) => {
    switch (action.type) {
        case MOTION_CLICK:
        if (state.isGameEnded || state.field[action.index]) return state;

        const newField = [...state.field];
        newField[action.index] = state.currentPlayer;

        const winCombo = checkWin(newField, state.currentPlayer);

        if (winCombo) {
            return {
                ...state,
                field: newField,
                isGameEnded: true,
                win: state.currentPlayer,
                winCombo,
            };
        } else if (newField.every((cell) => cell !== "")) {
            return {
                ...state,
                field: newField,
                isGameEnded: true,
                isDraw: true,
            };
        } else {
            return {
                ...state,
                field: newField,
                currentPlayer: state.currentPlayer === "X" ? "O" : "X",
            };
        }

        case RESTART_GAME:
            return initialState;

        default:
            return state
    }
};