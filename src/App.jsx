import {Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import CoinDetail from "./pages/CoinDetail";
import Watchlist from "./pages/Watchlist";

function App() {
  return (
      <Routes>

        <Route
          path="/"
          element={<Home />}
        />

        <Route
          path="/coin/:id"
          element={<CoinDetail />}
        />

        <Route
          path="/watchlist"
          element={<Watchlist />}
        />

      </Routes>

  );
}

export default App;