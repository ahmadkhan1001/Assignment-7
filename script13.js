var userInput = 345678
var sum = 0
while(userInput > 0){
    var digits = userInput % 10
    sum += digits
    userInput = Math.floor(userInput/10) 
}
console.log("Sum of Digits "+sum);