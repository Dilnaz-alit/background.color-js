const textElem = document.querySelector(".text");

const color = prompt("Введите цвет (yellow, red, green, blue)").toLowerCase().trim();

if (color === "red" || color === "blue" || color === "green" || color === "yellow") {
    document.body.style.backgroundColor = color;
    textElem.innerText = 'Фон изменён на ' + color;
} else {
    textElem.innerText = "Ошибка! Введите корректный цвет";
}

// if (color === "red") {
//     console.log("STOP!!!");
//     textElem.innerText = "STOP!!!";
//     document.body.style.backgroundColor = "red";
// } else if(color === "yellow") {
//     textElem.innerText = "BE READY";
//     document.body.style.backgroundColor = "yellow";
// } else if(color === "green") {
//     textElem.innerText = "GO!!!";
//     document.body.style.backgroundColor = "green";
// }

