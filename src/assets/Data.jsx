import React from 'react'
import apiKey from './ApiKey';
const fetchData = async ()=> {
   
    console.log(apiKey);
     const res = await fetch(
        'https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd',
        {
          headers: {
            accept: 'application/json',
            'x-cg-demo-api-key': apiKey(),
          },
        }
      )
      return res.json()
}

export default fetchData
