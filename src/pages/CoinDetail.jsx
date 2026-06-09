import { useParams } from "react-router-dom";
import { useState , useEffect} from 'react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid } from 'recharts';
import { fetchCoinDetails , fetchCoinChart} from '../services/api';
import { useContext } from 'react'
import Navbar from "../components/Navbar";
import { WatchlistContext } from '../context/WatchlistContext'

function CoinDetail() {

    const {id} = useParams();
    const [details ,setDetails] =useState(null);
    const[chartData,setChartData]= useState([]);
    const { watchlist, setWatchlist } = useContext(WatchlistContext);


    useEffect (() =>{
      async function loadDetails () {
       const data = await fetchCoinDetails(id);
        setDetails(data);
        console.log(details);
      }
      loadDetails();
    }, [id])

      useEffect(() =>{
        async function loadChart (){
          const data =await fetchCoinChart(id,7);
          const transformed = data.prices.map((item) => ({
  time: item[0],
  price: item[1]
}))
setChartData(transformed);
console.log(chartData);
}
loadChart();
      },[id])
       function handleAddToWatchlist() {
  if (!watchlist.includes(id)) {
    setWatchlist([...watchlist, id]);
  }
}

const isInWatchlist = watchlist.includes(id);

if (!details) return <p>Loading...</p>;

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-950 via-purple-950 to-slate-900 text-white p-4 md:p-8">
        <Navbar />
  <div className="max-w-6xl mx-auto rounded-3xl bg-white/5 backdrop-blur-md border border-white/10 p-6 md:p-10 shadow-2xl">

    {/* TOP SECTION */}
    <div className="flex flex-col md:flex-row items-center gap-6 mb-10">

      <img
        src={details.image.large}
        alt={details.name}
        className="w-24 h-24 md:w-32 md:h-32 rounded-2xl shadow-xl"
      />

      <div>
        <h1 className="text-4xl md:text-6xl font-bold">
          {details.name}
        </h1>

        <p className="uppercase text-gray-400 tracking-widest mt-2">
          {details.symbol}
        </p>

        <h2 className="text-3xl md:text-5xl font-bold mt-4">
          ${details.market_data.current_price.usd.toLocaleString()}
        </h2>

        <p
          className={`text-lg md:text-xl font-semibold mt-2 ${
            details.market_data.price_change_percentage_24h > 0
              ? "text-green-400"
              : "text-red-400"
          }`}
        >
          {details.market_data.price_change_percentage_24h.toFixed(2)}%
        </p>
        <button
  onClick={handleAddToWatchlist}
  className={`
    mt-4
    px-8 py-3
    rounded-full
    font-semibold
    transition-all
    duration-300

    ${
      isInWatchlist
        ? "bg-emerald-500/20 border border-emerald-400 text-emerald-300 shadow-[0_0_20px_rgba(74,222,128,0.5)]"
        : "bg-cyan-500/10 border border-cyan-400 text-cyan-300 shadow-[0_0_15px_rgba(34,211,238,0.5)] hover:bg-cyan-500/20 hover:shadow-[0_0_25px_rgba(34,211,238,0.8)]"
    }
  `}
>
  {isInWatchlist ? "✓ Added" : "+ Add to Watchlist"}
</button>
      </div>

    </div>

    {/* CHART CARD */}
    <div className="bg-white/5 rounded-2xl p-4 md:p-6 mb-10 overflow-x-auto">

      <LineChart
        width={900}
        height={350}
        data={chartData}
      >
        <CartesianGrid strokeDasharray="3 3" />

        <XAxis
          dataKey="time"
          hide={true}
        />

        <YAxis
          domain={["auto", "auto"]}
        />

        <Line
          type="monotone"
          dataKey="price"
          stroke="#4ade80"
          strokeWidth={3}
          dot={false}
        />
      </LineChart>

    </div>

    {/* METRICS GRID */}
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

      <div className="bg-white/5 rounded-2xl p-5">
        <h3 className="text-gray-400 text-sm mb-2">
          Market Cap
        </h3>

        <p className="text-xl font-bold">
          $
          {details.market_data.market_cap.usd.toLocaleString()}
        </p>
      </div>

      <div className="bg-white/5 rounded-2xl p-5">
        <h3 className="text-gray-400 text-sm mb-2">
          24h High
        </h3>

        <p className="text-xl font-bold">
          $
          {details.market_data.high_24h.usd.toLocaleString()}
        </p>
      </div>

      <div className="bg-white/5 rounded-2xl p-5">
        <h3 className="text-gray-400 text-sm mb-2">
          24h Low
        </h3>

        <p className="text-xl font-bold">
          $
          {details.market_data.low_24h.usd.toLocaleString()}
        </p>
      </div>

    </div>

  </div>

</div>
  )
}

export default CoinDetail;