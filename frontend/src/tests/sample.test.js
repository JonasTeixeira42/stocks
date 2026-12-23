import "@testing-library/jest-dom";
import React from "react";
import { render as rtlRender, fireEvent, screen } from "@testing-library/react";
import { Provider } from "react-redux";
import { store } from "../app/store";
import StockCard from "../components/StockCard";
import { MyFund, MyStocks } from "../pages";

const render = (ui, { preloadedState, ...renderOptions } = {}) => {
  const Wrapper = ({ children }) => (
    <Provider store={store}>{children}</Provider>
  );

  return rtlRender(ui, { wrapper: Wrapper, ...renderOptions });
};

describe("MyFund Page", () => {
  test("fundPage", () => {
    render(
      <>
        <StockCard value={{ company: "Adani Power Ltd.", price: 130 }} />
        <MyFund />
      </>,
    );
    const plusButton = screen.queryByTestId("increment");
    fireEvent.click(plusButton);
    fireEvent.click(plusButton);
    const buy = screen.queryByTestId("buy");
    fireEvent.click(buy);

    const stockfund = screen.queryByTestId("stock-fund");
    expect(stockfund).toHaveTextContent(260);

    const fund = screen.queryByTestId("fund");
    expect(fund).toHaveTextContent(9740);
  });
});
