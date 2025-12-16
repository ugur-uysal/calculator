const initalState = {
  numberReducerOne: 0,
  numberReducerTwo: 0,
  resultReducer: 0,
};

const reducer = (prevState, action) => {
  switch (action.type) {
    case "SET_NUMBERONE":
      return { ...prevState, numberReducerOne: action.payload };
    case "SET_NUMBERTWO":
      return { ...prevState, numberReducerTwo: action.payload };
    case "SET_RESULT":
      return { ...prevState, resultReducer: action.payload };

    default:
      throw new Error("Invalid action type!");
  }
};

export { initalState, reducer };
