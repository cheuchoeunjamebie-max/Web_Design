// Write a function to count how many times a character appears in a string.
function challenge4(text, char) {
    let count = 0;
    for (let i = 0; i < text.length; i++) {
        if (text[i] == char) {
            count++;
        }
    }
    return count;
}
// call the function
console.log(challenge4("hello world", "o"));
console.log(challenge4("aaa bb a", "a"));
console.log(challenge4("abc", "d"));