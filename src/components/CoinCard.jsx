//components=reuseable UI .
//props=passing data from parent to child thru attirbutes

function CoinCard({ coin }) {

  const isPositive = coin.price_change_percentage_24h > 0;

  return (
    <div
      className="
      bg-gradient-to-br
      from-purple-900
      via-slate-900
      to-blue-950
      border border-purple-800
      rounded-2xl
      p-4
      shadow-lg
      shadow-purple-900/30
      hover:scale-105
      transition-all
      duration-300
      "
    >
      <div className="flex items-center gap-3">

        <img
          src={coin.image}
          alt={coin.name}
          className="w-10 h-10"
        />

        <div>
          <p className="text-white font-semibold">
            {coin.name}
          </p>

          <p className="text-slate-400 text-sm uppercase">
            {coin.symbol}
          </p>
        </div>

      </div>
      <p className="text-white text-xl font-bold mt-4">
        ${coin.current_price}
      </p>
      <p
        className={`mt-2 text-sm font-medium ${
          isPositive
            ? "text-green-400"
            : "text-red-400"
        }`}
      >
        {coin.price_change_percentage_24h.toFixed(2)}%
      </p>

    </div>
  );
}

export default CoinCard;