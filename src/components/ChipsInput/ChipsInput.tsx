import { useState, type ChangeEvent, type KeyboardEvent } from 'react';
import './ChipsInput.css';

interface ChipsInputProps {
    placeholder?: string;
    initialChips?: string[];
}

const ChipsInput = ({ initialChips = [] }: ChipsInputProps) => {
    const [chips, setChips] = useState<string[]>(initialChips);
    const [inputValue, setInputValue] = useState('');

    const addChip = (value: string) => {
        const chip = value.trim();
        if (!chip || chips.includes(chip)) return;

        const updatedChips = [...chips, chip];

        console.log('Chips array:', updatedChips); // ✅ ARRAY in console

        setChips(updatedChips);
    };

    const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter' || e.key === ',') {
            e.preventDefault();
            addChip(inputValue);
            setInputValue('');
        }

        if (e.key === 'Backspace' && !inputValue && chips.length) {
            setChips((prev) => prev.slice(0, -1));
        }
    };

    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
        setInputValue(e.target.value);
    };

    const removeChip = (index: number) => {
        const updatedChips = chips.filter((_, i) => i !== index);

        console.log('Chips array after remove:', updatedChips); // ✅ ARRAY

        setChips(updatedChips);
    };

    return (
        <div className="chips-wrapper">
            {/* 1️ Heading */}
            <h2 className="title">
                chips input <span className="hint">Type and press Enter</span>
            </h2>

            {/* 2️ Input (single line) */}
            <input
                className="chips-input"
                value={inputValue}
                onChange={handleChange}
                onKeyDown={handleKeyDown}
                placeholder="Add chip"
            />

            {/* 3️ Chips row */}
            <div className="chips-container">
                {chips.map((chip, index) => (
                    <span key={index} className="chip">
                        {chip}
                        <button onClick={() => removeChip(index)} className="cross-button">
                            ×
                        </button>
                    </span>
                ))}
            </div>
        </div>
    );
};

export default ChipsInput;
