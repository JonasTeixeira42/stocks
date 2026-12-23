import React from "react";
import { useSelector } from "react-redux";

export default function Table(props) {
  const { stock, handleRemove } = props;

  const portfolio = useSelector((state) => state.counter.value);
  const marketStocks = useSelector((state) => state.stock.value);

  const index =
    props.index !== undefined
      ? props.index
      : portfolio.findIndex((item) => item.company === stock.company);

  const liveStock = marketStocks.find((item) => item.company === stock.company);

  const currentPrice = liveStock ? liveStock.price : stock.price;
  const boughtValue = stock.price * stock.quantity;
  const currentValue = currentPrice * stock.quantity;

  return (
    <tr data-testid={stock.company}>
      <th scope="row">{index + 1}</th>
      <td data-testid={`${stock.company}-name`}>{stock.company}</td>
      <td>{stock.price}</td>
      <td>{stock.quantity}</td>
      <td>{boughtValue}</td>
      <td>{currentValue}</td>
      <td>
        <button
          className="btn btn-danger"
          data-testid="sell"
          onClick={() => handleRemove(index)}
        >
          Sell
        </button>
      </td>
    </tr>
  );
}
