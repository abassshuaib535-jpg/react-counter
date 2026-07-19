import { useState } from "react";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);
  const [step, setStep] = useState(1);

  return (
    <div className="App">
      <h1>Counter: {count}</h1>

      <div>
        <button onClick={() => setCount(count + step)}>+ Increase</button>
        <button onClick={() => setCount(count - step)}>− Decrease</button>
        <button onClick={() => setCount(0)}>Reset</button>
      </div>

      <div style={{ marginTop: "1rem" }}>
        <label>
          Step size:{" "}
          <input
            type="number"
            value={step}
            onChange={(e) => setStep(Number(e.target.value))}
          />
        </label>
      </div>
    </div>
  );
}

export default App;