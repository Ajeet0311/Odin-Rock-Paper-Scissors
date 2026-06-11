//Use Math.random to get random choices as computer choices
function getCompChoice(){  
    const comp_choice = Math.floor(Math.random()*3)

    if (comp_choice === 0){
        return "rock"
    }
    else if (comp_choice === 1){
        return "paper"
    }
    else{
        return "scissors"
    }
}

// Use prompt method to get human choice
function getHumanChoice(){
    const human_choice = prompt("Choose : rock, paper or scissors")

    return human_choice
}

// Declare global score variables
let comp_score = 0
let user_score = 0

// A single Round logic to identify the winner and loser
function playRound(human_choice, compChoice){

    let humanChoice = human_choice.toLowerCase()

    if (humanChoice === compChoice){
        console.log("It's a tie")
    }
    else if ((humanChoice === "rock" && compChoice === "scissors") 
            || (humanChoice === "paper" && compChoice === "rock")
            || humanChoice === "scissors" && compChoice === "paper"){
                console.log("You Win! " + humanChoice + " beats " + compChoice)
                user_score++
    }
    else{
        console.log("You Lose! " + compChoice + " beats " + humanChoice)
        comp_score++
    }
}

// function to run the rounds for 5 times, each time with unique choices
function playGame(){

    let i = 5

    while (i-- > 0){

        const compChoice = getCompChoice();
        const humanChoice = getHumanChoice();

        console.log("Your Choice : " + humanChoice)
        console.log("Computer choice : " + compChoice)

        playRound(humanChoice,compChoice)
    }

    console.log("Your Score : " + user_score)
    console.log("Computer Score : " + comp_score)

    if (comp_score < user_score){
        console.log("You Win the game!")
    }
    else if (comp_score > user_score){
        console.log ("You Lose the game! ")
    }
    else{
        console.log("It's a tie!")
    }
}

playGame()