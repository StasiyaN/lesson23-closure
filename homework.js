//1
function greetUser () {
    const userName = 'Alex';
    return function  () {
        console.log(`Hello ${userName}!`);
    };
}
const greetAlex = greetUser();
greetAlex();

//2
function createCalculator () {
    let total = 0;

    function add(num) {
        total += num;
        console.log(`Added ${num}. Total: ${total}`);
    }

    function subtract(num) {
        total -= num;
        console.log(`Subtracted ${num}. Total: ${total}`);
    }

    function getTotal () {
        return total;
    }
    return {
        add,
        subtract,
        getTotal
    };
}

const calculator = createCalculator();
calculator.add(5);
calculator.subtract(3);
calculator.getTotal(); //2

//3
// Функция, которая создаёт калькулятор чисел Фибоначчи
function createFibonacciCalculator() {
    // Объект-кэш, где будем хранить уже вычисленные числа Фибоначчи
    // Сразу добавляем начальные значения: F(0) = 0 и F(1) = 1
    const cache = { 0: 0, 1: 1 };

    // Возвращаем функцию, которая принимает число n
    return function(n) {
        // Проверяем: если число уже есть в кэше — сразу возвращаем его
        if (n in cache) {
            return cache[n];
        }

        // Если числа нет в кэше, вычисляем его через цикл
        // Начальные значения последовательности
        let a = 0, b = 1;

        // Цикл от 2 до n (так как 0 и 1 мы уже знаем)
        for (let i = 2; i <= n; i++) {
            // Если числа ещё нет в кэше — вычисляем и сохраняем
            if (!(i in cache)) {
                cache[i] = a + b; // сумма двух предыдущих чисел
            }
            // Сдвигаем "окно": a ← b, b ← текущее число
            [a, b] = [b, cache[i]];
        }

        // Возвращаем готовое число из кэша
        return cache[n];
    };
}

// Создаём калькулятор Фибоначчи (замыкание)
// cache спрятан внутри и доступен только через fibonacci
const fibonacci = createFibonacciCalculator();

// Проверяем работу:
console.log(fibonacci(0));  // 0  (берёт из кэша)
console.log(fibonacci(1));  // 1  (берёт из кэша)
console.log(fibonacci(5));  // 5  (вычислит и сохранит)
console.log(fibonacci(10)); // 55 (возьмёт часть из кэша, часть досчитает)
console.log(fibonacci(50)); // 12586269025 (очень быстро, за счёт кэша)
