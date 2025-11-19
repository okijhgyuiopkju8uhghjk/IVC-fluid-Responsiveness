if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('/sw.js').then(function (registration) {
        console.log('Service Worker registered with scope:', registration.scope);
    }).catch(function (error) {
        console.log('Service Worker registration failed:', error);
    });
}

document.addEventListener('DOMContentLoaded', function () {
    const spontaneousRadio = document.getElementById('spontaneous');
    const positivePressureRadio = document.getElementById('positive-pressure');
    const spontaneousInputs = document.getElementById('spontaneous-inputs');
    const positivePressureInputs = document.getElementById('positive-pressure-inputs');
    const calculateBtn = document.getElementById('calculate-btn');
    const resultDiv = document.getElementById('result');
    const resultText = document.getElementById('result-text');

    spontaneousRadio.addEventListener('change', function () {
        if (this.checked) {
            spontaneousInputs.style.display = 'block';
            positivePressureInputs.style.display = 'none';
        }
    });

    positivePressureRadio.addEventListener('change', function () {
        if (this.checked) {
            spontaneousInputs.style.display = 'none';
            positivePressureInputs.style.display = 'block';
        }
    });

    calculateBtn.addEventListener('click', function () {
        resultDiv.style.display = 'none';
        let result = '';

        if (spontaneousRadio.checked) {
            const maxExpDiameter = parseFloat(document.getElementById('max-exp-diameter').value);
            const minInspDiameter = parseFloat(document.getElementById('min-insp-diameter').value);
            const ivcDiameter = parseFloat(document.getElementById('ivc-diameter').value);

            if (isNaN(maxExpDiameter) || isNaN(minInspDiameter) || isNaN(ivcDiameter)) {
                result = 'Please enter all values for spontaneous breathing.';
            } else {
                const ci = (maxExpDiameter - minInspDiameter) / maxExpDiameter;
                if (ci < 0.5 && ivcDiameter < 20) {
                    result = `Collapsibility Index (CI): ${ci.toFixed(2)}<br>Patient may be fluid responsive.`;
                } else {
                    result = `Collapsibility Index (CI): ${ci.toFixed(2)}<br>Patient is not likely to be fluid responsive.`;
                }
            }
        } else {
            const maxIvcDiameter = parseFloat(document.getElementById('max-ivc-diameter').value);
            const minIvcDiameter = parseFloat(document.getElementById('min-ivc-diameter').value);

            if (isNaN(maxIvcDiameter) || isNaN(minIvcDiameter)) {
                result = 'Please enter all values for positive pressure ventilation.';
            } else {
                const di = (maxIvcDiameter - minIvcDiameter) / maxIvcDiameter;
                if (di > 0.18) {
                    result = `Distensibility Index (DI): ${di.toFixed(2)}<br>Patient may be fluid responsive.`;
                } else {
                    result = `Distensibility Index (DI): ${di.toFixed(2)}<br>Patient is likely to be fluid responsive.`;
                }
            }
        }

        resultText.innerHTML = result;
        resultDiv.style.display = 'block';
    });
});
