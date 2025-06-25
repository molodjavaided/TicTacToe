import { useState } from "react";
import "./App.css";
import Field from "./GameLayout/Field/Field";
import Information from "./GameLayout/Information/Information";

function App() {
  const [currentPlayer, setCurrentPlayer] = useState("X");
  const [isGameEnded, setIsGameEnded] = useState(false);
  const [isDraw, setIsDraw] = useState(false);
  const [field, setField] = useState(["", "", "", "", "", "", "", "", ""]);

  const outputInfo = () => {
    if (isDraw) {
      return "Ничья";
    } else if (!isDraw && isGameEnded) {
      return `Победа: ${currentPlayer}`;
    } else if (!isDraw && !isGameEnded) {
      return `Ходит: ${currentPlayer}`;
    }
  };

  // const checkWin = (field, currentPlayer) => {
  //   const WIN_PATTERNS = [
  //     [0, 1, 2],
  //     [3, 4, 5],
  //     [6, 7, 8],
  //     [0, 3, 6],
  //     [1, 4, 7],
  //     [2, 5, 8],
  //     [0, 4, 8],
  //     [2, 4, 6],
  //   ];

  const handleClick = (index) => {
    field[index] = currentPlayer;
    setCurrentPlayer(currentPlayer === "X" ? "O" : "X");
  };

  const startOver = () => {
    setField(["", "", "", "", "", "", "", "", ""]);
    setCurrentPlayer("X");
    setIsGameEnded(false);
    setIsDraw(false);
  };

  return (
    <>
      <h1>Игра крестики нолики</h1>
      <Information outputInfo={outputInfo} />
      <Field onClick={handleClick} field={field} />
      <button onClick={startOver}>Начать заново</button>
      {/* {checkWin()} */}
    </>
  );
}

export default App;
