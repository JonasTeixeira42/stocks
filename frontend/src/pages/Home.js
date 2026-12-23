import React from "react";
import { useEffect, useState } from "react";
import StockCard from "../components/StockCard";
import { useDispatch, useSelector } from "react-redux";
import { changeData } from "../app/stockSlice";
import { getStocks } from "../services/requests/stocks";

export default function Home() {
  // const [data, setData] = useState([]);
  const [search, setSearch] = useState("");

  const data = useSelector((state) => state.stock.value);
  const dispatch = useDispatch();

  const handleSearch = (e) => {
    setSearch(e.target.value);
  };

  // async function getData() {
  //   //fetch stocks
  // }

  useEffect(() => {
    let ignore = false;

    const interval = setInterval(() => {
      getStocks().then((response) => {
        if (ignore) return;

        const indexedStocks = response.stocks.map((stock, index) => ({
          ...stock,
          id: index,
        }));

        // setData(response.stocks);
        dispatch(changeData(indexedStocks));
      });
    }, 1000);

    return () => {
      ignore = true;
      clearInterval(interval);
    };
  }, []);

  return (
    <div>
      <h1>DashBoard</h1>
      <nav className="navbar navbar-expand-lg">
        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <form className="form-inline my-2 my-lg-0">
            <input
              className="form-control mr-sm-3"
              type="search"
              data-testid="search"
              placeholder="Search"
              aria-label="Search"
              value={search}
              onChange={(e) => {
                handleSearch(e);
              }}
            />
          </form>
        </div>
      </nav>
      <div className="container">
        <div className="row">
          {data.map((value) => {
            if (search == "") {
              return (
                <StockCard
                  key={value.company}
                  value={value}
                  data-testid={value.company}
                />
              );
            } else {
              if (value.company.toLowerCase().includes(search)) {
                return (
                  <StockCard
                    key={value.company}
                    value={value}
                    data-testid={value.company}
                  />
                );
              }
            }
          })}
        </div>
      </div>
    </div>
  );
}
