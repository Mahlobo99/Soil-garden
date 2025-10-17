async function generateWeatherTip() {
  const weatherTip = document.getElementById('weatherTip');
  weatherTip.innerText = '🌍 Detecting your location...';

  navigator.geolocation.getCurrentPosition(async (position) => {
    const lat = position.coords.latitude;
    const lon = position.coords.longitude;

    weatherTip.innerText = '🌦️ Fetching weather data...';

    try {
      const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&daily=temperature_2m_max,precipitation_sum,windspeed_10m_max&timezone=auto`;
      const response = await fetch(weatherUrl);
      const data = await response.json();

      const rain = data.daily.precipitation_sum[0];
      const temp = data.daily.temperature_2m_max[0];
      const wind = data.daily.windspeed_10m_max[0];

      let advice = "🌿 Here's your tip:\n";

      if (rain > 10) {
        advice += "💧 Heavy rain expected — reduce irrigation and check drainage.\n";
      } else if (rain > 2) {
        advice += "🌦️ Light rain coming — you can reduce watering slightly.\n";
      } else {
        advice += "☀️ Dry weather — maintain or increase irrigation.\n";
      }

      if (temp > 30) {
        advice += "🔥 High temperatures — water early morning or late afternoon.\n";
      }

      if (wind > 20) {
        advice += "💨 Strong winds — protect young plants and secure tunnels.\n";
      }

      weatherTip.innerText = advice;
    } catch (error) {
      console.error(error);
      weatherTip.innerText = '⚠️ Could not fetch weather data.';
    }
  }, () => {
    weatherTip.innerText = '⚠️ Location access denied.';
  });
}