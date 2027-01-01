import React from "react";
import { useEffect, useState } from "react";
import StockCard from "../components/StockCard";
import { useDispatch, useSelector } from "react-redux";
import { changeData } from "../app/stockSlice";
import { getStocks } from "../services/requests/stocks";

export default function Home() {
  const [search, setSearch] = useState("");

  const data = useSelector((state) => state.stock.value);
  const dispatch = useDispatch();

  const handleSearch = (e) => {
    setSearch(e.target.value);
  };

  useEffect(() => {
    let ignore = false;

    const fetchStocks = () => {
      getStocks()
        .then((response) => {
          if (ignore) return;

          const stocks = response.stocks;

          dispatch(changeData(stocks));
        })
        .catch((error) => {
          console.error("Error fetching stocks:", error.message);
        });
    };

    fetchStocks();

    const interval = setInterval(fetchStocks, 1000);

    return () => {
      ignore = true;
      clearInterval(interval);
    };
  }, [dispatch]);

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
              if (value.company.toLowerCase().includes(search.toLowerCase())) {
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
