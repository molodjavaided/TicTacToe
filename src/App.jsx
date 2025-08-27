import { restartGame } from "./actions";
import style from "./App.module.css";
import Field from "./components/Field/Field";
import Information from "./components/Information/Information";
import { useDispatch } from "react-redux";

function App() {
  const dispatch = useDispatch();
  const startOver = () => dispatch(restartGame());

  return (
    <>
      <h1>Игра крестики нолики</h1>
      <Information />
      <Field />
      <button className={style.startover} onClick={startOver}>
        Начать заново
      </button>
    </>
  );
}

export default App;
