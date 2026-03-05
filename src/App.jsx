import ChangeText from "./practice/ChangeText";
import ChangeBackground from "./practice/ChangeBackground";
import AutoFocus from "./practice/AutoFocus";
import UncontrolledForm from "./practice/UncontrolledForm";
import CounterRef from "./practice/CounterRef";
import GetParagraphText from "./practice/GetParagraphText";
import ScrollSection from "./practice/ScrollSection";
import MultiScroll from "./practice/MultiScroll";
import SetInputValue from "./practice/SetInputValue";
import PrevValue from "./practice/PrevValue";

function App() {
  return (
    <div style={{ padding: "20px" }}>

      <h1>useRef Practice Tasks</h1>

      <hr />
      <ChangeText />

      <hr />
      <ChangeBackground />

      <hr />
      <AutoFocus />

      <hr />
      <UncontrolledForm />

      <hr />
      <CounterRef />

      <hr />
      <GetParagraphText />

      <hr />
      <ScrollSection />

      <hr />
      <MultiScroll />

      <hr />
      <SetInputValue />

      <hr />
      <PrevValue />

    </div>
  );
}

export default App;