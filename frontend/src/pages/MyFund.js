import React from "react";
import { useSelector } from "react-redux";
import { formatBRL } from "../utils/formatCurrency";

export default function MyFund() {
  const value = useSelector((state) => state.counter.value);

  const sum = value.reduce(
    (acc, stock) => acc + stock.quantity * stock.price,
    0,
  );

  return (
    <>
      <h1>Total Fund :-Rs{10000}</h1>
      <br />
      <h1>
        Total Value of Stock Bought :-{" "}
        <span data-testid="stock-fund">{sum}</span>
      </h1>
      <br />
      <h1>
        Remaing Fund :-
        <span data-testid="fund">{10000 - sum}</span>
      </h1>
    </>
  );
}
