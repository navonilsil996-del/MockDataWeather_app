// ---- State ----
let currentTempC = 24; 
let feelsLikeC = 26;
let isCelsius = true;

// ---- DOM Refs ----
const searchBtn = document.getElementById('searchBtn');
const cityInput = document.getElementById('cityInput');
const weatherCard = document.getElementById('weatherCard');
const forecastSection = document.getElementById('forecastSection');
const loader = document.getElementById('loader');

const celsiusBtn = document.getElementById('celsiusBtn');
const fahrenheitBtn = document.getElementById('fahrenheitBtn');

// ---- Event Listeners ----
searchBtn.addEventListener('click', () => {
    const city = cityInput.value.trim();
    if (!city) return alert("Please enter a city name");
    
    loader.classList.remove('hidden');
    
    // Simulate network delay
    setTimeout(() => {
        loader.classList.add('hidden');
        displayMockWeather(city);
    }, 600);
});

celsiusBtn.addEventListener('click', () => {
    if (!isCelsius) { isCelsius = true; updateUnits(); }
});

fahrenheitBtn.addEventListener('click', () => {
    if (isCelsius) { isCelsius = false; updateUnits(); }
});

// ---- Functions ----
function displayMockWeather(city) {
    document.getElementById('cityName').textContent = city.toUpperCase();
    document.getElementById('countryName').textContent = "SIMULATED DATA";
    document.getElementById('weatherDesc').textContent = "Partly Cloudy";
    document.getElementById('humidity').textContent = "45%";
    document.getElementById('windSpeed').textContent = "12 km/h";
    document.getElementById('pressure').textContent = "1012 hPa";
    document.getElementById('visibility').textContent = "10 km";
    document.getElementById('sunrise').textContent = "06:12 AM";
    document.getElementById('sunset').textContent = "07:45 PM";
    document.getElementById('weatherIconBig').textContent = "⛅";
    
    updateUnits();
    
    weatherCard.classList.remove('hidden');
    forecastSection.classList.remove('hidden');
    document.getElementById('lastUpdated').textContent = `Last updated: ${new Date().toLocaleTimeString()}`;
}

function updateUnits() {
    const tempDisplay = isCelsius ? currentTempC : Math.round((currentTempC * 9) / 5 + 32);
    const feelsDisplay = isCelsius ? feelsLikeC : Math.round((feelsLikeC * 9) / 5 + 32);
    const unit = isCelsius ? '°C' : '°F';

    document.getElementById('temperature').textContent = `${tempDisplay}${unit}`;
    document.getElementById('feelsLike').textContent = `${feelsDisplay}${unit}`;
    
    celsiusBtn.classList.toggle('active', isCelsius);
    fahrenheitBtn.classList.toggle('active', !isCelsius);
}