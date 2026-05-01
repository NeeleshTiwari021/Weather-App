import React, { useEffect, useState } from 'react'
import Skeliton from './Skeliton';

const App = () => {

  const API_KEY = "224e38e106facda759a8214acf48c5e1";

  const [weather, setWeather] = useState(null);
  const [city, setCity] = useState("kadapa");
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchWeather = async () => {
    try{
    setLoading(true);
    setError("");
    const res = await fetch(`http://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`);

    const data = await res.json();
    setWeather(data);
    }catch(err){
      setError(err.message);
    }finally{
      setLoading(false);
    }
  }

  useEffect(()=>{
    fetchWeather();
  },[city]);

  const handleSubmit = () => {
    setCity(input);
  }

  return (
    <div className=' min-h-screen bg-gradient-to-br from-gray-900m via-gray-800  to-black flex justify-center items-center'>
      <div className=' bg-gray-900/80 border border-gray-700 shadow-2xl rounded-2xl p-6 w-full max-w-md text-gray-200'>
        <h1 className=' text-2xl font-bold text-center mb-5 text-white'>Weather App</h1>

         {/* search bar */}
        <div className=' flex gap-2 mb-2'>

          <input type='text' value={input} onChange={(e) => setInput(e.target.value)} placeholder='Enter City...' className='flex-1 p-2 rounded-lg bg-gray-800 border border-gray-600 text-white placeholder-gray-400'/>

          <button onClick={handleSubmit} className='bg-indigo-600 hover:bg-indigo-700 px-4 rounded-lg text-white'>Search</button>

        </div>

        {loading && ( <Skeliton/> )}

        {error && ( <p className=' text-center text-gray-400'>{error}</p> )}

        { weather && !loading && (
          <>
        <div className='text-center'>
          <h2 className='text-xl font-semibold text-white'>{weather.name},{weather.sys.country}</h2>

          <img href="" />

          <p className='text-5xl font-bold text-white'>{weather.main.temp}</p>
          <p className='text-gray-400 mb-4 capitalize'>{weather.weather[0].description}</p>
        </div>

        <div className=' grid grid-cols-2 gap-4 text-sm'>
          <div className='bg-gray-800 p-3 rounded-xl border border-gray-700'>
            <p className=' text-gray-400'>Feels Like</p>
            <p className=' font-semibold text-white'>{weather.main.feels_like}</p>
          </div>

          <div className='bg-gray-800 p-3 rounded-xl border border-gray-700'>
            <p className=' text-gray-400'>Humidity</p>
            <p className=' font-semibold text-white'>{weather.main.humidity}</p>
          </div>

          <div className='bg-gray-800 p-3 rounded-xl border border-gray-700'>
            <p className=' text-gray-400'>Min Temp</p>
            <p className=' font-semibold text-white'>{weather.main.temp_min}</p>
          </div>

          <div className='bg-gray-800 p-3 rounded-xl border border-gray-700'>
            <p className=' text-gray-400'>Max Temp</p>
            <p className=' font-semibold text-white'>{weather.main.temp_max}</p>
          </div>

          <div className='bg-gray-800 p-3 rounded-xl border border-gray-700'>
            <p className=' text-gray-400'>Wind Speed</p>
            <p className=' font-semibold text-white'>{weather.wind.speed}</p>
          </div>

          <div className='bg-gray-800 p-3 rounded-xl border border-gray-700'>
            <p className=' text-gray-400'>Pressure</p>
            <p className=' font-semibold text-white'>{weather.main.pressure}</p>
          </div>
          
        </div>
        </>)
}
      </div>

    </div>
  )
}

export default App