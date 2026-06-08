const PI = 3.1415926535;
let cCircle = +prompt("Введите длину окружности");
let pSquare = +prompt("Введите периметр квадрата");

let radius = Math.floor(cCircle/PI);
let side = Math.floor(pSquare/4)
if(Math.floor(radius*2) == side){
    alert("Круг можно вписать в квадрат");
} else {
    alert("Круг слишком велик");
}