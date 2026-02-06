import { useRef, useState } from 'react';

function InputFocus() {
    const inputRef = useRef<HTMLInputElement | null>(null);
    const [isFocused, setIsFocused] = useState(false);

    const handleFocus = () => {
        inputRef.current?.focus();
    };

    return (
        <div style={{ padding: '20px' }}>
            <input
                ref={inputRef}
                type="text"
                placeholder="Type here"
                onFocus={() => setIsFocused(true)}
                onBlur={() => setIsFocused(false)}
                style={{
                    padding: '8px',
                    border: `2px solid ${isFocused ? 'blue' : '#ccc'}`,
                    outline: 'none',
                    transition: 'border-color 0.2s ease',
                }}
            />

            <button onClick={handleFocus} style={{ marginLeft: '10px' }}>
                Focus Input
            </button>
        </div>
    );
}

export default InputFocus;
