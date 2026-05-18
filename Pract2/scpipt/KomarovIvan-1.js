let isAutorized, internetSpeed, isBanned, end;

isAutorized = prompt("Чи авторизований користувач?") === true

internetSpeed = prompt("Швидкість інтернету?")

isBanned = prompt("Чи заблокований акаунт?") === false

if (isAutorized === true && internetSpeed >= 20 && isBanned === false) {
    console.log("Вхід є")
} else {
    console.warn("Входу нема")
}