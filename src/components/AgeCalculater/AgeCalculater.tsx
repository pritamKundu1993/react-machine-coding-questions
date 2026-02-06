import React, { useState } from 'react';
import styles from './AgeCalculater.module.css';

const AgeCalculator: React.FC = () => {
    const [birthdate, setBirthdate] = useState<string>('');
    const [result, setResult] = useState<string>('');
    const [error, setError] = useState<string>('');

    const calculateAge = (): void => {
        setResult('');
        setError('');

        if (!birthdate) {
            setError('Please select a date');
            return;
        }

        const birth = new Date(birthdate);
        const today = new Date();

        if (birth > today) {
            setError('Birthdate cannot be in the future');
            return;
        }

        let years = today.getFullYear() - birth.getFullYear();
        let months = today.getMonth() - birth.getMonth();
        let days = today.getDate() - birth.getDate();

        if (days < 0) {
            months--;
            const prevMonthDays = new Date(today.getFullYear(), today.getMonth(), 0).getDate();
            days += prevMonthDays;
        }

        if (months < 0) {
            years--;
            months += 12;
        }

        setResult(`${years} years, ${months} months, ${days} days`);
    };

    return (
        <div className={styles.container}>
            <h2 className={styles.title}>Age Calculator</h2>

            <label htmlFor="birthdate" className={styles.label} data-testid="label-birthdate">
                Enter/Select a birthdate:
            </label>

            <input
                id="birthdate"
                type="date"
                className={styles.inputDate}
                value={birthdate}
                onChange={(e) => setBirthdate(e.target.value)}
                data-testid="input-birthdate"
            />

            <button className={styles.button} onClick={calculateAge} data-testid="btn-calculate">
                Calculate Age
            </button>

            {error && (
                <p className={styles.error} data-testid="error-msg">
                    {error}
                </p>
            )}

            {result && (
                <p className={styles.result} data-testid="age-result">
                    {result}
                </p>
            )}
        </div>
    );
};

export default AgeCalculator;
