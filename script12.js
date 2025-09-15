var userInput = 345678
var fisrtDigit = userInput
var lastDigit = userInput%10

while(fisrtDigit>=10){
    fisrtDigit = Math.floor(fisrtDigit / 10)
}
var sum = fisrtDigit + lastDigit

console.log("Sum of first and Last Digit "+sum);