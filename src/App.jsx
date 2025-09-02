import { Component } from "react";
import { restartGame } from "./actions";
import "./App.css";
import Field from "./components/Field/Field";
import Information from "./components/Information/Information";
import { connect } from "react-redux";

// function App() {
//   const dispatch = useDispatch();
//   const startOver = () => dispatch(restartGame());

//   return (
//     <>
//       <h1>Игра крестики нолики</h1>
//       <Information />
//       <Field />
//       <button className={style.startover} onClick={startOver}>
//         Начать заново
//       </button>
//     </>
//   );
// }

// export default App;

class App extends Component {
  startOver = () => {
    this.props.restartGame();
  };

  render() {
    return (
      <div>
        <h1 className="text-[3.2em] leading-1.1">Игра крестики нолики</h1>
        <Information />
        <Field />
        <button
          className=" px-[30px] py-[10px] bg-blue-500 text-white font-semibold rounded-lg hover:bg-[#8fc7ff] cursor-pointer"
          onClick={this.startOver}
        >
          Начать заново
        </button>
      </div>
    );
  }
}

const mapStateToProps = null;

const mapDispatchToProps = (dispatch) => {
  return {
    restartGame: () => dispatch(restartGame()),
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(App);
