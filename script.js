let userScore = 0;
let computerScore = 0;
let ties = 0;

function play(userChoice) {
    const choices = ['rock', 'paper', 'scissors'];
    const computerChoice = choices[Math.floor(Math.random() * 3)];

    // Display choices (keep labels)
    document.getElementById('userChoice').innerHTML =
        `<h3>You</h3>${getEmoji(userChoice)}`;

    document.getElementById('computerChoice').innerHTML =
        `<h3>Computer</h3>${getEmoji(computerChoice)}`;

    let result = '';

    if (userChoice === computerChoice) {
        result = "It's a tie!";
        ties++;
    } else if (
        (userChoice === 'rock' && computerChoice === 'scissors') ||
        (userChoice === 'paper' && computerChoice === 'rock') ||
        (userChoice === 'scissors' && computerChoice === 'paper')
    ) {
        result = "You win!";
        userScore++;
    } else {
        result = "Computer wins!";
        computerScore++;
    }

    const resultEl = document.getElementById('result');
    resultEl.textContent = result;

    // Color feedback
    if (result.includes('win')) {
        resultEl.style.color = 'Yellow';
    } else if (result.includes('tie')) {
        resultEl.style.color = 'yellow';
    } else {
        resultEl.style.color = 'red';
    }

    updateScores();
}

function getEmoji(choice) {
    switch (choice) {
        case 'rock': return '🤜';
        case 'paper': return '✋';
        case 'scissors': return '✂️';
        default: return '?';
    }
}

function updateScores() {
    document.getElementById('userScore').textContent = userScore;
    document.getElementById('computerScore').textContent = computerScore;
    document.getElementById('ties').textContent = ties;
}

function resetGame() {
    userScore = 0;
    computerScore = 0;
    ties = 0;

    document.getElementById('userChoice').innerHTML = `<h3>You</h3>?`;
    document.getElementById('computerChoice').innerHTML = `<h3>Computer</h3>?`;

    document.getElementById('result').textContent = 'Choose your move!';
    document.getElementById('result').style.color = 'white';

    updateScores();
}