// Weather Dashboard using async / await

const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const result = document.getElementById("result");

async function getWeather() {

    const city = cityInput.value.trim();

    if (city === "") {

        result.innerHTML = "Please enter a city name.";
        return;
    }

    try {

        const url =
            `https://wttr.in/${city}?format=j1`;

        const response = await fetch(url);

        if (!response.ok) {

            throw new Error("Network Error");
        }

        const data = await response.json();

        const current = data.current_condition[0];

        result.innerHTML = `
            <h2>${city}</h2>

            <p>Temperature: ${current.temp_C} °C</p>

            <p>Humidity: ${current.humidity}%</p>

            <p>Wind Speed: ${current.windspeedKmph} km/h</p>
        `;

    } catch (error) {

        result.innerHTML =
            "Unable to fetch weather data.";
    }
}

searchBtn.addEventListener(
    "click",
    getWeather
);
