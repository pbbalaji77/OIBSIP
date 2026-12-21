// ==========================================================
// DOM Element References
// Grab references to the HTML elements we need to read/update.
// ==========================================================
const form = document.getElementById("converter-form");
const temperatureInput = document.getElementById("temperature-input");
const unitSelect = document.getElementById("unit-select");
const errorMessage = document.getElementById("error-message");
const resultArea = document.getElementById("result-area");

// ==========================================================
// Constants
// Absolute zero limits and labels for each temperature scale.
// ==========================================================
const ABSOLUTE_ZERO = {
  C: -273.15,
  F: -459.67,
  K: 0,
};

const UNIT_INFO = {
  C: { name: "Celsius", symbol: "°C" },
  F: { name: "Fahrenheit", symbol: "°F" },
  K: { name: "Kelvin", symbol: "K" },
};

// Matches valid decimal numbers (including optional sign and scientific notation),
// while rejecting mixed strings like "12abc", hex values like "0x10", or spaces inside numbers.
const VALID_NUMBER_PATTERN = /^[+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?$/i;

// ==========================================================
// Helper Functions
// ==========================================================

/**
 * Formats a number to 2 decimal places and avoids displaying "-0.00".
 * @param {number} value - The numeric temperature to format.
 * @returns {string} Formatted string with exactly 2 decimal places.
 */
function formatTemperature(value) {
  const fixed = value.toFixed(2);
  // Floating-point math can occasionally produce "-0.00"; normalize it to "0.00".
  return fixed === "-0.00" ? "0.00" : fixed;
}

/**
 * Displays a validation error and clears any previous results.
 * @param {string} message - Friendly message explaining the problem.
 */
function showError(message) {
  // Remove old results so stale values are never left beside an error.
  resultArea.innerHTML = "";
  resultArea.classList.remove("is-visible");

  // Clear and re-set text so screen readers announce repeated errors reliably.
  errorMessage.textContent = "";
  errorMessage.classList.add("is-visible");
  errorMessage.textContent = message;

  // Mark the input as invalid for assistive technologies and error styling.
  temperatureInput.setAttribute("aria-invalid", "true");
}

/**
 * Clears any visible error message and resets the input's invalid state.
 */
function clearError() {
  errorMessage.textContent = "";
  errorMessage.classList.remove("is-visible");
  temperatureInput.removeAttribute("aria-invalid");
}

/**
 * Validates the user's trimmed text input against number and absolute-zero rules.
 * @param {string} rawText - Raw string from the text input.
 * @param {string} unit - Selected unit key ("C", "F", or "K").
 * @returns {{ valid: boolean, value?: number, error?: string }} Validation result.
 */
function validateInput(rawText, unit) {
  // Remove leading and trailing spaces first.
  const trimmed = rawText.trim();

  // Reject empty or whitespace-only entries.
  if (trimmed === "") {
    return {
      valid: false,
      error: "Please enter a temperature value before converting.",
    };
  }

  // Convert a Unicode minus sign (−) to a standard hyphen (-) so pasted values work.
  const normalized = trimmed.replace(/\u2212/g, "-");

  // Reject non-numeric strings (e.g. "12abc", "abc", "Infinity", "NaN").
  if (!VALID_NUMBER_PATTERN.test(normalized)) {
    return {
      valid: false,
      error: `"${trimmed}" is not a valid number. Enter digits with an optional minus sign or decimal point (for example: 25, -40, or 98.6).`,
    };
  }

  const numericValue = Number(normalized);

  // Reject values that overflow JavaScript's finite number range (e.g. "1e309").
  if (!Number.isFinite(numericValue)) {
    return {
      valid: false,
      error: "That number is too large to convert. Please enter a finite value.",
    };
  }

  // Reject temperatures strictly below absolute zero (exactly absolute zero is valid).
  const minAllowed = ABSOLUTE_ZERO[unit];
  if (numericValue < minAllowed) {
    const symbol = UNIT_INFO[unit].symbol;
    const minFormatted = minAllowed === 0 ? "0" : minAllowed.toFixed(2);
    const displayMin = unit === "K" ? `${minFormatted} ${symbol}` : `−${minFormatted.slice(1)} ${symbol}`;
    return {
      valid: false,
      error: `Temperature cannot be below absolute zero (${displayMin}).`,
    };
  }

  return { valid: true, value: numericValue };
}

/**
 * Converts a valid temperature in the given unit to all three scales.
 * Formulas used:
 *   F = C × 9/5 + 32
 *   C = (F − 32) × 5/9
 *   K = C + 273.15
 * @param {number} value - Valid numeric temperature.
 * @param {string} fromUnit - Source unit key ("C", "F", or "K").
 * @returns {{ C: number, F: number, K: number }} Converted temperatures.
 */
function convertTemperature(value, fromUnit) {
  let celsius;

  // Step 1: Convert the input value to Celsius as the common reference scale.
  if (fromUnit === "C") {
    celsius = value;
  } else if (fromUnit === "F") {
    celsius = (value - 32) * (5 / 9);
  } else {
    celsius = value - 273.15;
  }

  // Step 2: Calculate Fahrenheit and Kelvin from Celsius.
  const fahrenheit = celsius * (9 / 5) + 32;
  const kelvin = celsius + 273.15;

  return { C: celsius, F: fahrenheit, K: kelvin };
}

/**
 * Renders all three converted temperature values inside the result area.
 * Uses DOM methods instead of innerHTML for safety and clarity.
 * @param {{ C: number, F: number, K: number }} results - Converted temperatures.
 * @param {string} sourceUnit - The unit selected by the user.
 * @param {number} inputValue - The original validated numeric value.
 */
function renderResults(results, sourceUnit, inputValue) {
  resultArea.innerHTML = "";

  const heading = document.createElement("p");
  heading.className = "result-heading";
  heading.textContent = `Converted from ${formatTemperature(inputValue)} ${UNIT_INFO[sourceUnit].symbol}`;
  resultArea.appendChild(heading);

  const list = document.createElement("ul");
  list.className = "result-list";

  // Display all three units in a consistent order: °C, °F, K.
  ["C", "F", "K"].forEach((unitKey) => {
    const info = UNIT_INFO[unitKey];

    const listItem = document.createElement("li");
    listItem.className = "result-item";
    if (unitKey === sourceUnit) {
      listItem.classList.add("is-source");
    }

    const labelGroup = document.createElement("div");
    labelGroup.className = "result-label-group";

    const unitName = document.createElement("span");
    unitName.className = "result-unit-name";
    unitName.textContent = `${info.name} (${info.symbol})`;
    labelGroup.appendChild(unitName);

    if (unitKey === sourceUnit) {
      const sourceTag = document.createElement("span");
      sourceTag.className = "result-source-tag";
      sourceTag.textContent = "Input unit";
      labelGroup.appendChild(sourceTag);
    }

    const valueSpan = document.createElement("span");
    valueSpan.className = "result-value";
    valueSpan.textContent = `${formatTemperature(results[unitKey])} ${info.symbol}`;

    listItem.appendChild(labelGroup);
    listItem.appendChild(valueSpan);
    list.appendChild(listItem);
  });

  resultArea.appendChild(list);
  resultArea.classList.add("is-visible");
}

// ==========================================================
// Form Submission Handler
// Runs when the user clicks Convert or presses the Enter key.
// ==========================================================
function handleFormSubmit(event) {
  // Prevent the browser from reloading the page on submit.
  event.preventDefault();

  const selectedUnit = unitSelect.value;
  const validation = validateInput(temperatureInput.value, selectedUnit);

  if (!validation.valid) {
    showError(validation.error);
    return;
  }

  const converted = convertTemperature(validation.value, selectedUnit);

  // Guard against overflow during conversion (for example, 1e308 °C to °F).
  if (
    !Number.isFinite(converted.C) ||
    !Number.isFinite(converted.F) ||
    !Number.isFinite(converted.K)
  ) {
    showError("The converted temperature is too large to display. Please enter a smaller finite value.");
    return;
  }

  // Clear any old error before showing the new results.
  clearError();
  renderResults(converted, selectedUnit, validation.value);
}

// Listen for form submission (covers both button click and pressing Enter).
form.addEventListener("submit", handleFormSubmit);
