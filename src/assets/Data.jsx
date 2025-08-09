import React from 'react'
import apiKey from './ApiKey';
import { useQuery } from '@tanstack/react-query';
 let res = [];
export const fetchData = async ()=> {
   
    
  res = await fetch(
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

export const fetchTrending = async ()=>{
     res = await fetch (
      'https://api.coingecko.com/api/v3/search/trending',
      {
        headers:{
          accept: 'application/json',
          'x-cg-demo-api-key': apiKey(),
        }
      }
     )
     return res.json()
}

export const fetchMarketData = async ()=>{
  const res = await fetch('https://api.coingecko.com/api/v3/global', {
    headers: {
      accept:'application/json' , 
       'x-cg-demo-api-key': apiKey(),
    }
  })

   return res.json();
}









