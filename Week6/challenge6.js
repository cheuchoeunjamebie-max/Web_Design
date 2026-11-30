// Simulate a voting system for three candidates (A / B/ C). Count votes and declare a winner
function challenge6(candidates) {
    let a = 0, b = 0, c = 0;
    for(let i = 0; i < candidates.length; i++) {
        if(candidates[i] == 'A') {
            a++;
        }
        else if(candidates[i] == 'B') {
            b++;
        }
        else {
            c++;
        }
    }
    if(a == 0 && b == 0 && c == 0) {
        return "There is not vote yet";
    }
    if(a > b && a > c) {
        return "A is the winner";
    }
    if(b > a && b > c) {
        return "B is the winner";
    }
    if(c > a && c > b) {
        return "C is the winner";
    }
    return "It's a tie!";
}
// call the function
console.log(challenge6(['A', 'B', 'C', 'A', 'B', 'A']));
console.log(challenge6(['A', 'B', 'B', 'C', 'A']));
console.log(challenge6([]));
