let score, homeworkDone, finalTestPassed;

score = prompt("Бали?");
homeworkDone = prompt("Домашка?") === true;
finalTestPassed = prompt("Тест?") === true;

if (score >= 70 && homeworkDone === true && finalTestPassed === true ) {
    console.log("Сертифікат успішно отримано");
} else {
    alert("Умови для отримання сертифіката не виконані")
}