import React from "react";
import Counter from "./Counter";
import './App.css';

function Demo() {
  return (
    <section className="main-section">
      <h1 className="main-title">React Tutorial For The Begineer</h1>
      <p className="main-text">this is demo text</p>
    </section>
  );
}



function App() {
  return (
    <div className="App-demo">
      <h1>React Counter Task</h1>
      <Counter />
    </div>
  );
}
export default App;
export{Demo};