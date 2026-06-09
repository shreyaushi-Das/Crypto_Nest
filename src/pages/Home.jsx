
import { useEffect, useState } from 'react';
import CoinCard from "../components/CoinCard";
import { fetchTopCoins } from '../services/api';
import { Link } from 'react-router-dom'
import Navbar from "../components/Navbar";

function Home() {

  const [coins, setCoins] = useState([]);

  useEffect(() => { 
    async function loadCoins() {   
      const data = await fetchTopCoins();
      setCoins(data);
    }  
    loadCoins();  
  }, []);
  
  return (

    <div className="
        min-h-screen
        bg-gradient-to-br
        from-slate-950
        via-purple-950
        to-slate-950
        p-6
        ">
          <Navbar />
      <h1>Crypto Nest</h1>
      <div className="
          grid
          grid-cols-1
          sm:grid-cols-2
          lg:grid-cols-3
          xl:grid-cols-4
          gap-4
          ">
        {coins.map((coin) => ( 
        <Link
  key={coin.id}
  to={`/coin/${coin.id}`}
>
  <CoinCard coin={coin} />
</Link>
      ))}
      </div>
      
    </div>
  );
}

export default Home;