function findPrimes() {

    let num = 2;
    while (num <= 20) {
        let isPrime = true;
        for (let i = 2; i <= Math.sqrt(num); i++) {
            if (num % i === 0) {
                isPrime = false;
                break;
            }
        }
        if (isPrime) {
            console.log(num);
        }
        num ++;
    }
}

findPrimes();

function factorial(n) {
    let result = 1;
    for (let i = 1; i <= n; i++) {
        result *= i;
    }
    return result;
}

console.log(factorial(5));
console.log(factorial(0));
console.log(factorial(1));

function checkDay(day) {
    switch(day) {
        case "Sunday":
            console.log("Weekend")
            break;
        default:
            console.log("Weekday")    
    }
}

checkDay("Monday");
checkDay("Sunday")

function categorizedGrade(score) {
    if (score >= 90) {
        console.log("Grade: A");
    } else if (score >= 80) {
        console.log("Grade: B");
    } else if (score >= 70) {
        console.log("Grade: C");
    } else {
        console.log("Grade: D");
    }
}

categorizedGrade(85);
categorizedGrade(92);
categorizedGrade(75);