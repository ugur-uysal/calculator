import { useState } from "react";
import "./Calculator.css";

const Calculator = () => {
  const [number1, setNumber1] = useState(0);
  const [number2, setNumber2] = useState(0);
  const [result, setResult] = useState(0);

  const handleAddClick = () => {
    setResult(Number(number1) + Number(number2));
  };

  return (
    <div className="calculator-container">
      <h1>useState</h1>
      <div className="form-container">
        <div className="form-group">
          <label className="form-label" htmlFor="number1">
            Number1
          </label>
          <input
            className="form-input"
            type="number"
            id="number1"
            onChange={(e) => setNumber1(e.target.value)}
            value={number1}
          />
        </div>
        <div className="form-group">
          <label className="form-label" htmlFor="number2">
            Number2
          </label>
          <input
            className="form-input"
            type="number"
            id="number2"
            onChange={(e) => setNumber2(e.target.value)}
            value={number2}
          />
        </div>
        <div className="form-group">
          <button className="form-button" onClick={handleAddClick}>
            Add
          </button>
        </div>
        <div className="form-group">
          <label className="form-label" htmlFor="result">
            Result
          </label>
          <input
            className="form-input"
            type="number"
            id="result"
            value={result}
            readOnly
          />
        </div>
      </div>
    </div>
  );
};

export default Calculator;
