let btn = document.getElementById("convertBtn");
let number = document.getElementById("resultAmount");

btn.addEventListener("click", () => {
    let input  = document.getElementById("amount");
    let choice = document.getElementById("choice");

    if (input.value === "" || input.value === null) {
        number.textContent = "Ошибка ввода!";
        return;
    }

    input = parseFloat(input.value);
    if (choice.value === "USD") {
        number.textContent = `${(input * 0.012448).toFixed(2)} ${choice.value}`;
        return;
    }

    if (choice.value === "EUR") {
        number.textContent = `${(input * 0.010784).toFixed(2)} ${choice.value}`;
        return;
    }
});