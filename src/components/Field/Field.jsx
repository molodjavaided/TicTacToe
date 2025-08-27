import { useSelector, useDispatch } from "react-redux";
import style from "./Field.module.css";
import { motionClick } from "../../actions";

export default function Field() {
  const { field, winCombo, isGameEnded } = useSelector((state) => state);
  const dispatch = useDispatch();

  const handleClick = (index) => {
    if (!field[index] && !isGameEnded) dispatch(motionClick(index));
  };

  return (
    <div className={style.field}>
      {field.map((cell, index) => {
        const isWinCell = winCombo && winCombo.includes(index);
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
  );
}
