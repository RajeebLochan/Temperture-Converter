// Absolute zero: nothing can be colder than this.
const ABSOLUTE_ZERO_C = -273.15;
const ABSOLUTE_ZERO_F = -459.67;

function showMessage(text) {
  document.getElementById("message").textContent = text;
}

// Returns the number typed in the field, or null (after showing a message)
// when the field is empty, not a number, or below absolute zero.
function readTemperature(input, unitName, minimum) {
  const raw = input.value.trim();
  const value = Number(raw);
  if (raw === "" || !Number.isFinite(value)) {
    showMessage("Please enter a " + unitName + " temperature.");
    return null;
  }
  if (value < minimum) {
    showMessage(unitName + " cannot be below absolute zero (" + minimum + ").");
    return null;
  }
  showMessage("");
  return value;
}

function convertCelsiusToFahrenheit() {
  const celsiusInput = document.getElementById("celsius");
  const fahrenheitInput = document.getElementById("fahrenheit");
  const celsius = readTemperature(celsiusInput, "Celsius", ABSOLUTE_ZERO_C);
  if (celsius === null) {
    return;
  }
  const fahrenheit = (celsius * 9) / 5 + 32;
  fahrenheitInput.value = fahrenheit.toFixed(2);
}

function convertFahrenheitToCelsius() {
  const celsiusInput = document.getElementById("celsius");
  const fahrenheitInput = document.getElementById("fahrenheit");
  const fahrenheit = readTemperature(fahrenheitInput, "Fahrenheit", ABSOLUTE_ZERO_F);
  if (fahrenheit === null) {
    return;
  }
  const celsius = ((fahrenheit - 32) * 5) / 9;
  celsiusInput.value = celsius.toFixed(2);
}
