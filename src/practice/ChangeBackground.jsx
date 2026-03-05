import { useRef } from "react";

function ChangeBackground() {

  const boxRef = useRef();

  const changeColor = () => {
    boxRef.current.style.backgroundColor = "lightblue";
  };

  return (
    <div>

      <div
        ref={boxRef}
        style={{ width: "200px", height: "200px", background: "gray" }}
      ></div>

      <button onClick={changeColor}>
        Change Color
      </button>

    </div>
  );
}

export default ChangeBackground;