function WeatherBackground({ condition }) {
  console.log("Condition received:", condition);

  if (condition === "Rain" || condition === "Drizzle") {
    const drops = Array.from({ length: 100 }, (_, i) => i);
    return (
      <div className="weather-bg">
        {drops.map((i) => (
          <div
            key={i}
            className="raindrop"
            style={{
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 2}s`,
              animationDuration: `${0.5 + Math.random() * 0.5}s`,
            }}
          />
        ))}
      </div>
    );
  }

  if (condition === "Thunderstorm") {
    const drops = Array.from({ length: 100 }, (_, i) => i);
    return (
      <div className="weather-bg thunderstorm">
        {drops.map((i) => (
          <div
            key={i}
            className="raindrop"
            style={{
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 2}s`,
              animationDuration: `${0.4 + Math.random() * 0.4}s`,
            }}
          />
        ))}
        <div className="lightning" />
      </div>
    );
  }

  if (condition === "Snow") {
    const flakes = Array.from({ length: 80 }, (_, i) => i);
    return (
      <div className="weather-bg">
        {flakes.map((i) => (
          <div
            key={i}
            className="snowflake"
            style={{
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${3 + Math.random() * 4}s`,
              fontSize: `${0.5 + Math.random() * 1}rem`,
            }}
          >
            ❄
          </div>
        ))}
      </div>
    );
  }

  if (condition === "Clear") {
    return (
      <div className="weather-bg">
        <div className="sun">
          <div className="sun-core" />
          {Array.from({ length: 12 }, (_, i) => (
            <div
              key={i}
              className="sun-ray"
              style={{ transform: `rotate(${i * 30}deg)` }}
            />
          ))}
        </div>
      </div>
    );
  }

  if (condition === "Clouds") {
    return (
      <div className="weather-bg">
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            className="cloud"
            style={{
              top: `${10 + i * 15}%`,
              animationDuration: `${20 + i * 10}s`,
              animationDelay: `${i * 4}s`,
              opacity: 0.6 - i * 0.1,
            }}
          >
            ☁
          </div>
        ))}
      </div>
    );
  }

  if (condition === "Mist" || condition === "Fog" || condition === "Haze") {
    return (
      <div className="weather-bg">
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            className="mist-layer"
            style={{
              top: `${20 + i * 20}%`,
              animationDelay: `${i * 2}s`,
            }}
          />
        ))}
      </div>
    );
  }

  return <div className="weather-bg" />;
}

export default WeatherBackground;
