// Count the number of words in a sentence
function challenge5(text) {
    let count = 0;
    let inWord = false;
    for (let i = 0; i < text.length; i++) {
        if(text[i] != " " && inWord == false) {
            count++;
            inWord = true;
        } else if(text[i] == " ") {
            inWord = false;
        }
    }
    return count;
}
// call the function
console.log(challenge5("hello world"));
console.log(challenge5("this is the best day"));
console.log(challenge5("a bb ccc ddddddd e"));
console.log(challenge5(""));
