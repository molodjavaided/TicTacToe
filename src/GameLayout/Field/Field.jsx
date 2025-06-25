import style from "./Field.module.css";

export default function Field({ field, onClick }) {
  return (
    <>
      <div className={style.field}>
        {field.map((cell, index) => {
          return (
            <button
              className={style.cell}
              onClick={() => onClick(index)}
              key={index}
              disabled={cell}
            >
              {cell}
            </button>
          );
        })}
      </div>
    </>
  );
}
