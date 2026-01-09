const incomeSlider = document.getElementById("income");
const essentialSlider = document.getElementById("essential");
const discretionarySlider = document.getElementById("discretionary");

const incomeValue = document.getElementById("incomeValue");
const essentialValue = document.getElementById("essentialValue");
const discretionaryValue = document.getElementById("discretionaryValue");

function updateDisplay() {
    incomeValue.innerText = `₹${Number(incomeSlider.value).toLocaleString()} per month`;
    essentialValue.innerText = `${essentialSlider.value}% of income`;
    discretionaryValue.innerText = `${discretionarySlider.value}% of income`;
}

incomeSlider.oninput = updateDisplay;
essentialSlider.oninput = updateDisplay;
discretionarySlider.oninput = updateDisplay;

updateDisplay();

function calculateSIP() {
    const income = Number(incomeSlider.value);

    const essentialRatio = Number(essentialSlider.value) / 100;
    const discretionaryRatio = Number(discretionarySlider.value) / 100;

    const bufferPenalty = Number(document.getElementById("buffer").value);
    const riskMultiplier = Number(document.getElementById("risk").value);
    const sacrificeBonus = Number(document.getElementById("sacrifice").value);

    const essentialExpenses = income * essentialRatio;
    const discretionaryExpenses = income * discretionaryRatio;

    let monthlySurplus = income - essentialExpenses - discretionaryExpenses;
    if (monthlySurplus < 0) monthlySurplus = 0;

    let investable = monthlySurplus * riskMultiplier;
    investable = investable * (1 - bufferPenalty);

    let lower = investable * 0.30;
    let mid = investable * 0.45;
    let upper = investable * Math.min(0.65 + sacrificeBonus, 0.80);

    const incomeCap = income * 0.30;
    if (upper > incomeCap) upper = incomeCap;

    lower = Math.max(lower, 1000);
    mid = Math.max(mid, lower);
    upper = Math.max(upper, mid);

    lower = Math.round(lower / 500) * 500;
    mid = Math.round(mid / 500) * 500;
    upper = Math.round(upper / 500) * 500;

    document.getElementById("sipRange").innerHTML =
        `₹${lower.toLocaleString()} – ₹${upper.toLocaleString()}
         <small>Balanced (designed for long-term consistency): ₹${mid.toLocaleString()}</small>`;

    document.getElementById("results").style.display = "block";
}
