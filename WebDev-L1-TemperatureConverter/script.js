
const form = document.getElementById("converterForm");
const temperature = document.getElementById("temperature");
const fromUnit = document.getElementById("fromUnit");
const toUnit = document.getElementById("toUnit");
const result = document.getElementById("result");
const error = document.getElementById("error");

form.noValidate = true;

form.addEventListener("submit", function (event) {
    event.preventDefault();

    error.textContent = "";
    result.textContent = "--";

    const value = temperature.valueAsNumber;
    const from = fromUnit.value;
    const to = toUnit.value;

    // Validate input
    if (temperature.value.trim() === "" || !Number.isFinite(value)) {
    error.textContent = "Please enter a valid temperature.";
    return;
}
    // Check absolute zero
    if (
        (from === "celsius" && value < -273.15) ||
        (from === "fahrenheit" && value < -459.67) ||
        (from === "kelvin" && value < 0)
    ) {
        error.textContent = "Temperature cannot be below absolute zero.";
        return;
    }

    // Convert input to Celsius
    let celsius;

    if (from === "celsius") {
        celsius = value;
    } else if (from === "fahrenheit") {
        celsius = (value - 32) / 1.8;
    } else {
        celsius = value - 273.15;
    }

    // Convert Celsius to selected unit
    let converted;
    let symbol;

    if (to === "celsius") {
        converted = celsius;
        symbol = "°C";
    } else if (to === "fahrenheit") {
        converted = celsius * 1.8 + 32;
        symbol = "°F";
    } else {
        converted = celsius + 273.15;
        symbol = "K";
    }

    if (!Number.isFinite(converted)) {
        error.textContent = "Temperature value is too large.";
        return;
    }

    // Display result
    result.textContent =
        Number(converted.toFixed(2)) + " " + symbol;
});

// Reset converter
form.addEventListener("reset", function () {
    result.textContent = "--";
    error.textContent = "";
});
