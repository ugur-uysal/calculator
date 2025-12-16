import { useReducer } from "react";
import { initalState, reducer } from "./reducers/ReducerCalculator";

const CalculatorUseReducer = () => {
  const [state, dispatch] = useReducer(reducer, initalState);

  const handleNumberOneChange = (e) => {
    dispatch({ type: "SET_NUMBERONE", payload: Number(e.target.value) });
  };

  const handleNumberTwoChange = (e) => {
    dispatch({ type: "SET_NUMBERTWO", payload: Number(e.target.value) });
  };

  const handleAddition = () => {
    dispatch({
      type: "SET_RESULT",
      payload: state.numberReducerOne + state.numberReducerTwo,
    });
  };

  return (
    <div className="calculator-container">
      <h1>useReducer</h1>
      <div className="form-container">
        <div className="form-group">
          <label className="form-label" htmlFor="numberReducerOne">
            Number1
          </label>
          <input
            className="form-input"
            type="number"
            id="numberReducerOne"
            value={state.numberReducerOne}
            onChange={handleNumberOneChange}
          />
        </div>
        <div className="form-group">
          <label className="form-label" htmlFor="numberReducerTwo">
            Number2
          </label>
          <input
            className="form-input"
            type="number"
            id="numberReducerTwo"
            value={state.numberReducerTwo}
            onChange={handleNumberTwoChange}
          />
        </div>
        <div className="form-group">
          <button className="form-button" onClick={handleAddition}>
            Add
          </button>
        </div>
        <div className="form-group">
          <label className="form-label" htmlFor="resultReducer">
            Result
          </label>
          <input
            className="form-input"
            type="number"
            id="resultReducer"
            value={state.resultReducer}
            readOnly
          />
        </div>
      </div>
    </div>
  );
};

export default CalculatorUseReducer;
