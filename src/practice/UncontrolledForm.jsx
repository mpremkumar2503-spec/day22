import { useRef } from "react";

function UncontrolledForm() {

  const nameRef = useRef();
  const emailRef = useRef();

  const handleSubmit = (e) => {
    e.preventDefault();

    alert(
      "Name: " + nameRef.current.value +
      " Email: " + emailRef.current.value
    );
  };

  return (
    <form onSubmit={handleSubmit}>

      <input ref={nameRef} placeholder="Name" />
      <input ref={emailRef} placeholder="Email" />

      <button type="submit">Submit</button>

    </form>
  );
}

export default UncontrolledForm;