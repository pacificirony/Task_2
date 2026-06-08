let age = +prompt("Введите ваш возраст");
if (age < 0 || age > 120){
    alert("Неправильные данные");
} else {
    alert(`Ваш возраст ${age}`);
}
