// Written with jQuery
const url = 'https://api.openweathermap.org/data/2.5/weather';
const apiKey = '';

$(document).ready(function () {
    weatherFn('Orlando');
});



function weatherShowFn(data) {
    $('#city-name').text(data.name);
    $('#date').text(moment().
        format('MMMM Do YYYY, h:mm:ss a'));
    $('#temperature').
        html(`${Math.round(data.main.temp)}°F`);
    $('#description').
        text(data.weather[0].description);
    $('#wind-speed').
        html(`Wind Speed: ${data.wind.speed} mi`);
    $('#weather-icon').
        attr('src', `https://openweathermap.org/payload/api/media/file/${data.weather[0].icon}.png`);
    $('#city-input-btn').on('click', function () {
        let cityName = $('#city-input').val();
        if (cityName) {
            weatherFn(cityName);
        } else {
            alert("Please enter a city name.");
        }
    });

    $('#weather-info').fadeIn();
}

async function weatherFn(cName) {
    const temp =
        `${url}?q=${cName}&appid=${apiKey}&units=imperial`;
    try {
        const res = await fetch(temp);
        const data = await res.json();
        if (res.ok) {
            weatherShowFn(data);
            console.log(data);
        } else {
            alert('City not found. Please try again.');
        }
    } catch (error) {
        console.error('Error fetching weather data:', error);
    }
}