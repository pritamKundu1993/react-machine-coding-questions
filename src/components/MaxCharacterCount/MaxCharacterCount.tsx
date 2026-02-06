import { useState, type ChangeEvent } from 'react';
import styles from './MaxCharacterCount.module.css';

const CharacterCount = () => {
    const [text, setText] = useState<string>('');
    const [maxLength, setMaxLength] = useState<number>(50);

    const currentLength = text.length;
    const limit90 = Math.floor(maxLength * 0.9);
    const exceededBy = currentLength - maxLength;

    const handleTextChange = (e: ChangeEvent<HTMLTextAreaElement>) => {
        setText(e.target.value);
    };

    const handleMaxChange = (e: ChangeEvent<HTMLInputElement>) => {
        const value = Number(e.target.value);
        setMaxLength(value >= 0 ? value : 0);
    };

    return (
        <div className={styles.characterCount}>
            <h1>Character Count</h1>
            <p>Track your input length with live character warnings.</p>

            <div className={styles.container}>
                <div className={styles.inputs}>
                    <label>
                        Max length:
                        <input
                            type="number"
                            min="0"
                            max="1000"
                            data-testid="maxlength"
                            value={maxLength}
                            onChange={handleMaxChange}
                        />
                    </label>
                </div>

                <textarea
                    name="text"
                    className={styles.text}
                    placeholder="Start Typing"
                    data-testid="textarea"
                    value={text}
                    maxLength={maxLength}
                    onChange={handleTextChange}
                />

                <div className={styles.charInfo} data-testid="char-info">
                    {currentLength}/{maxLength}
                </div>

                <div className="warnings">
                    {currentLength >= limit90 && currentLength <= maxLength && (
                        <p className={styles.warningText} data-testid="warning-text">
                            You are close to the limit!
                        </p>
                    )}

                    {currentLength > maxLength && (
                        <p className={styles.errorMessage} data-testid="error-text">
                            Limit exceeded by {exceededBy} characters
                        </p>
                    )}
                </div>
            </div>
        </div>
    );
};

export default CharacterCount;
