import { useRef } from "react";

function ScrollSection() {

  const sectionRef = useRef();

  const scroll = () => {
    sectionRef.current.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div>

      <button onClick={scroll}>
        Go to Section
      </button>

      <div style={{ height: "500px" }}></div>

      <div ref={sectionRef}>
        <h2>Target Section</h2>
      </div>

    </div>
  );
}

export default ScrollSection;