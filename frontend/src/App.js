import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import { Home, MyStocks, MyFund } from "./pages";
import Navbar from "./components/Navbar";

const basename = process.env.REACT_APP_HASH
  ? `/${process.env.REACT_APP_HASH}/`
  : "/";

// do not remove (Used for getting current path in tests)
export const LocationDisplay = () => {
  const location = useLocation();
  return (
    <div data-testid="location-display" style={{ display: "none" }}>
      {location.pathname}
    </div>
  );
};

function App() {
  return (
    <div>
      <Router basename={basename}>
        <Navbar />
        <Routes>
          <Route path="/" exact element={<Home />} />
          <Route path="/stocks" exact element={<MyStocks />} />
          <Route path="/fund" exact element={<MyFund />} />
        </Routes>
        <LocationDisplay />
      </Router>
    </div>
  );
}

export default App;
