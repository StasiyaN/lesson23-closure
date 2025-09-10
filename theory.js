//ЛЕКСИЧНСКОЕ ОКРУЖЕНИЕ
//1. создается лексическое окружение - пустое - ничего нет - ни переменных ни ссылок
const x = 1;
//2 создается переменная x: 1 ссылка null - создается в глобальном окружении
//3 добавляется в глобальном окружении переменна logToConsole: function, ссылка null
// const logToConsole = function () {
//
// }
//4 происходит вызов функции
// logToConsole()
// 5 мы попадаем внутрь
//6 создается локальное лексическое окуржение
//7 в локально лексическое окружение добаляется переменная i: 'Hi', ссылка на глобальное
//лексическое окружение
//8 выполнение функции завершилось
//9 возвращаемся на строку 21
//10 закончилось выполнение скрипта

 const logToConsole = function () {
     const i = 'Hi';
     console.log(i);
}
logToConsole();

 //ЗАМЫКАНИЯ
// const x1 = 1;
//const logToConsole1 = function() {
//console.log(x1);
//}
//logToConsole1()

//1 создается глобальное лексическое окуржение в него добавляется переменная x1
const x1 = 1;
//2 добавляется в глобальном окружении переменна logToConsole1: function, ссылка null
//3 происходит вызов функции
// logToConsole1()
//4 внутри функции создается отдельное локальное лексическое окружение
//5 во время исполнения строки 41 проосходит поиск перемненной x1
//6 в локальном окружении ее нет поэтому функция смотрит на родительское окружение
//7 там она нахолдит x1: 1 - это и есть замыкание

const logToConsole1 = function () {
    console.log(x1);
}
logToConsole1();

let x2 = 1;
const logToConsole2 = function () {
    console.log(x2);
}
x2 = 2;

logToConsole2(); // 2 берется самое актуальное значение переменной на момент вызова функции

x2 = 3; // logToConsole2() = 2

function makeCounter(count) { // создается глобальное окружение с переменной function
    return function () {
        return count++;
    }
};
let counter = makeCounter(0);
//первый вызов функции которая возвращает нас в функцию makeCounter
//создается новое лексическое окружение для этой функции
// в него добавляется переменная count

let counter2 = makeCounter(0);

alert(counter());
alert(counter ());

alert(counter2 ());
alert(counter2());

//global envarement
//global envirement variable function createIncrement: 0
function createIncrement() {
    //local envirement
    //link global
    //veriables: count:0, incerement 0, message, function
    let count = 0;
    function increment() {
        //local
        //link local to createIncrement
        //variable const ++
        count++;
    }
    let message =`Count is ${count}`;
    function log() {
        console.log(message);
    }
    return [increment, log];
}

const [increment, log] = createIncrement();
increment();
increment();
increment();
log();