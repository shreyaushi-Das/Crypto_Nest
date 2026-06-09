
//fetch() sends request to Servier
   export async function fetchTopCoins() {
        const url="https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=20&page=1";
        try{
        const response= await fetch(url); //receiving ans in response
        if (!response.ok) {
           throw new Error(`Response status: ${response.status}`);
        }
       const data= await response.json(); //coverting json format
       console.log(data);
       return data;
    }  
    catch (error){
    console.error(error.message);
   }
}

 export async function fetchCoinDetails(id){
    const url=`https://api.coingecko.com/api/v3/coins/${id}`;
        try{
        const response= await fetch(url); //receiving ans in response
        if (!response.ok) {
           throw new Error(`Response status: ${response.status}`);
        }
       const data= await response.json(); //coverting json format
       console.log(data);
       return data;
    }  
    catch (error){
    console.error(error.message);
   }
}
export async function fetchCoinChart( id, days) {
   const url =`https://api.coingecko.com/api/v3/coins/${id}/market_chart?vs_currency=usd&days=${days}`;
   try {
      const response=await fetch(url);
      if(!response.ok){
         throw new Error(`Response status : ${response.status}`);
      }
      const data = await response.json();
      console.log(data);
      return data;
   }
   catch (error){
      console.log(error.message);
   }
}
