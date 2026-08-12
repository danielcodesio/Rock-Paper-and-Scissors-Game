function rockPaperScissor(player){
    let computer;
    const randomIndex = Math.floor(Math.random() * 3) + 1;
    if(randomIndex === 1){
       computer = 'Paper'
    } else if (randomIndex === 2){
        computer = 'Rock';
    } else if (randomIndex === 3){
        computer = 'Scissor';
    } 

    if (
        (player === 'Rock' && computer === 'Scissor') || 
        (player === 'Scissor' && computer === 'Paper') ||
        (player === 'Paper' && computer === 'Rock')
    )
        {
            return 'You win';
        } else if (
            (player === 'Rock' && computer === 'Rock') ||
            (player ==='Scissor' && computer === 'Scissor') ||
            (player === 'Paper' && computer === 'Paper')
        ){
            return 'Draw'
        } else {
            return 'You lose';
        }
}

console.log(rockPaperScissor('Paper'));