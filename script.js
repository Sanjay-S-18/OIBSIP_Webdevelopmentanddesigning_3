document.addEventListener('DOMContentLoaded', () => {
    const tempInput = document.getElementById('temperature');
    const fromUnitSelect = document.getElementById('from-unit');
    const toUnitSelect = document.getElementById('to-unit');
    const convertBtn = document.getElementById('convert-btn');
    const resultValue = document.getElementById('result-value');
    const resultFormula = document.getElementById('result-formula');
    const resultContainer = document.getElementById('result-container');
    const inputContainer = tempInput.parentElement;
    const swapIcon = document.querySelector('.swap-icon');

    // Formulas
    const conversionFormulas = {
        'celsius-fahrenheit': (c) => ({ value: (c * 9 / 5) + 32, formula: `(${c}°C × 9/5) + 32 = ${((c * 9 / 5) + 32).toFixed(2)}°F` }),
        'celsius-kelvin': (c) => ({ value: c + 273.15, formula: `${c}°C + 273.15 = ${(c + 273.15).toFixed(2)}K` }),
        'fahrenheit-celsius': (f) => ({ value: (f - 32) * 5 / 9, formula: `(${f}°F - 32) × 5/9 = ${((f - 32) * 5 / 9).toFixed(2)}°C` }),
        'fahrenheit-kelvin': (f) => ({ value: (f - 32) * 5 / 9 + 273.15, formula: `(${f}°F - 32) × 5/9 + 273.15 = ${((f - 32) * 5 / 9 + 273.15).toFixed(2)}K` }),
        'kelvin-celsius': (k) => ({ value: k - 273.15, formula: `${k}K - 273.15 = ${(k - 273.15).toFixed(2)}°C` }),
        'kelvin-fahrenheit': (k) => ({ value: (k - 273.15) * 9 / 5 + 32, formula: `(${k}K - 273.15) × 9/5 + 32 = ${((k - 273.15) * 9 / 5 + 32).toFixed(2)}°F` })
    };

    const formatUnit = {
        'celsius': '°C',
        'fahrenheit': '°F',
        'kelvin': 'K'
    };

    // Swap functionality
    swapIcon.addEventListener('click', () => {
        const temp = fromUnitSelect.value;
        fromUnitSelect.value = toUnitSelect.value;
        toUnitSelect.value = temp;
        // Optional: auto-convert on swap if valid input exists
        if (tempInput.value !== '' && !isNaN(tempInput.value)) {
            convertBtn.click();
        }
    });

    // Remove error on input change
    tempInput.addEventListener('input', () => {
        inputContainer.classList.remove('input-error');
    });

    // Handle Enter key
    tempInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            convertBtn.click();
        }
    });

    // Convert Logic
    convertBtn.addEventListener('click', () => {
        const val = tempInput.value;

        // Validation
        if (val === '' || isNaN(val)) {
            inputContainer.classList.add('input-error');
            return;
        }

        const numVal = parseFloat(val);
        const fromUnit = fromUnitSelect.value;
        const toUnit = toUnitSelect.value;

        // Reset animation
        resultContainer.classList.remove('active');
        void resultContainer.offsetWidth; // trigger reflow

        let targetValue = 0;
        let formulaText = '';

        if (fromUnit === toUnit) {
            targetValue = numVal;
            formulaText = `Same unit conversion`;
        } else {
            const conversionKey = `${fromUnit}-${toUnit}`;
            const result = conversionFormulas[conversionKey](numVal);
            targetValue = result.value;
            formulaText = result.formula;
        }

        // Prevent physical impossibilities (Absolute zero)
        if ((toUnit === 'kelvin' && targetValue < 0) ||
            (fromUnit === 'celsius' && numVal < -273.15) ||
            (fromUnit === 'fahrenheit' && numVal < -459.67) ||
            (fromUnit === 'kelvin' && numVal < 0)) {
            formulaText = "Note: Physically impossible (Below Absolute Zero)";
        }

        // Output formatting: round to 2 decimals if not integer
        const formattedValue = Number.isInteger(targetValue) ? targetValue : parseFloat(targetValue.toFixed(2));

        resultValue.innerHTML = `${formattedValue}<span style="font-size: 24px; margin-left: 4px; color: var(--accent-1)">${formatUnit[toUnit]}</span>`;
        resultFormula.textContent = formulaText;

        // Add active class for animation/styling
        resultContainer.classList.add('active');
    });
});
