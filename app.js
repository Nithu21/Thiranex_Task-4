const apiKey = "YOUR_API_KEY";

const searchBtn = document.getElementById("searchBtn");

searchBtn.addEventListener("click", () => {
    const city = document.getElementById("cityInput").value;

    if(city !== ""){
        getWeather(city);
    }
});

async function getWeather(city){

    const url =
    `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    try{

        const response = await fetch(url);

        if(!response.ok){
            throw new Error("City not found");
        }

        const data = await response.json();

        displayWeather(data);

    }catch(error){

        document.getElementById("errorMessage").innerText =
        error.message;

    }
}

function displayWeather(data){

    document.getElementById("errorMessage").innerText = "";

    document.getElementById("cityName").innerText =
    data.name;

    document.getElementById("temp").innerText =
    data.main.temp;

    document.getElementById("humidity").innerText =
    data.main.humidity;

    document.getElementById("wind").innerText =
    data.wind.speed;

    document.getElementById("condition").innerText =
    data.weather[0].description;
}