const url = "https://api.open-meteo.com/v1/forecast" +
  "?latitude=14.6&longitude=121.0" +
  "&current=temperature_2m,relative_humidity_2m";

const getWeather = async () => {
  try {
    const res = await fetch(url);
    if (!res.ok) {
      throw new Error(`Server responded with status ${res.status}`);
    }
    const data = await res.json();
    const { temperature_2m, relative_humidity_2m } = data.current;
    console.log(`Manila right now: ${temperature_2m}°C, ${relative_humidity_2m}% humidity`);
  } catch (err) {
    console.log("Sorry, we couldn't get the weather right now. Please check your internet connection and try again.");
    console.log(`(Details: ${err.message})`);
  }
};

getWeather();
