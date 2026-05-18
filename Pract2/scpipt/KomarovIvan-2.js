let day = prompt("Який сьогодні день тижня?"), price;

switch (day) {
    case "понеділок":
    case "вівторок":
    case "середа":
        price = "Вартість квитка складає 150 грн";
        console.log(price);
        break;
    case "четвер":
    case "п’ятниця":
        price = "Вартість квитка складає 200 грн";
        console.log(price);
        break;
    case "субота":
    case "неділя":
        price = "Вартість квитка складає 250 грн";
        console.log(price);
        break;
    default:
            price = "Помилка";
        alert(price);
}