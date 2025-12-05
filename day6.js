 const readline = require("readline")
 const input =readline.createInterface({
    input:process.stdin,
    output:process.stdout,
})

function ask(userguess){
    // console.log("my name is:",answer)
    const arr=["sessior","rock","paper"]
     let random = Math.random()*arr.length;
    let get=Math.floor(random)

    console.log("guess of computer:",arr[get])
    // console.log("guess of user is:",user)

    if (userguess===arr[get]){
        console.log("result is draw")
    }

    else if(userguess==="paper"&& arr[get]==="rock"){
        console.log("user win")
    }
    else if(userguess==="rock"&&arr[get]==="sessior")
    {
        console.log("user win")
    }
    else if (userguess==="sessior"&& arr[get]==="paper")
    {
        console.log("user win")
    }
    else{
        console.log("computer win")
    }
    input.close()
  
    //
   
}

input.question("what is your guess(sessior,paper,rock):\n",ask)

