'use strict';
let secretNumber = Math.trunc(Math.random()*20) + 1;
let score = 20;
let highScore = 0;
document.querySelector('.check').addEventListener('click' , function () {
    const guess = Number(document.querySelector('.guess').value);//msistake
    if (guess > secretNumber) {
        if (score > 1) {
            document.querySelector('.score').textContent = score - 1; // mistake
            score--;//*
            document.querySelector('.message').textContent = 'lower ⬇';
        }else{
            document.querySelector('.score').textContent = 0;
            document.querySelector('.message').textContent = 'you lost💀';
        }
    }else if (guess === secretNumber) {
        document.querySelector('body').style.backgroundColor = '#60b347';
        document.querySelector('.message').textContent = '🏆you won!!';
        document.querySelector('h1').textContent = 'Welldone!'
        document.querySelector('.number').textContent = secretNumber
        if (score > highScore) {
            highScore = score;
            document.querySelector('.highscore').textContent = highScore;//mistake

        }

    }else if (guess < secretNumber)
        if (score > 1) {
            document.querySelector('.score').textContent = score - 1;
            score--;
            document.querySelector('.message').textContent = 'higher ⬆'
        }else{
            document.querySelector('.score').textContent = 0;
            document.querySelector('.message').textContent = 'you lost💀';
        }
})
document.querySelector('.again').addEventListener('click', function
    () {
    secretNumber = Math.trunc(Math.random()*20)+1;
    score = 20;
    const reset = '';
    document.querySelector('.score').textContent = 20;
    document.querySelector('.message').textContent = 'Start guessing ...';
    document.querySelector('body').style.backgroundColor = '#222';
    document.querySelector('h1').textContent = 'Guess My Number!';
    document.querySelector('.guess').value = reset;

document.querySelector('.number').textContent = '?'
})
