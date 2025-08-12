import React, { useState } from "react";
import { useWeather } from "../hooks/useWeather";

function Weather() {
  const [city, setCity] = useState("");
  const [searchCity, setSearchCity] = useState("");
  const { data, error, isLoading } = useWeather(searchCity);

  const handleSearch = () => setSearchCity(city);

  const formatTime = (timestamp) =>
    new Date(timestamp * 1000).toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(to right, #4b3b2d, #5d4a3c)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "'Poppins', sans-serif",
        padding: "300px",
      }}
    >
      <div
        style={{
          background: "rgba(58, 46, 37, 0.9)",
          backdropFilter: "blur(8px)",
          padding: "40px",
          borderRadius: "25px",
          boxShadow: "0 8px 25px rgba(0,0,0,0.4)",
          textAlign: "center",
          width: "700px",
          color: "#f5e6d3",
        }}
      >
        <h2 style={{ marginBottom: "20px", fontWeight: "bold", color: "#d4a373" }}>
          🌤 Weather App
        </h2>
        <div style={{ marginBottom: "20px" }}>
          <input
            type="text"
            placeholder="Enter city name"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            style={{
              padding: "10px",
              width: "65%",
              borderRadius: "8px",
              border: "1px solid #a27b5c",
              outline: "none",
              marginRight: "5px",
              background: "#6e5846",
              color: "#fff4e6",
            }}
          />
          <button
            onClick={handleSearch}
            style={{
              padding: "10px 15px",
              borderRadius: "8px",
              border: "none",
              background: "#d4a373",
              color: "#fff",
              cursor: "pointer",
              fontWeight: "bold",
              transition: "background 0.3s",
            }}
            onMouseOver={(e) => (e.target.style.background = "#b68a5c")}
            onMouseOut={(e) => (e.target.style.background = "#d4a373")}
          >
            Search
          </button>
        </div>

        {isLoading && <p>Loading...</p>}
        {error && <p style={{ color: "#ffb4a2" }}>{error.message}</p>}

        {data && (
          <div>
            {/* Main Weather Card */}
            <div
              style={{
                background: "linear-gradient(135deg, #8d6e63, #a1887f)",
                borderRadius: "15px",
                padding: "20px",
                marginBottom: "20px",
                boxShadow: "0 5px 15px rgba(0,0,0,0.3)",
                color: "#fff",
              }}
            >
              <h3 style={{ fontSize: "1.8rem", marginBottom: "10px" }}>
                {data.name}
              </h3>
              <p style={{ fontSize: "1.2rem" }}>
                {data.weather[0].description.toUpperCase()}
              </p>
              <h1 style={{ fontSize: "3rem", margin: "10px 0" }}>
                {data.main.temp}°C
              </h1>
            </div>

            {/* Weather Note */}
            <p
              style={{
                background: "rgba(255,255,255,0.1)",
                padding: "10px",
                borderRadius: "10px",
                fontStyle: "italic",
                fontSize: "0.9rem",
                marginBottom: "20px",
                color: "#ffe8d6",
              }}
            >
              {data.main.temp > 30
                ? "It’s a hot day — stay hydrated! 💧"
                : data.main.temp < 10
                ? "Cold outside — dress warmly! 🧥"
                : "The weather’s nice — enjoy your day! 🌼"}
            </p>

            {/* Additional Info Cards */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "15px",
                marginBottom: "15px",
              }}
            >
              {[
                { label: "Feels Like", value: `${data.main.feels_like}°C`, icon: "🌡" },
                { label: "Humidity", value: `${data.main.humidity}%`, icon: "💧" },
                { label: "Wind", value: `${data.wind.speed} m/s`, icon: "💨" },
                { label: "Pressure", value: `${data.main.pressure} hPa`, icon: "📍" },
              ].map((item, i) => (
                <div
                  key={i}
                  style={{
                    background: "#7d5a50",
                    padding: "15px",
                    borderRadius: "12px",
                    boxShadow: "0 4px 8px rgba(0,0,0,0.2)",
                    color: "#f8ede3",
                  }}
                >
                  {item.icon} <strong>{item.label}:</strong>
                  <p>{item.value}</p>
                </div>
              ))}
            </div>

            {/* Extra Weather Details */}
            <div
              style={{
                background: "rgba(255,255,255,0.1)",
                padding: "15px",
                borderRadius: "12px",
                color: "#f5e6d3",
                boxShadow: "0 4px 8px rgba(0,0,0,0.2)",
              }}
            >
              🌅 <strong>Sunrise:</strong> {formatTime(data.sys.sunrise)} <br />
              🌇 <strong>Sunset:</strong> {formatTime(data.sys.sunset)} <br />
              👀 <strong>Visibility:</strong> {data.visibility / 1000} km
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Weather;
