let year = +prompt("Введите год");
if ((year%4==0 && year%100!=0) || year%400==0){
    alert(`Год ${year} является високосным`);
} else {
    alert(`Год ${year} не является високосным`);
}