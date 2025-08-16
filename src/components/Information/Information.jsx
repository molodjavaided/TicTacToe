import { useEffect, useState } from "react";
import { store } from "../../store";

export default function Information() {
  const [state, setState] = useState(store.getState());

  useEffect(() => {
    const unsubscribe = store.subscribe(() => setState(store.getState()));
    return () => unsubscribe();
  }, []);

  const infoText = () => {
    if (state.isDraw) return "Ничья";
    if (state.isGameEnded && state.win) return `Победа: ${state.win}`;
    return `Ходит: ${state.currentPlayer}`;
  };

  return <div>{infoText()}</div>;
}
