function getInputValue() {
    return parseInt(document.getElementById("numberInput").value);
}
function forLoopExample() {
    let n = getInputValue();
    if (!n) 
        return alert("Enter a number!");

    let sum = 0;
    for (let i = 1; i <= n; i++) {
        sum += i;
    }
    document.getElementById("output").innerHTML =
        `For Loop: Sum from 1 to ${n} = ${sum}`;
}
function whileLoopExample() {
    let n = getInputValue();
    if (!n) 
        return alert("Enter a number!");

    let fact = 1;
    let i = 1;
    while (i <= n) {
        fact *= i;
        i++;
    }
    document.getElementById("output").innerHTML =
        `While Loop: Factorial of ${n} = ${fact}`;
}
function doWhileExample() {
    let n = getInputValue();
    if (!n)
         return alert("Enter a number!");

    let i = 1;
    let result = "";
    do {
        result += `${n} x ${i} = ${n * i} <br>`;
        i++;
    } while (i <= 10);

    document.getElementById("output").innerHTML =
        `Do While Loop: <br>${result}`;
}

function forOfExample() {
    let arr = [5, 10, 15, 20];
    let total = 0;
    for (let value of arr) {
        total += value;
    }
    document.getElementById("output").innerHTML =
        `For...of Loop: Array = [5,10,15,20] <br> Total = ${total}`;
}
function forInExample() {
    let marks = {
        Math: 80,
        Science: 90,
        English: 70
    };

    let total = 0;

    for (let subject in marks) {
        total += marks[subject];
    }

    document.getElementById("output").innerHTML =
        `For...in Loop: Total Marks = ${total}`;
}

function breakExample() {
    let sum = 0;
    let result = "";
    for (let i = 1; i <= 20; i++) {
        sum += i;
        if (sum > 50) {
            break;
        }
        result += i + " ";
    }
    document.getElementById("output").innerHTML =
        `Break Example: Numbers added until sum > 50 <br>${result}`;
}

function continueExample() {
    let result = "";
    for (let i = 1; i <= 15; i++) {
        if (i % 3 === 0) {
            continue;
        }
        result += i + " ";
    }
    document.getElementById("output").innerHTML =
        `Continue Example: Skipping multiples of 3 <br>${result}`;
}

function nestedLoopExample() {
    let n = 5;
    let pattern = "";
    for (let i = 1; i <= n; i++) {
        for (let j = 1; j <= i; j++) {
            pattern += "* ";
        }
        pattern += "<br>";
    }
    document.getElementById("output").innerHTML =
        `Nested Loop Pattern:<br>${pattern}`;
}

function resetOutput() {
    document.getElementById("output").innerHTML = "";
    document.getElementById("numberInput").value = "";
}