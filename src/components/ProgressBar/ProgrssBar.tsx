import { useState } from 'react';
import './ProgressBar.css';

const ProgrssBar = () => {
    const [progress, setProgress] = useState(0);

    const increase = () => {
        setProgress((prev) => Math.min(prev + 10, 100));
    };
    const decrease = () => {
        setProgress((prev) => Math.max(0, prev - 10));
    };

    const getColor = () => {
        if (progress < 40) return 'red';
        if (progress <= 80) return 'orange';
        return 'green';
    };

    return (
        <div className="container">
            <h1>progress bar</h1>
            <h3>{progress}%</h3>

            <div className="progress-bar">
                <div
                    className="progress-fill"
                    style={{
                        width: `${progress}%`,
                        backgroundColor: getColor(),
                    }}
                />
            </div>

            <div className="buttons">
                <button onClick={decrease}>-10%</button>
                <button onClick={increase}>+10%</button>
            </div>
        </div>
    );
};

export default ProgrssBar;
