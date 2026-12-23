import React from "react";
import { useEffect, useState } from "react";
import StockCard from "../components/StockCard";
import { useDispatch } from "react-redux";
import { changeData } from "../app/stockSlice";

export default function Home() {
  const [data, setData] = useState([]);
  const [search, setSearch] = useState("");
  const dispatch = useDispatch();

  const handleSearch = (e) => {
    setSearch(e.target.value);
  };

  async function getData() {
    //fetch stocks
  }

  useEffect(() => {
    // use setinterval to fetch data and setdata for every 1000 ms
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
              return <StockCard value={value} data-testid={value.company} />;
            } else {
              if (value.company.toLowerCase().includes(search)) {
                return <StockCard value={value} data-testid={value.company} />;
              }
            }
          })}
        </div>
      </div>
    </div>
  );
}
