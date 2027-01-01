import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { useState } from "react";
import { setStock, setQuantity } from "../app/counterSlice";

export default function Form(props) {
  const [input, setInput] = useState(0);

  const dispatch = useDispatch();
  const value = useSelector((state) => state.counter.value);

  const quantity = value[props.index].quantity;

  const handleSell = () => {
    //implement sell functionality
    // add or substact the value in user funds, add an alert if user try to sell more than the stock he owns
    if (input > quantity) {
      alert("You cannot sell more stocks than you own.");

      return;
    }

    if (!Number.isInteger(input) || input <= 0) {
      alert(
        "Please enter a valid number of stocks to sell. It must be a positive integer.",
      );

      return;
    }

    const newQuantity = quantity - input;

    if (newQuantity === 0) {
      const newStock = value.filter((_, i) => i !== props.index);

      dispatch(setStock(newStock));
    } else {
      dispatch(setQuantity({ index: props.index, quantity: newQuantity }));
    }

    props.handleChange();
  };

  const handleChange = (e) => {
    const amount = Number(e.target.value);

    if (amount < 0) {
      return;
    }

    setInput(amount);
  };

  return (
    <div data-testid="form">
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
    </div>
  );
}
