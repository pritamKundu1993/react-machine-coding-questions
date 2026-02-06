import { useState } from 'react';
import './EvenAndOddChewcker.css';

const EvenAndOddChecker = () => {
    const [inputValue, setInputValue] = useState('');
    const [result, setResult] = useState('');
    const [loading, setLoading] = useState(false);

    const checkResults = () => {
        setLoading(true);

        setTimeout(() => {
            const num = Number(inputValue);

            if (inputValue === '' || isNaN(num)) {
                setResult('Invalid input');
            } else if (num % 2 === 0) {
                setResult(`${num} is even`);
            } else {
                setResult(`${num} is odd`);
            }

            setLoading(false);
        }, 300);
    };
    return (
        <div className="even-odd-container">
            <h1 className="title">Even or Odd Checker</h1>

            <input
                data-testid="number-input"
                className="number-input"
                type="text"
                placeholder="Enter a number"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
            />

            <button data-testid="check-button" className="check-button" onClick={checkResults}>
                Check
            </button>

            <div className="result-area">
                {loading ? (
                    <div data-testid="loading">Checking....</div>
                ) : (
                    <div className="result">{result}</div>
                )}
            </div>
        </div>
    );
};

export default EvenAndOddChecker;
