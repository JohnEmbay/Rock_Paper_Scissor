let userScore = 0;
        let computerScore = 0;
        let ties = 0;

        function play(userChoice) {
            const choices = ['rock', 'paper', 'scissors'];
            const computerChoice = choices[Math.floor(Math.random() * 3)];

            document.getElementById('userChoice').textContent = getEmoji(userChoice);
            document.getElementById('computerChoice').textContent = getEmoji(computerChoice);

            let result = '';
            if (userChoice === computerChoice) {
                result = 'It\'s a tie!';
                ties++;
            } else if (
                (userChoice === 'rock' && computerChoice === 'scissors') ||
                (userChoice === 'paper' && computerChoice === 'rock') ||
                (userChoice === 'scissors' && computerChoice === 'paper')
            ) {
                result = 'You win!';
                userScore++;
            } else {
                result = 'Computer wins!';
                computerScore++;
            }

            document.getElementById('result').textContent = result;
            updateScores();
        }

        function getEmoji(choice) {
            switch(choice) {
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
            document.getElementById('userChoice').textContent = '?';
            document.getElementById('computerChoice').textContent = '?';
            document.getElementById('result').textContent = 'Choose your move!';
            updateScores();
        }