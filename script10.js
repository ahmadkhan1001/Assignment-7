var nums = 1234550
var count = 0

while(nums>0){
   nums = Math.floor(nums/10);
    count++
}
console.log("Total Numbers "+count);