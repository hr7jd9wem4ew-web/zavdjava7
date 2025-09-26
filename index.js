// ------------------------------Завдання 1-------------------------------

const button1 = document.getElementById('button1');
const button2 = document.getElementById('button2');
const parag = document.getElementById('parag');
let count = 0;
button1.addEventListener('click', function(){
    count++;
    parag.textContent = "Лічильник: " + count;
});
button2.addEventListener('click', function(){
    count = 0;
    parag.textContent = "Лічильник: " + count;
});

// ------------------------------Завдання 2-------------------------------

const pass = document.getElementById('pass');
const text1 = document.getElementById('text1');
const text2 = document.getElementById('text2');
const text3 = document.getElementById('text3');
pass.addEventListener('input', function() {
    const value = pass.value;
    text1.textContent = "Чи є щонайменше 8 символів: " + (value.length >= 8 ? "(Так)" : "(Ні)");
    text2.textContent = "Чи є хоча б одна цифра: " + (/\d/.test(value) ? "(Так)" : "(Ні)");
    text3.textContent = "Чи є велика літера: " + (/[A-ZА-ЯҐЄІЇЁ]/.test(value) ? "(Так)" : "(Ні)");
});