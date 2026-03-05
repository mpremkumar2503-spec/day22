import { useRef, useEffect } from "react";

function AutoFocus() {

  const inputRef = useRef();

  useEffect(() => {
    inputRef.current.focus();
  }, []);

  return <input ref={inputRef} placeholder="Type here..." />;
}

export default AutoFocus;