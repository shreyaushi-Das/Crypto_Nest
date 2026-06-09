import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import { useWatchlist } from "../hooks/useWatchlist";

function Watchlist() {
  const { watchlist, setWatchlist } = useWatchlist();
  const [coins, setCoins] = useState([]);

  useEffect(() => {
    async function loadWatchlistCoins() {
      if (watchlist.length === 0) {
        setCoins([]);
        return;
      }

      try {
        const ids = watchlist.join(",");

        const response = await fetch(
          `https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&ids=${ids}`
        );

        const data = await response.json();

        setCoins(data);
        console.log(ids);
      } catch (error) {
        console.log(error);
      }
    }

    loadWatchlistCoins();
  }, [watchlist]);

  function removeCoin(id) {
    setWatchlist(
      watchlist.filter((coinId) => coinId !== id)
    );
  }

  return (
    <div
      className="
      min-h-screen
      bg-gradient-to-br
      from-slate-950
      via-purple-950
      to-slate-950
      p-6
      text-white
    "
    >
      <h1 className="text-4xl font-bold mb-8">
        My Watchlist
      </h1>

      {coins.length === 0 ? (
        <p className="text-gray-400">
          No coins added yet.
        </p>
      ) : (
        <div
          className="
          grid
          grid-cols-1
          sm:grid-cols-2
          lg:grid-cols-3
          xl:grid-cols-4
          gap-6
        "
        >
          {coins.map((coin) => (
            <div
              key={coin.id}
              className="
              bg-white/5
              border
              border-white/10
              rounded-2xl
              p-5
              backdrop-blur-md
            "
            >
              <Link to={`/coin/${coin.id}`}>
                <img
                  src={coin.image}
                  alt={coin.name}
                  className="w-16 h-16 mx-auto mb-4"
                />

                <h2 className="text-xl font-bold text-center">
                  {coin.name}
                </h2>

                <p className="text-center text-gray-400 uppercase">
                  {coin.symbol}
                </p>

                <p className="text-center mt-3 text-lg">
                  $
                  {coin.current_price.toLocaleString()}
                </p>
              </Link>

              <button
                onClick={() => removeCoin(coin.id)}
                className="
                w-full
                mt-4
                py-2
                rounded-xl
                bg-red-500/20
                border
                border-red-400
                text-red-300
                hover:bg-red-500/30
                transition
              "
              >
                Remove
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Watchlist;