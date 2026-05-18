let grade = prompt("What is your grade?"), result;

switch (grade) {
    case "12":
    case "11":
    case "10":
        result = "Відмінний результат";
        console.log(result);
        break;
    case "9":
    case "8":
    case "7":
        result = "Добрий результат";
        console.log(result);
        break;
    case "6":
    case "5":
    case "4":
        result = "Задовільний результат";
        console.log(result);
        break;
    case "3":
    case "2":
    case "1":
        result = "Потрібно покращити знання";
        console.log(result);
        break;
    default:
        result = "Некоректна оцінка";
        alert(result);
        break;
}