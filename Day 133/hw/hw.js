    const weatherData = [
      {
        city: "Tbilisi",
        temperature: 22,
        humidity: 55,
        windSpeed: 3.5,
        weatherMain: "Clouds",
        weatherDescription: "scattered clouds",
        weatherIcon: "03d"
      },
      {
        city: "Batumi",
        temperature: 25,
        humidity: 60,
        windSpeed: 4.2,
        weatherMain: "Clear",
        weatherDescription: "clear sky",
        weatherIcon: "01d"
      },
      {
        city: "Kutaisi",
        temperature: 20,
        humidity: 50,
        windSpeed: 2.8,
        weatherMain: "Rain",
        weatherDescription: "light rain",
        weatherIcon: "10d"
      },
      {
        city: "Rustavi",
        temperature: 23,
        humidity: 58,
        windSpeed: 3.0,
        weatherMain: "Clouds",
        weatherDescription: "broken clouds",
        weatherIcon: "04d"
      },
      {
        city: "Gori",
        temperature: 21,
        humidity: 52,
        windSpeed: 3.1,
        weatherMain: "Fog",
        weatherDescription: "foggy",
        weatherIcon: "50d"
      }
    ];

    function getWeather() {
      const cityInput = document.getElementById("cityInput").value.trim();
      const resultDiv = document.getElementById("result");

      // ვეძებთ ქალაქს (case-insensitive)
      const cityWeather = weatherData.find(item => 
        item.city.toLowerCase() === cityInput.toLowerCase()
      );

      if (cityWeather) {
        resultDiv.innerHTML = `
          <div class="weather-box">
            <h2>${cityWeather.city}</h2>
            <p><strong>ტემპერატურა:</strong> ${cityWeather.temperature} °C</p>
            <p><strong>ტენიანობა:</strong> ${cityWeather.humidity} %</p>
            <p><strong>ქარის სიჩქარე:</strong> ${cityWeather.windSpeed} m/s</p>
            <p><strong>ამინდი:</strong> ${cityWeather.weatherMain}</p>
            <p><strong>აღწერა:</strong> ${cityWeather.weatherDescription}</p>
          </div>
        `;
      } else {
        resultDiv.innerHTML = `<p style="color:red;">ქალაქი ვერ მოიძებნა ❌</p>`;
      }
    }