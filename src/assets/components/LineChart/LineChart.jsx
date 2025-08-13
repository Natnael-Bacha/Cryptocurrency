import { useEffect, useState } from 'react'
import Chart from 'react-google-charts'
const LineChart = ({historicalData}) => {

 const [data, setData] = useState([["Date","Prices"]])
 const [isUpTrend, setIsUptrend] = useState(false)
 useEffect(()=>{

       if (!historicalData || !historicalData.prices) {
      setData([["Date", "Prices"], ["", 0]])
      return
    }
    let dataCopy =[["Date", "Prices"]];
    
      historicalData.prices.map((item)=>{
        dataCopy.push([`${new Date(item[0]).toLocaleDateString().slice(0, -5)}`, item[1]])
      })
      setData(dataCopy)

        const startPrice = historicalData.prices[0][1];
  const endPrice = historicalData.prices[historicalData.prices.length - 1][1];

  if (endPrice > startPrice) {
    setIsUptrend(true)
    console.log("📈 Uptrend");
  } else if (endPrice < startPrice) {
    console.log("📉 Downtrend");
    setIsUptrend(false)
  } else {
    console.log("➖ No clear trend");
  }
    
 },[historicalData])

 const options = {
    hAxis: {
      textPosition: 'none', // Hide x-axis labels
      gridlines: { color: 'transparent' }, // Hide gridlines
      baselineColor: 'transparent'
    },
    vAxis: {
      textPosition: 'none', // Hide y-axis labels
      gridlines: { color: 'transparent' }, // Hide gridlines
      baselineColor: 'transparent'
    },
    legend: 'none', // Hide legend if you want
    backgroundColor: 'transparent', // Optional: make background transparent
    colors: isUpTrend ? ['#29A63E'] : ['#E7000B']
  };

  
    if(!historicalData || !historicalData.prices?.length) 
      {return <div>Loading.......</div>} 
      else{
            return     <Chart 
       chartType='LineChart' 
     options={options}
     data={data} height="100px" width="180px" legendToggle/>
      } 

    

  
}

export default LineChart
