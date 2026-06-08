let planet = prompt("Введите название планеты");
planet = planet.trim();
let message = (planet.toLowerCase() == "земля") ? "Привет, землянин" : "Привет, инопланетянин";
alert(message);