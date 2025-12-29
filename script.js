let temperature = document.getElementById("temperatureInput")
let temperatureTypeButton = document.getElementById("temperatureTypeButton");
let temperatureType = document.getElementById("temperatureType");
let result = document.getElementById("result");
let convertButton = document.getElementById("convertButton");

temperatureType.textContent = "Celsius to Fahrenheit";

function convertToFahrenheit(celc){
	return ((celc*9/5) + 32);
}

function convertToCelsius(fahr){
	return ((fahr - 32)*5/9);
}


temperatureTypeButton.onclick = function(){
	switch(temperatureType.textContent){
		case "Celsius to Fahrenheit":
			temperatureType.textContent = "Fahrenheit to Celsius";
			break;
		case "Fahrenheit to Celsius":
			temperatureType.textContent = "Celsius to Fahrenheit";
			break;
		default:
			break;
	}
}

function calculateConversion(temperatureType, temperatureValue){
	if(temperatureType.textContent == "Fahrenheit to Celsius"){
		result.textContent = temperatureValue + "F in Celsius is: " + convertToCelsius(temperatureValue).toFixed(2) + " degrees.";
	}else if(temperatureType.textContent == "Celsius to Fahrenheit"){
		result.textContent = temperatureValue + "C in Fahrenheit is: " + convertToFahrenheit(temperatureValue).toFixed(2) + " degrees.";
	}else{
		result.textContent = "Temperature type is not valid.";
	}
}

convertButton.onclick = function(){
	let temperatureValue = Number(temperature.value);

	if(Number.isNaN(temperatureValue) || temperature.value.trim() === ""){
	result.textContent = "Please enter a number value.";
	return;
	}
	calculateConversion(temperatureType, temperatureValue);
}
