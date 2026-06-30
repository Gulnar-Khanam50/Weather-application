async function getWeather() {
    const city = document.getElementById('cityInput').value;
    const apiKey = `a450923cb8fee26b2f70e6567b05238b`;
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    try {
        const response = await fetch(url);
        if (!response.ok) throw new Error("City not found");

        const data = await response.json();
        const iconCode = data.weather[0].icon;
        const iconUrl = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;

        const weatherInfo = `<p><strong>City:</strong>${data.name}</p>
        <p><strong>Tempreture:</strong> ${data.main.temp}°C</p>
        <p><strong>Weather:</strong>${data.weather[0].main}</p>
        <p><strong>Humidity:</strong>${data.main.humidity}%</p>
        <img src="${iconUrl}" alt= "Weather Icon">`;

        
        document.getElementById('weatherResult').innerHTML = weatherInfo;
    } catch (error){
        document.getElementById('weatherResult').innerHTML = `<p style= "color:red;">${error.message}</p>`;
    }

    }
