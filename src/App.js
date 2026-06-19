// import "./styles.css";
import React from "react";
import { useState, useRef } from "react";

function HoverTimer() {
  const [time, setTime] = useState(0);
  const timerRef = useRef(null);

  const startTimer = () => {
    if (!timerRef.current) {
      timerRef.current = setInterval(() => {
        setTime((prev) => prev + 1);
      }, 1000);
    }
  };

  const pauseTimer = () => {
    clearInterval(timerRef.current);
    timerRef.current = null;
  };

  return (
    <div>
      <div
        onMouseEnter={startTimer}
        onMouseLeave={pauseTimer}
        style={{
          width: "100px",
          height: "100px",
        }}
      >
        {" "}
        Hover Area{" "}
      </div>

      <p> Time: {time}s</p>
    </div>
  );
}

export default HoverTimer;

// export default function App() {
//   return (
//     <div className="App">
//       <h1>Hello CodeSandbox</h1>
//       <h2>Start editing to see some magic happen!</h2>
//     </div>
//   );
// }
