import { useRef } from "react";

function CounterRef() {

  const countRef = useRef(0);
  const displayRef = useRef();

  const increase = () => {
    countRef.current += 1;

    displayRef.current.innerText = countRef.current;
  };

  return (
    <div>

      <h2 ref={displayRef}>0</h2>

      <button onClick={increase}>
        Increase
      </button>

    </div>
  );
}

export default CounterRef;