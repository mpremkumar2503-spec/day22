import { useState, useRef, useEffect } from "react";

function PrevValue() {

  const [count, setCount] = useState(0);
  const prevRef = useRef();

  useEffect(() => {
    prevRef.current = count;
  }, [count]);

  return (
    <div>

      <h2>Current: {count}</h2>

      <h3>Previous: {prevRef.current}</h3>

      <button onClick={() => setCount(count + 1)}>
        Increase
      </button>

    </div>
  );
}

export default PrevValue;