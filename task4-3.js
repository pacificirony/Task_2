let input = +prompt("Введите трехзначное число");
input = (input > 0) ? input : (input * -1);
input = Math.floor(input);
let ones = input % 10;
let decimals = Math.floor(input / 10) % 10;
let hundreds = Math.floor(input / 100);
if (hundreds > 9 || hundreds == 0){
    alert("Введено не трёхзначное число");
}else if (ones == decimals && ones == hundreds){
    alert("В числе все одинаковые разряды")   
} else if (ones == decimals){
    alert("В числе одинаковые единицы и десятки");
} else if (ones == hundreds){
    alert("В числе одинаковые единицы и сотни");
} else if (decimals == hundreds) {
    alert("В числе одинаковые десятки и сотни")
} else {
    alert("В числе нет одинаковых элементов")
}