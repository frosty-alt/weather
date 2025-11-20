import { useState, useEffect } from "react";

function App() {
  const [data, setData] = useState(null);
  const [city, setCity] = useState("Delhi");

  const YOUR_API_KEY = "4ddde58f50d06235362139fd1ddb1489";

  const fetchData = async () => {
    try {
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${YOUR_API_KEY}&units=metric`
      );
      const json = await res.json();
      setData(json);
    } catch (error) {
      console.log("error", error);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Weather App</h1>

      <input
        type="text"
        placeholder="Enter City Name"
        value={city}
        onChange={(e) => setCity(e.target.value)}
      />
      <button onClick={fetchData}>Search</button>

      {data && data.main ? (
        <div style={{ marginTop: "20px" }}>
          <h2>
            Location: {data.name}, {data.sys.country}
          </h2>
          <p>Temperature: {data.main.temp} °C</p>
          <p>Condition: {data.weather[0].description}</p>
          <p>Humidity: {data.main.humidity} %</p>
          <p>Wind Speed: {data.wind.speed} m/s</p>
        </div>
      ) : (
        <p>Loading...</p>
      )}
    </div>
  );
}

export default App;
