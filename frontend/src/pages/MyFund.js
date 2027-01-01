import React from "react";
import { useSelector } from "react-redux";
import { sum } from "../utils/number/sum";

const DEFAULT_FUNDS = 10000;

export default function MyFund() {
  const value = useSelector((state) => state.counter.value);

  const total = sum(value);

  return (
    <>
      <h1>Total Fund :-Rs{DEFAULT_FUNDS}</h1>
      <br />
      <h1>
        Total Value of Stock Bought :-{" "}
        <span data-testid="stock-fund">{total}</span>
      </h1>
      <br />
      <h1>
        Remaing Fund :-
        <span data-testid="fund">{DEFAULT_FUNDS - total}</span>
      </h1>
    </>
  );
}
