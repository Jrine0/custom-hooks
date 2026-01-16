// --------1--------
// import useCounter from "./hooks/useCounter";

// function App() {
//   const { count, increment, decrement, reset } = useCounter(10);

//   return (
//     <div style={{ padding: "40px" }}>
//       <h1>Custom Hook Demo</h1>
//       <h2>Count: {count}</h2>

//       <button onClick={increment}>+</button>
//       <button onClick={decrement}>-</button>
//       <button onClick={reset}>Reset</button>
//     </div>
//   );
// }

// export default App;

// --------2--------
// import useCounter from "./hooks/useCounter";

// function App() {
//   const counterA = useCounter(0);
//   const counterB = useCounter(100);

//   return (
//     <div style={{ padding: "40px" }}>
//       <h1>Custom Hook Demo</h1>

//       <h2>Counter A: {counterA.count}</h2>
//       <button onClick={counterA.decrement}>-</button>
//       <button onClick={counterA.increment}>+</button>

//       <h2>Counter B: {counterB.count}</h2>
//       <button onClick={counterB.decrement}>-</button>
//       <button onClick={counterB.increment}>+</button>
//     </div>
//   );
// }

// export default App;

// --------3--------
// import useToggle from "./hooks/useToggle";

// function App() {
//   const [isOn, toggle] = useToggle(false);

//   return (
//     <div style={{ padding: "40px" }}>
//       <h1>useToggle Demo</h1>
//       <h2>Status: {isOn ? "ON" : "OFF"}</h2>
//       <button onClick={toggle}>Toggle</button>
//     </div>
//   );
// }

// export default App;
