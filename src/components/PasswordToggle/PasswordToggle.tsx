import React, { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import styles from './PasswordToggle.module.css';

const PasswordToggle: React.FC = () => {
    const [isVisible, setIsVisible] = useState<boolean>(false);
    const [password, setPassword] = useState<string>('');

    const toggleVisibility = () => {
        setIsVisible((prev) => !prev);
    };

    return (
        <div className={styles.container}>
            <div className={styles.inputWrapper}>
                <input
                    data-testid="password-input"
                    type={isVisible ? 'text' : 'password'}
                    placeholder="Enter password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className={styles.input}
                />

                <span data-testid="toggle-icon" onClick={toggleVisibility} className={styles.icon}>
                    {isVisible ? <EyeOff size={20} /> : <Eye size={20} />}
                </span>
            </div>

            <p data-testid="visibility-label" className={styles.label}>
                {isVisible ? 'Password Visible' : 'Password Hidden'}
            </p>
        </div>
    );
};

export default PasswordToggle;
