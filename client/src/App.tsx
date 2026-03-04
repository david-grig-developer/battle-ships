import { useEffect, useState } from "react";

function App() {
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    // Благодаря прокси в vite.config.ts, мы пишем просто /api
    fetch("/api/status")
      .then((res) => res.json())
      .then((json) => setData(json))
      .catch((err) => console.error("Ошибка:", err));
  }, []);

  return (
    <div style={{ padding: "40px", fontFamily: "sans-serif" }}>
      <h1>MERN + TypeScript + Vite</h1>
      {data ? (
        <div
          style={{
            background: "#f0f0f0",
            padding: "20px",
            borderRadius: "8px",
          }}
        >
          <p>
            Статус сервера: <b>{data.status}</b>
          </p>
          <p>
            База данных: <b>{data.db}</b>
          </p>
          <p>
            Время ответа: <b>{data.time}</b>
          </p>
        </div>
      ) : (
        <p>Загрузка данных с сервера...</p>
      )}
    </div>
  );
}

export default App;
