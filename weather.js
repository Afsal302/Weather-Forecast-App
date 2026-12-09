async function getWeather() {

    let city = document.getElementById("city").value;

    try {

        let response = await fetch(
            `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1`
        );

        let location = await response.json();

        if (!location.results) {
            throw new Error("City not found!");
        }

        let latitude = location.results[0].latitude;
        let longitude = location.results[0].longitude;
        let cityName = location.results[0].name;

        let weatherResponse = await fetch(
            `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,weather_code`
        );

        let data = await weatherResponse.json();

        let temperature = data.current.temperature_2m;
        let code = data.current.weather_code;

        let condition = "";

        if (code === 0) {
            condition = "Clear Sky";
        }
        else if (code === 1) {
            condition = "Mainly Clear";
        }
        else if (code === 2) {
            condition = "Partly Cloudy";
        }
        else if (code === 3) {
            condition = "Cloudy";
        }
        else if (code === 45 || code === 48) {
            condition = "Foggy";
        }
        else if (code >= 51 && code <= 67) {
            condition = "Rainy";
        }
        else if (code >= 71 && code <= 77) {
            condition = "Snowy";
        }
        else if (code >= 80 && code <= 82) {
            condition = "Rain Showers";
        }
        else if (code >= 95) {
            condition = "Thunderstorm";
        }
        else {
            condition = "Unknown Condition";
        }


        document.getElementById("result").innerHTML = `
            <h2>${cityName}</h2>
            <p>Temperature: ${temperature}°C</p>
            <p>Weather Condition: ${condition}</p>
        `;
        result.classList.remove("show");

        void result.offsetWidth;

        result.classList.add("show");
    }
    catch (error) {
        document.getElementById("result").innerHTML = error.message;
    }
}