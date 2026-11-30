// Reverse an array
function challenge2(arr) {
    let reversedArray = [];
    for (let i = arr.length - 1; i >= 0; i--) {
        reversedArray.push(arr[i]);
    }
    return reversedArray;
}
// call the function
console.log(challenge2([14, 15, 16, 20]));
console.log(challenge2([5, 4, 3, 2, 1]));
console.log(challenge2([]));