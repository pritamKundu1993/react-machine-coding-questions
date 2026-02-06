import { useState } from 'react';
import './ColorExplorer.css';
import { colorNameToHex } from '../../data/colorNameToHex';

const ColorExplorer = () => {
    const [input, setInput] = useState('');
    const [hex, setHex] = useState<string>('');
    const [error, setError] = useState('');

    const handleSearch = () => {
        const normalized = input.trim().toLowerCase();

        const result = colorNameToHex(normalized);

        if (!result) {
            setHex('');
            setError("Sorry, I couldn't recognize that color.");
            return;
        }

        setError('');
        setHex(result);
    };

    return (
        <div className="container">
            <h1>Color Explorer</h1>
            <div className="input-section">
                <input
                    type="text"
                    data-testid="color-input"
                    placeholder="Type a color name e.g. lavender"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                />
                <button data-testid="search-button" onClick={handleSearch}>
                    🔍
                </button>
            </div>
            {error && (
                <p data-testid="error-msg" className="error">
                    {error}
                </p>
            )}
            <div className="color-box" data-testid="color-box">
                <div
                    className="preview"
                    role="presentation"
                    data-testid="color-preview"
                    style={{ backgroundColor: hex }}
                ></div>
                <p data-testid="color-name">
                    <strong>Name:</strong>
                    {input.trim().toLowerCase()}
                </p>
                <p data-testid="color-hex">
                    <strong>Hex</strong>:{hex}
                </p>
            </div>
        </div>
    );
};

export default ColorExplorer;
