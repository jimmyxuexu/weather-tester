"use client";
import React, { useEffect, useState } from "react";

const LOCATIONS = [
  { name: "北京", lat: 39.9042, lon: 116.4074 },
  { name: "上海", lat: 31.2304, lon: 121.4737 },
  { name: "纽约", lat: 40.7128, lon: -74.006 },
  { name: "伦敦", lat: 51.5074, lon: -0.1278 },
  { name: "东京", lat: 35.6895, lon: 139.6917 },
  { name: "巴黎", lat: 48.8566, lon: 2.3522 },
  { name: "悉尼", lat: -33.8688, lon: 151.2093 },
  { name: "莫斯科", lat: 55.7558, lon: 37.6173 },
  { name: "开普敦", lat: -33.9249, lon: 18.4241 },
  { name: "圣保罗", lat: -23.5505, lon: -46.6333 },
];

function getRandomLocation() {
  return LOCATIONS[Math.floor(Math.random() * LOCATIONS.length)];
}

export default function Home() {
  const [weather, setWeather] = useState<any>(null);
  const [location, setLocation] = useState(getRandomLocation());
  const [loading, setLoading] = useState(true);

  const fetchWeather = async (loc = location) => {
    setLoading(true);
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${loc.lat}&longitude=${loc.lon}&current_weather=true&hourly=temperature_2m`;
    const res = await fetch(url);
    const data = await res.json();
    setWeather(data.current_weather);
    setLocation(loc);
    setLoading(false);
  };

  useEffect(() => {
    fetchWeather();
    // eslint-disable-next-line
  }, []);

  const handleRandom = () => {
    const loc = getRandomLocation();
    fetchWeather(loc);
  };

  return (
    <main
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)",
        padding: 24,
      }}
    >
      <h1 style={{
        fontSize: 40,
        fontWeight: 700,
        marginBottom: 32,
        letterSpacing: 2,
        color: "#222",
        textShadow: "0 2px 8px #fff8",
      }}>
        <img src="/globe.svg" alt="globe" style={{ width: 48, verticalAlign: "middle", marginRight: 12 }} />
        随机天气展示
      </h1>
      <button
        onClick={handleRandom}
        style={{
          marginBottom: 32,
          padding: "12px 32px",
          borderRadius: 24,
          border: "none",
          background: "linear-gradient(90deg, #43cea2 0%, #185a9d 100%)",
          color: "#fff",
          fontWeight: 600,
          fontSize: 18,
          boxShadow: "0 2px 8px #0002",
          cursor: "pointer",
          transition: "background 0.2s, transform 0.1s",
        }}
        onMouseDown={e => (e.currentTarget.style.transform = "scale(0.96)")}
        onMouseUp={e => (e.currentTarget.style.transform = "scale(1)")}
        onMouseLeave={e => (e.currentTarget.style.transform = "scale(1)")}
      >
        换一个地方
      </button>
      {loading ? (
        <div style={{ fontSize: 22, color: "#888", marginTop: 32 }}>加载中...</div>
      ) : weather ? (
        <div
          style={{
            minWidth: 320,
            maxWidth: 400,
            background: "rgba(255,255,255,0.85)",
            borderRadius: 24,
            boxShadow: "0 4px 24px #0001",
            padding: 32,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 18,
          }}
        >
          <div style={{ fontSize: 28, fontWeight: 600, color: "#185a9d" }}>
            <img src="/window.svg" alt="city" style={{ width: 28, verticalAlign: "middle", marginRight: 8 }} />
            {location.name}
          </div>
          <div style={{ fontSize: 48, fontWeight: 700, color: "#43cea2", display: "flex", alignItems: "center" }}>
            <img src="/file.svg" alt="temp" style={{ width: 36, marginRight: 10 }} />
            {weather.temperature}°C
          </div>
          <div style={{ fontSize: 20, color: "#555" }}>
            风速：{weather.windspeed} km/h
          </div>
          <div style={{ fontSize: 18, color: "#888" }}>
            天气代码：{weather.weathercode}
          </div>
        </div>
      ) : (
        <div style={{ color: "#e57373", fontSize: 22, marginTop: 32 }}>获取天气失败</div>
      )}
    </main>
  );
}
