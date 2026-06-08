const TO_EUR = 0.84;
const TO_CNY = 6.86;
const TO_AZN =  1.7;

let usd = +prompt("Введите сумму в долларах");
let curr = prompt("Введите валюту конверсии (EUR, CNY, AZN)");
let conversed = 0;
curr = curr.trim();
switch(curr.toLowerCase()){
    case "eur":
        conversed = usd * TO_EUR; 
        break;
    case "cny":
        conversed = usd * TO_CNY;
        break;
    case "azn":
        conversed = usd * TO_AZN;
        break;
}

if(conversed){
    alert(`${usd} USD = ${conversed} ${curr.toUpperCase()}`)
} else {
    alert("Ошибка ввода валюты")
}