import { useQuery } from '@tanstack/react-query'
import 'primeicons/primeicons.css';
import { fetchData, fetchMarketData, fetchTrending } from '../Data';
import { useEffect, useState } from 'react';
import LineChart from './LineChart/LineChart';
import apiKey from '../ApiKey';
import Pagination from './Pagination';
import EmailSubscription from './EmailSubscription';
import Footer from './Footer';
import Articles from './Articles';


const DataDisplay = () => {
  const [historicalData, setHistoricalData] = useState({})
  const [coinId, setCoinId] = useState({});
  const [idTracker, setIdTracker] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [postsPerPage, setPostsPerPage]= useState(20);
  const lastPostIndex = currentPage * postsPerPage;
  const firstPostIndex = lastPostIndex - postsPerPage;

  const { data, isLoading, error } = useQuery({
    queryKey: ['data'],
    queryFn: fetchData
    
  })

  const { data: trendingData, isLoading: trendIsLoading, error: trendError} = useQuery({
    queryKey: ['trending'],
    queryFn: fetchTrending
  })


  const {data: marketData, isLoading: marketDataIsLoading, error: marketError} = useQuery({
     queryKey: ['market'],
     queryFn: fetchMarketData,
  })
 const [average, setAverage] = useState(0)
 const percentageAverage = () =>{
    let average = 0;
         data?.map((coin)=>(
        
           average = average + coin.price_change_percentage_24h
  ))
    average = average / 100;
    setAverage(average);
    
  } 
    useEffect(() => {
      percentageAverage();
  if (data && data.length > 0) {
    const acoinId = data[idTracker].id;
    setCoinId(acoinId);
    
    
  }
},  [data, idTracker]);




 const fetchHistoricalData = async()=>{
 
const options = {method: 'GET', 
  headers: {accept: 'application/json',
  'x-cg-demo-api-key': apiKey(),}};
try{
fetch(`https://api.coingecko.com/api/v3/coins/${coinId}/market_chart?vs_currency=usd&days=7`, options)
  .then(res => res.json())
  .then(res => setHistoricalData((prev) => ({
      ...prev,
      [coinId]: {
        prices: res.prices || []
      }

      
    }))
  
   
  )
     let id = idTracker + 1;    
    setIdTracker(id);
  console.log("Fetch successful!")
}catch(error){
  console.log(error);
  console.log("Fetch unsuccessful!")
}} 

useEffect(() => {
  if (!data) return;
  
  data.forEach(async (coin) => {
    const options = {
      method: 'GET',
      headers: { 
        accept: 'application/json',
        'x-cg-demo-api-key': apiKey()
      }
    };
    try {
      const res = await fetch(`https://api.coingecko.com/api/v3/coins/${coin.id}/market_chart?vs_currency=usd&days=7`, options);
      const json = await res.json();
      setHistoricalData(prev => ({
        ...prev,
        [coin.id]: { prices: json.prices || [] }
      }));
    } catch (err) {
      console.error("Failed to fetch historical data for", coin.id, err);
    }
  });
}, [data]);



  if (isLoading) return <div>Loading...</div>
  if (error) return <div>Error occurred</div>
  if(marketError) return <div className='flex flex-row items-center justify-center'>LOADING {console.log(trendError)}</div>

  return (
    <div >

       <div>
        <p className='orbitron text-3xl font-extrabold ml-5 mb-15 mt-2'>Vibranium</p>
       </div>
      
      <div className='grid grid-cols-2 md:flex md:flex-row gap-4 items-center justify-center mb-12'>
        <div className='flex flex-row gap-1 items-center justify-center'><p className='text-sm text-[#616E89]'>Active Coins:  </p> <p className='font-bold text-sm text-[#3868FC]'>{ " " + marketData?.data.active_cryptocurrencies.toLocaleString()}</p></div>

        <div className='flex flex-row gap-1 items-center justify-center'><p className='text-sm text-[#616E89]'>Market Cap:  </p> <p className='font-bold text-sm text-[#3868FC]'>{ Number((marketData?.data.total_market_cap.usd/1000000000000).toFixed(3)).toLocaleString("en-US", {style: "currency", currency: "USD"}) + "T"}</p></div>
         <div className='flex flex-row gap-1 items-center justify-center'><p className='text-sm text-[#616E89]'>24h:  </p> <span className={
                 `inline ${marketData?.data.market_cap_change_percentage_24h_usd > 0 ? "text-green-600" : "text-red-600"} font-bold`}> {marketData?.data.market_cap_change_percentage_24h_usd > 0 ? <i className="pi pi-sort-up-fill"></i> : <i className="pi pi-sort-down-fill"></i> }  {Number(marketData?.data.market_cap_percentage.usdt.toFixed(2))  + "%"}</span></div>
        <div className='flex flex-row gap-1 items-center justify-center'><p className='text-sm text-[#616E89]'>Total Volume:  </p> <p className='font-bold text-sm text-[#3868FC]'>{ Number((marketData?.data.total_volume.usd/1000000000).toFixed(3)).toLocaleString("en-US", {style: "currency", currency: "USD"}) + "B"}</p></div>
        <div className='flex flex-row gap-1 items-center justify-center  col-span-2'><p className='text-sm text-[#616E89]'>Dominating Coin:  </p>  {  data.slice(0,1).map((coin)=>(<div className='flex flex-row gap-1'><p className='font-bold text-sm text-[#3868FC]'>{coin.name}</p> <p className='font-bold text-sm text-[#3868FC]'>{coin.current_price.toLocaleString("en-US", {style: "currency", currency: "USD"})}</p></div>  ))} </div>
      </div>

       <div className='flex flex-col md:grid md:grid-cols-2 md:gap-2 md:justify-items-center  lg:flex lg:flex-row items-center justify-center gap-2'>

        <div className='border-2 h-fit border-[#EFF2F5] shadow-2xs py-5 px-6 rounded-3xl w-fit md:grid md:justify-self-end'>
          <div className='flex flex-col'>
            <p className='font-bold text-2xl'>{marketData?.data.total_market_cap.usd.toLocaleString("en-US", {
           style: "currency",
               currency: "USD"
         })}</p>
         <div className='flex flex-row gap-2'>
           <span className='inline text-[#64748B]'>Market Cap</span>
         <span className={
                 `inline ${marketData?.data.market_cap_change_percentage_24h_usd > 0 ? "text-green-600" : "text-red-600"} font-bold`}> {marketData?.data.market_cap_change_percentage_24h_usd > 0 ? <i className="pi pi-sort-up-fill"></i> : <i className="pi pi-sort-down-fill"></i> }  {Number(marketData?.data.market_cap_percentage.usdt.toFixed(2))  + "%"}</span>
         </div>
        
          </div>
        <div className='flex flex-col mt-9'>
          <p className='font-bold text-2xl'>{marketData?.data.total_volume.usd.toLocaleString("en-US",{
          style: "currency",
          currency: "USD" 
          })}
          </p>
          <p className='inline text-[#64748B]'>Total Volume</p>
        </div>
          
      
         
        </div>
       

             <div className='border-2 h-fit border-[#EFF2F5] shadow-2xs px-3 py-3 rounded-3xl w-fit md:grid md:justify-self-start '> 
      <table className=''>
        <thead>
          <tr >
            <td className='pb-5 font-bold'>🔥 Trending</td>
            <td></td>
          </tr>
        </thead>
        <tbody>
                {trendingData?.coins.slice(0, 3).map((trendData, index)=>(
              <tr key={index} >
                <td className='pr-20 pb-4'><div className='flex flex-row items-center  gap-2'><img src={trendData.item.thumb} alt="" className="w-5 h-5"/>  <span className='font-bold'>{trendData.item.name}</span></div> </td>
                <td className=' pb-4 font-bold'> <span className='font-bold'>{Number(trendData.item.data.price.toFixed(3)).toLocaleString("en-US", {style: "currency", currency: "USD"}) } </span>
                 <span className={
                 `${Number(trendData.item.data.price_change_percentage_24h.usd.toFixed(5)) > 0 ? "text-green-600" : "text-red-600"} font-bold`
  }>{Number(trendData.item.data.price_change_percentage_24h.usd.toFixed(3)) > 0 ? <i className="pi pi-sort-up-fill"></i> : <i className="pi pi-sort-down-fill"></i> }  {Number(trendData.item.data.price_change_percentage_24h.usd.toFixed(2)) + "%"} </span> </td>
             
              </tr>
              
             
        
      ))}
        </tbody>
      </table>
 
     </div>

      <div className='border-2 border-[#EFF2F5] shadow-2xs px-3 py-3 rounded-3xl w-fit h-fit md:grid md:col-span-2'>
        <table>
          <thead>
            <tr>
              <td className='pb-5 font-bold '> 🚀 Top Gainers</td>
              <td></td>
            </tr>
          </thead>
          <tbody>
            {data?.filter(coin => coin.price_change_percentage_24h > average ).slice(0,3).map((coinData, index)=>(
              <tr key={index} className=''>
                <td className='pr-20 pb-4 font-bold'> <div className='flex flex-row items-center gap-2'> <img src={coinData.image} alt="" className="w-5 h-5"/> <p>{coinData.name}</p></div>  </td>
                <td className={` pb-4 ${coinData.price_change_percentage_24h > 0 ? "text-green-600": "text-red-600"}  text-sm font-bold`}> <div className='flex flex-row gap-2'><p className='text-black'>{coinData.current_price.toLocaleString("en-US",{
                  style: "currency",
          currency: "USD"
                })}</p>  <div className='flex flex-row gap-x-0.5 items-center justify-center'>{coinData.price_change_percentage_24h > 0 ? <i className="pi pi-sort-up-fill"></i> : <i className="pi pi-sort-down-fill"></i> } {Number(coinData.price_change_percentage_24h.toFixed(2))  + "%"} </div></div> </td>
               </tr> 
            ))}
          </tbody>
        </table>
      </div>

       </div>


      <div className="p-4 flex flex-col justify-center items-center mt-20">
      <div className="overflow-x-auto w-full scrollbar-hidden">
      <table
        className="border-separate text-sm w-full "
        style={{ borderSpacing: '0px 0' }} // vertical spacing between rows
      >
        <thead>
          <tr className="text-center font-semibold text-gray-700 border-b border-gray-200">
            <th className="border-b border-t border-gray-200 bg-white sticky left-0 z-10 text-sm">#</th>
            <th className="text-start border-b border-t border-gray-200 sticky left-5 z-10 bg-white text-sm">Name</th>
            <th className="border-b border-t py-4   border-gray-200 pr-15 text-sm">Price</th>
            <th className="border-b border-t py-4  border-gray-200 text-sm pr-15">Volume</th>
            <th className="border-b border-t py-4  border-gray-200 text-sm pr-15">24H High</th>
            <th className="border-b border-t py-4  border-gray-200 text-sm pr-15">24H Low</th>
            <th className="border-b border-t py-4  border-gray-200 text-sm pr-15">24H%</th>
            <th className="border-b border-t py-4  border-gray-200 text-sm pr-15">Last 7 Days</th>
          </tr>
        </thead>

        <tbody>
          {data?.slice(firstPostIndex, lastPostIndex).map((coins, index) => (
           
            <tr
              key={index}
              className="group text-center   hover:bg-[#F8FAFC] border-b-1"
            >
              <td className="border-b  border-gray-200 bg-white sticky left-0 z-10 group-hover:bg-[#F8FAFC] text-sm">{coins.market_cap_rank}</td>

              <td className="pr-15 w-60 text-start border-b border-gray-200 bg-white sticky left-5 z-10 group-hover:bg-[#F8FAFC]">
                <div className="flex items-center gap-2">
                  <img src={coins.image} alt="" className="w-5 h-5" />
                  <div className='flex flex-row gap-x-1'>
                    <p className='font-extrabold text-sm'>{coins.name}</p>
                    <p className='text-gray-500 text-sm'>{coins.symbol.toUpperCase()}</p>
                  </div>
                  
                </div>
              </td>

              <td className=" border-b border-gray-200 font-bold pr-15 text-sm">{coins.current_price.toLocaleString("en-US", {
                style: "currency",
               currency: "USD"
              })}</td>
              <td className="pr-15 border-b border-gray-200 font-bold text-sm">{coins.total_volume.toLocaleString("en-US", {
                style: "currency",
               currency: "USD"
              })}</td>
              <td className='pr-15 text-green-600 border-b border-gray-200 font-bold text-sm'>{coins.high_24h.toLocaleString("en-US", {
                style: "currency",
               currency: "USD"
              })}</td>
              <td className='pr-15 text-red-600 border-b border-gray-200 font-bold text-sm'>{coins.low_24h.toLocaleString("en-US", {
                style: "currency",
               currency: "USD"
              })}</td>
              <td  className={` ${coins.price_change_percentage_24h > 0 ? "text-green-600": "text-red-600"} pr-15 text-sm font-bold border-b border-gray-200`} > <div className='flex flex-row gap-x-0.5 items-center justify-center'>{coins.price_change_percentage_24h > 0 ? <i className="pi pi-sort-up-fill"></i> : <i className="pi pi-sort-down-fill"></i> } {Number(coins.price_change_percentage_24h.toFixed(2))  + "%"}</div> </td>
             <td className="border-b border-gray-200">
              <div className='flex items-center justify-center'> 

                 <LineChart historicalData={historicalData?.[coins.id]} />
              </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      </div>
    </div> 
      <Pagination totalPosts={data.length} postsPerPage={postsPerPage} setCurrentPage={setCurrentPage} currentPage={currentPage}/>
   
       
    <EmailSubscription/>
    <Articles/>
    <Footer/> 
   
    </div>
     
  )
}

export default DataDisplay
