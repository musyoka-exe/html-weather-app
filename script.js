const form = document.getElementById('weather-form');
const cityInput = document.getElementById('city-input');
const resultDiv = document.getElementById('weather-result');
const apiKey = 'your_api_key_here'; // Replace with your OpenWeatherMap API key
const temperature = document.getElementById('temperature');
const description = document.getElementById('description');
const weatherIcon = document.getElementById('weather-icon');

//Forms refresh the page by default — we stop that.
form.addEventListener('submit', function (event) {
    event.preventDefault();

    const city = cityInput.value.trim();

    if (city === '') {
        resultDiv.textContent = 'Please enter a city name.';
        return;
    }

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
    fetch(url)
        .then(function (response) {
            return response.json();
        })
        .then(function (data) {
            temperature.textContent = `Temperature: ${data.main.temp} °C`;
            description.textContent = `Description: ${data.weather[0].description}`;
            cityName.textContent = `Weather in ${data.name}`;

            const iconCode = data.weather[0].icon;
            const iconUrl = `http://openweathermap.org/img/w/${iconCode}.png`;
            weatherIcon.src = iconUrl;
        })
        .catch(function (error) {
            resultDiv.textContent = 'Error fetching weather data.';
            console.error('Error:', error);
        });
    cityInput.value = '';
});


