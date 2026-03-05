import { useRef } from "react";

function ChangeText() {

  const titleRef = useRef();

  const changeText = () => {
    titleRef.current.innerText = "Text Changed!";
  };

  return (
    <div>

      <h1 ref={titleRef}>Hello React</h1>

      <button onClick={changeText}>
        Change Text
      </button>

    </div>
  );
}

export default ChangeText;