import { useState } from "react";
import style from "./App.module.css";
import Field from "./GameLayout/Field/Field";
import Information from "./GameLayout/Information/Information";

function App() {
  const [currentPlayer, setCurrentPlayer] = useState("X");
  const [isGameEnded, setIsGameEnded] = useState(false);
  const [isDraw, setIsDraw] = useState(false);
  const [field, setField] = useState(["", "", "", "", "", "", "", "", ""]);
  const [win, setWin] = useState(null);

  const outputInfo = () => {
    if (isDraw) {
      return "Ничья";
    } else if (!isDraw && isGameEnded) {
      return `Победа: ${win}`;
    } else if (!isDraw && !isGameEnded) {
      return `Ходит: ${currentPlayer}`;
    }
  };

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

    return WIN_PATTERNS.some((pattern) => {
      return pattern.every((index) => {
        return field[index] === currentPlayer;
      });
    });
  };

  const handleClick = (index) => {
    if (isGameEnded) return;

    const newField = field.slice();
    newField[index] = currentPlayer;
    setField(newField);

    if (checkWin(newField, currentPlayer)) {
      setIsGameEnded(true);
      setWin(currentPlayer);
    } else if (newField.every((cell) => cell !== "")) {
      setIsGameEnded(true);
      setIsDraw(true);
    }

    setCurrentPlayer((prevState) => (prevState === "X" ? "O" : "X"));
  };

  const startOver = () => {
    setField(["", "", "", "", "", "", "", "", ""]);
    setCurrentPlayer("X");
    setIsGameEnded(false);
    setIsDraw(false);
    setWin(null);
  };

  return (
    <>
      <h1>Игра крестики нолики</h1>
      <Information outputInfo={outputInfo} />
      <Field onClick={handleClick} field={field} />
      <button className={style.startover} onClick={startOver}>
        Начать заново
      </button>
    </>
  );
}

export default App;
