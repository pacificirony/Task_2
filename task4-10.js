let date = prompt("Введите текущую дату ДД.MM.ГГГГ");
date = +date.replace(/[-\s\.]/g,"");
let leap;
let daysInMonth;
let year = date % 10000;
let month = Math.floor(date / 10000) % 100;
let day = Math.floor(date/1000000);
let nextDate;

if ((year%4==0 && year%100!=0) || year%400==0){
    leap = true;
} else {
    leap = false;
}

switch(month){
    case 1:
    case 3:
    case 5:
    case 7:
    case 8:
    case 10:
    case 12:
        daysInMonth = 31;
        break;
    case 2:
        daysInMonth = (leap) ? 29 : 28;
        break;
    case 4:
    case 6:
    case 9:
    case 11:    
        daysInMonth = 30;
        break;
    default:
        alert("Введен неправильный месяц")
        break;
}

if (day < 1 || day > daysInMonth){
    alert("Неправильный день")
} else {
    day++;
    if(day > daysInMonth){
        day = 1;
        month++;
    }
    if (month > 12){
        month = 1;
        year++;
    }
}
if (month < 10){
    month = "0" + String(month);
}
if (day < 10){
    day = "0" + String(day);
}
alert(`Следующая дата ${day}.${month}.${year}`);
