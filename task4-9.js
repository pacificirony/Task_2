let answer1 = prompt("Вы живете на земле? \n\tДа\n\tНет\n\tНе знаю");
let answer2 = prompt("Кто Вы? \n\tЧеловек\n\tКрокодил-крокожу\n\tСобака");
let answer3 = prompt("Сколько в среднем пальцев у человека (всего)? \n\t5\n\t92\n\t20");
let result = 0;
result += (answer1.toLowerCase().trim() == "да") ? 2 : 0;
result += (answer2.toLowerCase().trim() == "человек") ? 2 : 0;
result += (answer3.toLowerCase().trim() == "20") ? 2 : 0;

alert(`Спасибо за прохождение теста, вы заработали ${result} баллов`)