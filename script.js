
const destination = document.getElementById("destination");
const days = document.querySelector("#days");
const people = document.getElementById("people");
const comfort = document.getElementById("comfort");
const budget = document.getElementById("budget");

const calculateBtn = document.getElementById("calculateBtn");
const resetBtn = document.getElementById("resetBtn");
const theme = document.getElementById("theme");

const result = document.querySelector("#result");
const budgetValue = document.getElementById("budgetValue");
const budgetHint = document.getElementById("budgetHint");
const destinationInfo = document.getElementById("destinationInfo");
const progressBar = document.getElementById("progressBar");


function getDayPrice(city) {
    if (city === "almaty") {
        return 18000;
    } else if (city === "astana") {
        return 22000;
    } else if (city === "burabay") {
        return 15000;
    } else {
        return 17000;
    }
}


function getComfortCoefficient(type) {
    if (type === "economy") {
        return 1;
    } else if (type === "comfort") {
        return 1.5;
    } else {
        return 2;
    }
}


function calculateTrip() {
    const city = destination.value;
    const dayCount = Number(days.value);
    const peopleCount = Number(people.value);
    const money = Number(budget.value);

    const price = getDayPrice(city);
    const coefficient = getComfortCoefficient(comfort.value);

    if (
        budget.value === "" ||
        days.value === "" ||
        people.value === "" ||
        money <= 0 ||
        dayCount <= 0 ||
        peopleCount <= 0 ||
        !Number.isFinite(money) ||
        !Number.isInteger(dayCount) ||
        !Number.isInteger(peopleCount)
    ) {
        result.textContent =
            "Пожалуйста, заполните все поля корректно!";

        progressBar.style.width = "0%";
        return;
    }

    const total = price * dayCount * peopleCount * coefficient;

    const cityName = destination.options[destination.selectedIndex].text;
    const comfortName = comfort.options[comfort.selectedIndex].text;

    const difference = Math.abs(money - total);

    let message = "";

    if (money < total) {
        message = "К сожалению, вашего бюджета недостаточно. Вам не хватает "
            + difference.toLocaleString("ru-RU") + " ₸.";
    } else if (money === total) {
        message = "Вашего бюджета хватает точно на всю поездку!";
    } else {
        message = "Отлично! Вашего бюджета достаточно! После путешествия у вас останется "
            + difference.toLocaleString("ru-RU") + " ₸.";
    }

    result.innerHTML = `
        <h2>🌍 Ваше путешествие</h2>
        <p>Направление: ${cityName}</p>
        <p>Продолжительность: ${dayCount} дней</p>
        <p>Путешественников: ${peopleCount}</p>
        <p>Тип отдыха: ${comfortName}</p>
        <p>Расчётная стоимость: ${total.toLocaleString("ru-RU")} ₸</p>
        <p>${message}</p>
    `;

    let percent = (total / money) * 100;

    if (percent > 100) {
        percent = 100;
    }

    progressBar.style.width = percent + "%";

    if (total < money) {
        progressBar.style.backgroundColor = "green";
    } else if (total === money) {
        progressBar.style.backgroundColor = "orange";
    } else {
        progressBar.style.backgroundColor = "red";
    }
}


function resetPlanner() {
    destination.value = "almaty";
    days.value = 1;
    people.value = 1;
    comfort.value = "economy";
    budget.value = "";

    theme.value = "light";
    document.body.classList.remove("dark");

    budgetValue.textContent = "0";
    budgetHint.textContent = "";

    result.innerHTML =
        "<p>Выберите параметры путешествия и нажмите «Рассчитать».</p>";

    progressBar.style.width = "0%";
    progressBar.style.backgroundColor = "green";

    updateDestinationInfo();
}


budget.addEventListener("input", function() {
    const money = Number(budget.value);

    budgetValue.textContent = money >= 0
        ? money.toLocaleString("ru-RU")
        : "0";

    if (budget.value === "") {
        budgetHint.textContent = "";
    } else if (money < 0 || !Number.isFinite(money)) {
        budgetHint.textContent = "Введите правильный бюджет!";
    } else if (money < 50000) {
        budgetHint.textContent = "Небольшой бюджет";
    } else if (money < 200000) {
        budgetHint.textContent = "Средний бюджет";
    } else {
        budgetHint.textContent = "Большой бюджет";
    }
});


function updateDestinationInfo() {
    const city = destination.value;

    let description = "";

    if (city === "almaty") {
        description = "Город гор и красивых пейзажей.";
    } else if (city === "astana") {
        description = "Современная столица Казахстана.";
    } else if (city === "burabay") {
        description = "Место отдыха среди лесов и озёр.";
    } else {
        description = "Город истории и культуры.";
    }

    destinationInfo.textContent =
        description + " Цена за день: " +
        getDayPrice(city).toLocaleString("ru-RU") + " ₸.";
}


destination.addEventListener("change", updateDestinationInfo);


theme.addEventListener("change", function() {
    if (theme.value === "dark") {
        document.body.classList.add("dark");
    } else {
        document.body.classList.remove("dark");
    }
});


calculateBtn.addEventListener("click", calculateTrip);
resetBtn.addEventListener("click", resetPlanner);

updateDestinationInfo();
