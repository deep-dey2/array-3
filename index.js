var namOfWon = 0
var namOfLost = 0

for (var i = 0;i<=5;i++){
    var guessNumber = parseInt(prompt("Enter a number from 1 to 5"))
    var rendomNumber = Math.floor(Math.random()*5)+1
    if(guessNumber==rendomNumber){
        console.log("You have won");
        namOfWon++;
    }else{
        console.log("You have lost");
        namOfLost++;
    }
}




