var userInput = 12345678
var fisrtDigit = userInput
var lastDigit = userInput%10

while(fisrtDigit>=10){
    fisrtDigit = Math.floor(fisrtDigit/10)
}
console.log("Fisrt Digit " +fisrtDigit);
console.log("Last Digit " +lastDigit);
