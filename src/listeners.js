function locationListener(refObj, populateFunction) {
	document.getElementById("frmLocal").addEventListener("submit", (e) => {
		e.preventDefault();

		const inLocal = document.getElementById("inLocal");

		if (inLocal.value) {
			refObj.myLocation = inLocal.value;
			populateFunction();
			inLocal.value = "";
		} else {
			alert("Please enter a location");
		}
	});
}

function unitListener(refObj, populateFunction) {
	document.getElementById("selUnit").addEventListener("change", (e) => {
		if (e.currentTarget.value === "metric") {
			refObj.unit.type = "metric";
			refObj.unit.symbol = "°C";
		}

		if (e.currentTarget.value === "us") {
			refObj.unit.type = "us";
			refObj.unit.symbol = "°F";
		}

		populateFunction();
	});
}

export { locationListener, unitListener };
