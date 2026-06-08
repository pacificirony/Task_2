let input = +prompt("Введите число от 0 до 9");

switch(input){
    case 0:
        alert(`Числу ${input} соответствует символ )`);
        break;
    case 1:
        alert(`Числу ${input} соответствует символ !`);
        break;
    case 2:
        alert(`Числу ${input} соответствует символ @`);
        break;
    case 3:
        alert(`Числу ${input} соответствует символ #`);
        break;
    case 4:
        alert(`Числу ${input} соответствует символ $`);
        break;
    case 5:
        alert(`Числу ${input} соответствует символ %`);
        break;
    case 6:
        alert(`Числу ${input} соответствует символ ^`);
        break;
    case 7:
        alert(`Числу ${input} соответствует символ &`);
        break;
    case 8:
        alert(`Числу ${input} соответствует символ *`);
        break;
    case 9:
        alert(`Числу ${input} соответствует символ (`);
        break;
    default:
        alert("Введено неверное число");
        break;
}