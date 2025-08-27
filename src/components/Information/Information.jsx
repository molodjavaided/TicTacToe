import { useSelector } from "react-redux";

export default function Information() {
  const { isDraw, win, isGameEnded, currentPlayer } = useSelector(
    (state) => state
  );

  const infoText = () => {
    if (isDraw) return "Ничья";
    if (isGameEnded && win) return `Победа: ${win}`;
    return `Ходит: ${currentPlayer}`;
  };

  return <div>{infoText()}</div>;
}
