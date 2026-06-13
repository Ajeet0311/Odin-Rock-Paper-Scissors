//Use Math.random to get random choices as computer choices
function getCompChoice(){  
    const comp_choice = Math.floor(Math.random()*3);

    if (comp_choice === 0){
        return "rock";
    }
    else if (comp_choice === 1){
        return "paper";
    }
    else{
        return "scissors";
    }
}

// Declare global score variables
let comp_score = 0;
let user_score = 0;

// A single Round logic to identify the winner and loser
function playRound(humanChoice, compChoice){

    game.textContent = ""; // empty the previous declaration

    if (humanChoice === compChoice){
        result.textContent = `\nIt's a tie!
        User Score : ${user_score}
        Computer Score : ${comp_score}`;
    }
    else if ((humanChoice === "rock" && compChoice === "scissors") 
            || (humanChoice === "paper" && compChoice === "rock")
            || humanChoice === "scissors" && compChoice === "paper"){
                result.textContent = `\nYou Win! ${humanChoice} beats ${compChoice}
                User Score : ${++user_score}
                Computer Score : ${comp_score}`;
    }
    else{
        result.textContent = `\nYou Lose! ${compChoice} beats ${humanChoice}
        User Score : ${user_score}
        Computer Score : ${++comp_score}`;
    }

    // Announce winner and reset scores
    if (user_score == 5 || comp_score == 5){

        if (user_score == 5){
            game.textContent = "\nYou Win the game!";
        }
        else{
            game.textContent = "\nYou Lose the game!";
        }
        user_score = 0;
        comp_score = 0;
    }
}

// Get user input based on button clicked
const buttons = document.querySelectorAll('.btn')
    
//here parenthesis is not required for button since arrow function only have one argument but for event it's two hence parenthesis are mandatory
buttons.forEach(button => {                                     
    button.addEventListener('click',(event) => {
        playRound(event.target.value,getCompChoice());
    });
});
