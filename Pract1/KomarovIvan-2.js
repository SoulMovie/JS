let amount_1 = eval(prompt("Оплата 1: "));
let amount_2 = eval(prompt("Оплата 2: "));
let amount_3 = eval(prompt("Оплата 3: "));
let sum = amount_1 + amount_2 + amount_3;
let tax = sum*0.05 + 4500;
console.log("Загальна сума доходу Максима складає " + sum + " грн.");
console.log("В кінці кварталу Максиму необхідно сплатити " + tax + " грн.");