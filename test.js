const readline = require ("readline")
const input = readline.createInterface({
    input:process.stdin,
    output :process.stdout
})


function ask(answer){
    console.log(answer)

     input.question("what is your name",ask)
     return 
    // input.close()
}

input.question("what is your name:\n",ask)