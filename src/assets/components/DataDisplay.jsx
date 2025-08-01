import { useQuery } from '@tanstack/react-query'
import 'primeicons/primeicons.css';
import fetchData from '../Data';
const DataDisplay = () => {
  
  const { data, isLoading, error } = useQuery({
    queryKey: ['data'],
    queryFn: fetchData
    
  })

  if (isLoading) return <div>Loading...</div>
  if (error) return <div>Error occurred</div>

  return (
    <div className="p-4 overflow-x-auto flex flex-col justify-center items-center">
      <table
        className="border-separate text-sm w-3/4 "
        style={{ borderSpacing: '0 10px' }} // vertical spacing between rows
      >
        <thead>
          <tr className="text-center font-semibold text-gray-700">
            <th>#</th>
            <th className="text-start">Name</th>
            <th>Price</th>
            <th>Volume</th>
            <th>24H High</th>
            <th>24H Low</th>
            <th>24H%</th>
          </tr>
        </thead>

        <tbody>
          {data?.map((coins, index) => (
            <tr
              key={index}
              className="text-center bg-white shadow-sm border border-gray-200 rounded-md h-20 w-1/2"
            >
              <td>{coins.market_cap_rank}</td>

              <td className="w-60 text-start">
                <div className="flex items-center gap-2">
                  <img src={coins.image} alt="" className="w-5 h-5" />
                  <p>{coins.name}</p>
                </div>
              </td>

              <td>{coins.current_price.toLocaleString("en-US", {
                style: "currency",
               currency: "USD"
              })}</td>
              <td>{coins.total_volume.toLocaleString("en-US", {
                style: "currency",
               currency: "USD"
              })}</td>
              <td>{coins.high_24h.toLocaleString("en-US", {
                style: "currency",
               currency: "USD"
              })}</td>
              <td>{coins.low_24h.toLocaleString("en-US", {
                style: "currency",
               currency: "USD"
              })}</td>
              <td  className={` ${coins.price_change_percentage_24h > 0 ? "text-green-600": "text-red-600"}`} > <div className='flex flex-row gap-x-0.5 items-center justify-center'>{coins.price_change_percentage_24h > 0 ? <i className="pi pi-sort-up-fill"></i> : <i className="pi pi-sort-down-fill"></i> } {coins.price_change_percentage_24h + "%"}</div> </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default DataDisplay
