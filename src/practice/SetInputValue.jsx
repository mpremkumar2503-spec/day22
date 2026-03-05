import { useRef } from "react";

function SetInputValue() {

  const inputRef = useRef();

  const setValue = () => {
    inputRef.current.value = "React Developer";
  };

  return (
    <div>

      <input ref={inputRef} />

      <button onClick={setValue}>
        Set Value
      </button>

    </div>
  );
}

export default SetInputValue;