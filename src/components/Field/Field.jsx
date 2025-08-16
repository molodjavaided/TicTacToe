import { useState, useEffect } from "react";
import style from "./Field.module.css";
import { store } from "../../store";
import { motionClick } from "../../actions";

export default function Field() {
  const [state, setState] = useState(store.getState());

  useEffect(() => {
    const unsubscribe = store.subscribe(() => setState(store.getState()));
    return () => unsubscribe();
  }, []);

  const handleClick = (index) => {
    store.dispatch(motionClick(index));
  };

  return (
    <>
      <div className={style.field}>
        {state.field.map((cell, index) => {
          const isWinCell = state.winCombo && state.winCombo.includes(index);
          const cellStyles = `${style.cell} ${isWinCell ? style.winCell : ""}`;
          return (
            <button
              className={cellStyles}
              onClick={() => !cell && handleClick(index)}
              key={index}
            >
              {cell}
            </button>
          );
        })}
      </div>
    </>
  );
}
