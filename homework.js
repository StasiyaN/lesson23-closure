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