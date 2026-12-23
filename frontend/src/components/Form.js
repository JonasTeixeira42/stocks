import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { useState } from "react";
import { setStock, setQuantity } from "../app/counterSlice";

export default function Form(props) {
  const [input, setInput] = useState(0);
  const [error, setError] = useState("");

  const dispatch = useDispatch();
  const value = useSelector((state) => state.counter.value);

  const quantity = value[props.index].quantity;

  const handleSell = () => {
    //implement sell functionality
    // add or substact the value in user funds, add an alert if user try to sell more than the stock he owns
    if (input > quantity) {
      setError("You cannot sell more stocks than you own.");

      return;
    }

    const newQuantity = quantity - input;

    dispatch(setQuantity({ index: props.index, quantity: newQuantity }));

    props.handleChange();
  };

  const handleChange = (e) => {
    if (e.target.value < 0) {
      return;
    }

    setInput(e.target.value);
  };

  return (
    <>
      {error && <p>{error}</p>}
      <h1>Company Name :- {value[props.index].company}</h1>
      <h1>Stocks Owned :- {quantity}</h1>
      <label>
        <h1>Stocks want to sell :- </h1>
      </label>
      <input
        type="number"
        value={input}
        placeholder="0"
        onChange={handleChange}
        data-testid="input-form"
      />
      <br />
      <button
        className="btn btn-danger"
        onClick={handleSell}
        data-testid="sell-form"
      >
        Sell
      </button>
      {/* <h1>Company Name :- {value[props.index].company}</h1> */}
    </>
  );
}
