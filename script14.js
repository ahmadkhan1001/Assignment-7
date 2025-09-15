var userInput = 345
var mul = 1
while(userInput > 0){
    var digits = userInput % 10
    mul *= digits
    userInput = Math.floor(userInput/10) 
}
console.log("Multiplicatio of Digits "+mul);