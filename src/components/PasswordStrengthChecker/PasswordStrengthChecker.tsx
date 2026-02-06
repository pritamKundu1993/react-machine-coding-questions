import { useState, type ChangeEvent } from 'react';
import { usePasswordStrength } from '../../hooks/usePasswordStrewngth';

const PasswordStrengthChecker = () => {
    const [password, setPassword] = useState<string>('');

    // 🔥 Custom Hook in action
    const strength = usePasswordStrength(password);

    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
        setPassword(e.target.value);
    };

    return (
        <div>
            <h1>Password Strength Checker</h1>

            <input
                type="password"
                placeholder="Enter password"
                value={password}
                onChange={handleChange}
            />

            <p>
                <strong>Strength:</strong> {strength}
            </p>
        </div>
    );
};

export default PasswordStrengthChecker;
