import { connect } from "react-redux";
import {
  selectIsGameEnded,
  selectWin,
  selectIsDraw,
  selectCurrentPlayer,
} from "../../selectors";
import { Component } from "react";

// export default function Information() {
//   const win = useSelector(selectWin);
//   const isDraw = useSelector(selectIsDraw);
//   const currentPlayer = useSelector(selectCurrentPlayer);
//   const isGameEnded = useSelector(selectIsGameEnded);

//   const infoText = () => {
//     if (isDraw) return "Ничья";
//     if (isGameEnded && win) return `Победа: ${win}`;
//     return `Ходит: ${currentPlayer}`;
//   };

//   return <div>{infoText()}</div>;
// }

class Information extends Component {
  infoText = () => {
    const { isDraw, isGameEnded, win, currentPlayer } = this.props;
    if (isDraw) return "Ничья";
    if (isGameEnded && win) return `Победа: ${win}`;
    return `Ходит: ${currentPlayer}`;
  };
  render() {
    return <div className="text-x font-semibold my-4">{this.infoText()}</div>;
  }
}

const mapStateToProps = (state) => {
  return {
    win: selectWin(state),
    isDraw: selectIsDraw(state),
    isGameEnded: selectIsGameEnded(state),
    currentPlayer: selectCurrentPlayer(state),
  };
};

const mapDispatchToProps = null;

export default connect(mapStateToProps, mapDispatchToProps)(Information);
