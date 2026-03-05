import { useRef } from "react";

function GetParagraphText() {

  const pRef = useRef();

  const showText = () => {
    alert(pRef.current.innerText);
  };

  return (
    <div>

      <p ref={pRef}>This is React paragraph</p>

      <button onClick={showText}>
        Show Text
      </button>

    </div>
  );
}

export default GetParagraphText;