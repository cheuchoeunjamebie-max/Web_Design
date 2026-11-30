// Calculate the average grade of a list of students.
function challenge3(score) {
    let average = 0;
    let total = 0;
    for(let i = 0; i < score.length; i++) {
        total += score[i];
    }
    average = total/score.length;
    return average;
}
// call the function
console.log(challenge3([85, 90, 78, 92]));
console.log(challenge3([10, 20, 30]));
console.log(challenge3([]));