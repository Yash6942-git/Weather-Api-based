async function getWeather(){

    let city = document.getElementById("city").value;

    let loader = document.getElementById("loader");
    loader.style.display="block";

    try{

        let response =
        await fetch(`https://wttr.in/${city}?format=j1`);

        let data = await response.json();

        loader.style.display="none";

        document.getElementById("cityName").innerHTML =
        city.toUpperCase();

        document.getElementById("temp").innerHTML =
        "🌡 Temperature : "
        + data.current_condition[0].temp_C
        + " °C";

        document.getElementById("condition").innerHTML =
        "☁ Condition : "
        + data.current_condition[0]
        .weatherDesc[0].value;

        document.getElementById("humidity").innerHTML =
        "💧 Humidity : "
        + data.current_condition[0].humidity
        + "%";

        document.getElementById("wind").innerHTML =
        "🌬 Wind Speed : "
        + data.current_condition[0].windspeedKmph
        + " km/h";

        let weatherText =
        data.current_condition[0]
        .weatherDesc[0].value.toLowerCase();

        let icon="";

        if(weatherText.includes("sun"))
            icon="☀️";
        else if(weatherText.includes("cloud"))
            icon="☁️";
        else if(weatherText.includes("rain"))
            icon="🌧️";
        else
            icon="🌤️";

        document.getElementById("icon").outerHTML =
        `<h1 id="icon">${icon}</h1>`;

        showForecast(data.weather);

    }

    catch(error){
        loader.style.display="none";
        alert("City Not Found");
    }
}

function showForecast(weather){

    let forecast =
    document.getElementById("forecast");

    forecast.innerHTML="";

    weather.forEach(day=>{

        forecast.innerHTML +=

        `<div class="forecast-card">

        <h4>${day.date}</h4>

        <p>Max : ${day.maxtempC}°C</p>

        <p>Min : ${day.mintempC}°C</p>

        </div>`;
    });
}

function toggleTheme(){

    document.body.classList.toggle("dark");
}