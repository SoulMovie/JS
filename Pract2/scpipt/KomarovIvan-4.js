let genre = prompt("Шо слухаєм?"), result;

switch (genre) {
    case "rock":
        result = "Увімкнено рок-плейлист";
        console.log(result);
        break;
    case "pop":
        result = "Увімкнено поп-плейлист";
        console.log(result);
        break;
    case "jazz":
        result = "Увімкнено джаз-плейлист";
        console.log(result);
        break;
    case "classical":
        result = 'Увімкнено класичну музику';
        console.log(result);
        break;
    default:
        result = "помилка"
        alert(result);
        break;
}