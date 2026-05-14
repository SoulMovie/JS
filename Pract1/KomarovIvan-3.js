let balance = prompt("Гроши на балансі: ");
let amount_1 = eval(prompt("Оплата 1: "));
let amount_2 = eval(prompt("Оплата 2: "));
let amount_3 = eval(prompt("Оплата 3: "));
let sum = amount_1 + amount_2 + amount_3;
let tax = sum*0.05 + 4500;
let exp = tax + 3500 + 4000 + (0.99*43.7) + (0.99*44.7) + (0.99*45.7);
let balance1 = balance - exp + sum;
console.log("В цьому кварталі Максим витратив " + exp + " грн");
console.log("Загальний дохід Максима за квартал становить " + sum + " грн");
console.log("Загальна сума податків становить " + tax + " грн");
console.log("Отже, наприкінці кварталу залишок на рахунку Максима становить " + balance1 + " грн")