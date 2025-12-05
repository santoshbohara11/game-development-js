const readline = require ("readline");
const input = readline.createInterface({
    input:process.stdin,
    output:process.stdout,
});
        let count=0;
        const max=50;
        const min =1;
        const random =Math.random()*(max-min)+min;
        const guesss= Math.floor(random)
        const guess=guesss
        
       

function ask(userguess)
{
       
        if (guess===userguess){
            console.log("guess is right")
        }
        else if(userguess<guess){
            console.log("said go higher")
           count++;
            if (count===5){
                console.log("guess of computer is:",guess)
               console.log("terminated the program user dont able to guess the number in five attempt...")
               input.close()
               return;
             }
            input.question("Again ,Guess the number between 1-50:\n",ask)
        }
        else{
            console.log("Go lower ")
            count++;
             if (count===5){
                console.log("guess of computer is:",guess)
                console.log("terminated the program user dont able to guess the number in five attempt...")
                input.close()
                return;
            }
           input.question("Again ,Guess the number between 1-50:\n",ask)
        }
}

input.question("Guess the number between 1-50:\n",ask)
 

