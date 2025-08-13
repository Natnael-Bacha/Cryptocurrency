import DataDisplay from './assets/components/DataDisplay'
import Home from './assets/components/Home'
import {BrowserRouter, Routes, Route} from 'react-router-dom'
function App() {



  return (
    <>

   <BrowserRouter>
   <Routes>
    <Route index  element={<Home/>}/>
    <Route path='/' element={<Home/>}/>
    <Route path='/Coins' element={<DataDisplay/>}/>
   </Routes>
   </BrowserRouter>


   
    
    </>
  )
}

export default App
