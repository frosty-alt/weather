import { useState,useEffect } from "react";
function App() {
  const [data, setdata] = useState(null);
  
 
   useEffect(() => {
    const fetchData= async()=>{
            try {
            const res=await fetch("https://api.weatherapi.com/v1/forecast.json?key=36402d98da6444f5808135810252011&q=London&days=1&aqi=yes&alerts=yes");
               const json=await res.json();
                setdata(json);
            } catch (error) {
              console.log("error",error);
            }
  
   }

    fetchData();
  
  
  }, []);
  if (!data) {
  return  <div>Loading....</div> }
  return (
    <div>
      <h1>Weather App</h1>
      <h2>Location: {data.location.name}, {data.location.country}</h2>
      <p>Temperature: {data.current.temp_c} °C</p>
      <p>Condition: {data.current.condition.text}</p>
      <p>Humidity: {data.current.humidity} %</p>
      <p>Wind Speed: {data.current.wind_kph} kph</p>
    </div>
  );

};
export default App;
