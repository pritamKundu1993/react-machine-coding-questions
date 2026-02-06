import { useState, useEffect } from 'react';

function getRandomNumber() {
    return Math.floor(Math.random() * 100) + 1;
}

function GuessNumber() {
    const [randomNumber, setRandomNumber] = useState<number>(getRandomNumber());
    const [guess, setGuess] = useState<string>('');
    const [message, setMessage] = useState<string>('');
    const [attempts, setAttempts] = useState<number>(0);

    // 🔥 Log random number whenever it changes
    useEffect(() => {
        console.log('Random Number:', randomNumber);
    }, [randomNumber]);

    const checkGuess = () => {
        const userGuess = Number(guess);

        if (!Number.isInteger(userGuess) || userGuess < 1 || userGuess > 100) {
            setMessage('Please enter a number between 1 and 100.');
            return;
        }

        setAttempts((prev) => prev + 1);

        if (userGuess === randomNumber) {
            setMessage(`Congratulations! You guessed the number in ${attempts + 1} attempts.`);
        } else if (userGuess < randomNumber) {
            setMessage('Too low! Try again.');
        } else {
            setMessage('Too high! Try again.');
        }
    };

    const resetGame = () => {
        setRandomNumber(getRandomNumber()); // 👈 triggers console log
        setGuess('');
        setMessage('');
        setAttempts(0);
    };

    return (
        <div style={{ padding: '20px', maxWidth: '300px' }}>
            <h3>Guess the Number</h3>

            <input
                id="guess-input"
                type="text"
                value={guess}
                onChange={(e) => setGuess(e.target.value)}
                placeholder="Enter a number (1-100)"
            />

            <button onClick={checkGuess}>Check Guess</button>
            <button onClick={resetGame}>Reset Game</button>

            <p>{message}</p>
        </div>
    );
}

export default GuessNumber;
