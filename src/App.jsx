
import './App.css'
import {apiUrl,filterData} from './data'
import Navbar from './Components/Navbar'
import Filter from './Components/Filter'
import Cards from './Components/Cards'
import { useState } from 'react'
import { useEffect } from 'react'
import Spinner from './Components/Spinner'
import { toast } from 'react-toastify'

function App() {
  const [courses,setCourses]=useState(null);
  const [loading,setLoading]=useState(true);
  const [category,setCategory]=useState(filterData[0].title);

  async function fetchData() {
    setLoading(true);
    try{
       let response=await fetch(apiUrl);
       let output=await response.json();
       setCourses(output.data);
    }catch(error){
       toast.error("network mein error hai");
    }
    setLoading(false);
  }
   
 useEffect(()=>{
    fetchData();
   },[])

  return ( 
    <div className='wrapper'>
     <div >
      <Navbar/>
     </div>
     <div>
       <Filter filterData={filterData} category={category} setCategory={setCategory}/> 
     </div>

     <div>
       {
        loading ? (<Spinner/>) :(<Cards courses={courses} category={category}/>)
       }
     </div>
    </div>
  )
}

export default App
