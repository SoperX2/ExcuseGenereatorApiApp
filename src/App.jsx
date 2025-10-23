import React, { useState } from "react";
import "./App.css";
import Axios from "axios";

function App() {
  const [randomExcuse, setRandomExcuse] = useState("");
  const fetchData = (category) => {
    Axios.get(`https://excuser-three.vercel.app/v1/excuse/${category}`).then(
      (res) => {
        setRandomExcuse(res.data[0].excuse);
      }
    );
  };

  return (
    <div className="App">
      <h1> Generate An Excuse</h1>

      <button onClick={() => { fetchData("party"); }}> Party </button>
      <button onClick={() => { fetchData("family"); }}> Family </button>
      <button onClick={() => { fetchData("office"); }}> Office </button>      
      
      <p> {randomExcuse} </p>
    </div>
  );
}

export default App;
