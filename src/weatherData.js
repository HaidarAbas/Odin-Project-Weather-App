const apiKey = "PQXYQRQPKQ8F3WBU23RD8MFBY";

let weatherData = {
	address: "",
	currentTemp: "",
	currentCondition: "",
	daysData: "",
};

function getWeatherData(location, unitType) {
	const locationURI = encodeURIComponent(location);

	const myUrl = `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${locationURI}/next7days?unitGroup=${unitType}&key=${apiKey}&contentType=json`;

	return fetch(myUrl)
		.then((response) => {
			if (!response.ok) {
				throw new Error(`HTTP error. Response code: ${response.status}`);
			}

			return response.json();
		})
		.then((data) => {
			weatherData.address = data.resolvedAddress;
			weatherData.currentTemp = data.currentConditions.temp;
			weatherData.currentCondition = data.currentConditions.conditions;
			weatherData.daysData = data.days;

			return weatherData;
		})
		.catch((error) => {
			console.error(error);
		});
}

export { getWeatherData };
