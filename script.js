let celsius = document.getElementById('Dcelsius');
let farenheit = document.getElementById('Farenheit');
let button = document.getElementById('convertButton');
let result = document.getElementById('outPut');

const convertTemperature = () => {

  let celsiusValue = celsius.value.trim();
  let farenheitValue = farenheit.value.trim();

  if(celsiusValue !== "" && farenheitValue !== "") {
      result.innerHTML = 'Please enter value in only one field';
      return;
  }
  if(celsiusValue === "" && farenheitValue === "") {
    result.innerHTML = 'Please enter value to convert'
    return;
  } 
  
  if(celsiusValue !== "") {
    let numCelsius =parseFloat(celsiusValue);
    if(isNaN(numCelsius)){
      result.innerHTML = 'Please enter a valid number';
      return;
    }else{
      let convertedFarenheit = (numCelsius * 9/5) + 32;
        result.innerHTML = `${numCelsius}°C is ${convertedFarenheit.toFixed(2)}°F`;
    }
  }

  if(farenheitValue !== "") {
    let numFarenheit = parseFloat(farenheitValue);
    if(isNaN(numFarenheit)){
      result.innerHTML = 'Please enter a valid number';
      return;

    } else{
      let convertedCelsius = (numFarenheit - 32) * 5/9;
      result.innerHTML = `${numFarenheit}°F is ${convertedCelsius.toFixed(2)}°C`;
      return;
    }
  }
}

button.addEventListener('click', convertTemperature);