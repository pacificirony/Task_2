let oper1 = +prompt("Введите первый операнд");
let oper2 = +prompt("Введите второй операнд");
let operatiom = prompt("Введите операцию (+, -, *, /)", "+")

if (oper2 == 0 && operation == "/"){
    alert("На ноль делить нельзя");
    return;
}
switch(operation){
    case "+":
        alert(oper1 + oper2);
        break;
    case "-":
        alert(oper1 - oper2);
        break;
    case "*":
        alert(oper1*oper2);
        break;
    case "/":
        if (oper2 == 0 && operation == "/"){
            alert("На ноль делить нельзя");
        } else {
            alert(oper1 / oper2);
        }
        break;
    default:
        alert("Неверный операнд");
        break;
}