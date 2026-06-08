let input = +prompt("Введите пятизначное число");
input = (input > 0) ? input : (input * -1);
input = Math.floor(input);
let ones = input % 10;
let decs = Math.floor(input / 10) % 10;
let hunds = Math.floor(input / 100) % 10;
let thousds = Math.floor(input / 1000) % 10;
let tenThousds = Math.floor(input / 10000);
let output = ones * 10000 + decs * 1000 + hunds * 100 + thousds * 10 + tenThousds;
if (tenThousds > 9 || tenThousds == 0){
    alert("Число не пятизначное");
} else if(input == output){
    alert(`число ${input} - палиндром`);
} else {
    alert(`число ${input} - не палиндром`)
}