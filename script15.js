var userInput = 54321

var resverse = 0

while(userInput > 0){
    var digit = userInput % 10 
    resverse = resverse * 10 + digit
    userInput = Math.floor (userInput / 10)
}
console.log("Reverse "+resverse);