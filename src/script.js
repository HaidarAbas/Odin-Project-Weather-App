import "./styles.css"
import { locationListener, unitListener } from "./listeners.js";
import { getWeatherData } from "./weatherData.js";

const longLatRegex = /^[^a-zA-z]*$/g;

let refrenceData = {
	myLocation: "new york city, ny, usa",
	unit: { type: "metric", symbol: "°C" },
};

function shortenAddress(address) {
	if (longLatRegex.test(address)) {
		return address;
	}

	return address.split(",")[0];
}

function setForecastData(weatherData) {
	const dates = document.getElementsByClassName("weather-date");
	const descs = document.getElementsByClassName("weather-desc");
	const imgs = document.getElementsByClassName("weather-img");
	const tempMinMax = document.getElementsByClassName("weather-minmax");

	for (let i = 0; i < 7; i++) {
		import(`./weather_icons/2nd_Set-Color/${weatherData.daysData[i].icon}.svg`)
			.then((mod) => {
				imgs[i].src = mod.default;
			});
		dates[i].textContent = weatherData.daysData[i].datetime;
		descs[i].textContent = weatherData.daysData[i].conditions;
		imgs[i].alt = weatherData.daysData[i].icon;
		tempMinMax[i].textContent =
			`${weatherData.daysData[i].tempmin + refrenceData.unit.symbol} / ${weatherData.daysData[i].tempmax + refrenceData.unit.symbol}`;
	}
}

function populatePageWithData() {
	getWeatherData(refrenceData.myLocation, refrenceData.unit.type)
		.then((wd) => {
			document.getElementById("weatherCurrentBlurb").textContent =
				`Current weather in ${shortenAddress(wd.address)} is:`;

			document.getElementById("weatherCurrentDesc").textContent =
				`${wd.currentTemp}${refrenceData.unit.symbol} with ${wd.currentCondition} conditions`;

			setForecastData(wd);
		})
		.catch((error) => {
			console.error(error);
		});
}

populatePageWithData();
locationListener(refrenceData, populatePageWithData);
unitListener(refrenceData, populatePageWithData);
