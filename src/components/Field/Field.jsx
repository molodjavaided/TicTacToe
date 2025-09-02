// import { useSelector, useDispatch } from "react-redux";
// import style from "./Field.module.css";
import { motionClick } from "../../actions";
import {
  selectIsGameEnded,
  selectWinCombo,
  selectField,
} from "../../selectors";
import { Component } from "react";
import { connect } from "react-redux";
// export default function Field() {
//   const field = useSelector(selectField);
//   const isGameEnded = useSelector(selectIsGameEnded);
//   const winCombo = useSelector(selectWinCombo);
//   const dispatch = useDispatch();

//   const handleClick = (index) => {
//     if (!field[index] && !isGameEnded) dispatch(motionClick(index));
//   };

//   return (
//     <div className={style.field}>
//       {field.map((cell, index) => {
//         const isWinCell = winCombo && winCombo.includes(index);
//         const cellStyles = `${style.cell} ${isWinCell ? style.winCell : ""}`;
//         return (
//           <button
//             className={cellStyles}
//             onClick={() => !cell && handleClick(index)}
//             key={index}
//           >
//             {cell}
//           </button>
//         );
//       })}
//     </div>
//   );
// }

class Field extends Component {
  handleClick = (index) => {
    if (!this.props.field[index] && !this.props.isGameEnded) {
      this.props.motionClick(index);
    }
  };

  render() {
    const { field, isGameEnded, winCombo } = this.props;
    return (
      <div className="mx-auto my-5 w-40 h-40 grid grid-cols-3 grid-rows-3 gap-1 justify-center">
        {field.map((cell, index) => {
          const isWinCell = winCombo && winCombo.includes(index);
          const isClickable = !field[index] && !isGameEnded;

          const cellStyles = `w-[50px] h-[50px] flex items-center justify-center ${
            isWinCell
              ? "bg-[#fe5252]"
              : "bg-[#575555ef] hover:bg-[#8fc7ff] cursor-pointer"
          }
          ${isClickable ? "cursor-pointer" : "cursor-default"}`;
          return (
            <button
              className={cellStyles}
              onClick={() => !cell && this.handleClick(index)}
              key={index}
            >
              {cell}
            </button>
          );
        })}
      </div>
    );
  }
}

const mapStateToProps = (state) => {
  return {
    field: selectField(state),
    isGameEnded: selectIsGameEnded(state),
    winCombo: selectWinCombo(state),
  };
};

const mapDispatchToProps = (dispatch) => {
  return {
    motionClick: (index) => dispatch(motionClick(index)),
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(Field);
