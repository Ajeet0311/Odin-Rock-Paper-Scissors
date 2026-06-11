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

console.log(getCompChoice())