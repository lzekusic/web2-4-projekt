let sumEven = 0;

for (let i = 1; i <= 20; i++) {
    if (i % 2 === 0) {
        sumEven += i;
    }
}

console.log("Sum of even numbers one to twenty:", sumEven);
