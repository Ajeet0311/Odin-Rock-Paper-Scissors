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

function getHumanChoice(){
    const human_choice = prompt("Choose : rock, paper or scissors")

    return human_choice
}

let comp_score = 0
let user_score = 0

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

const compChoice = getCompChoice();
const humanChoice = getHumanChoice();

console.log("Computer choice : " + compChoice)
console.log("Human Choice : " + humanChoice)

playRound(humanChoice,compChoice)