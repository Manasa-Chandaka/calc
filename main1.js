const addMany = (...numbers) => {
    let sum = 0;

    for (let num of numbers) {
        sum += num;
    }

    return sum;
};

const subMany = (...numbers) => {
    let res = numbers[0];

    for (let i = 1; i < numbers.length; i++) {
        res -= numbers[i];
    }

    return res;
};

const mulMany = (...numbers) => {
    let res = 1;

    for (let num of numbers) {
        res *= num;
    }

    return res;
};

const divMany = (...numbers) => {
    let res = numbers[0];

    for (let i = 1; i < numbers.length; i++) {
        res /= numbers[i];
    }

    return res;
};

const modMany = (...numbers) => {
    let res = numbers[0];

    for (let i = 1; i < numbers.length; i++) {
        res %= numbers[i];
    }

    return res;
};

function calculate(operation) {

    let input =
        document.getElementById("numbers").value;

    let numbers =
        input.split(",").map(Number);

    let result;

    if (operation === "add") {
        result = addMany(...numbers);
    }

    else if (operation === "sub") {
        result = subMany(...numbers);
    }

    else if (operation === "mul") {
        result = mulMany(...numbers);
    }

    else if (operation === "div") {
        result = divMany(...numbers);
    }

    else if (operation === "mod") {
        result = modMany(...numbers);
    }

    document.getElementById("result").innerText =
        result;
}