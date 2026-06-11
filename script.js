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