let sum = +prompt("Введите сумму покупки", 0);
let discount;

if (sum >= 200 && sum < 300) {
    discount = 0.03;
} else if (sum >= 300 && sum < 500){
    discount = 0.05;
} else if (sum >= 500){
    discount = 0.07;
}

let finPrice = sum - sum*discount;

alert(`При сумме покупки ${sum} скидка будет ${Math.floor(discount*100)}%, итоговая цена составит ${finPrice}`);