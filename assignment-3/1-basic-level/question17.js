// Q.17 Create an async function getEvenNumbers([1,2,3,4,5]) → should filter even numbers

async function getEvenNumbers(numbers) {

    // filter even numbers from the array
    const evenNumbers = numbers.filter(function(number) {
        return number % 2 === 0;
    });

    return evenNumbers;
}

// Using the function

async function main() {

    const numbers = [1, 2, 3, 4, 5];

    const result = await getEvenNumbers(numbers);

    console.log("Even numbers:", result);

}

main();