import React, { useState, useEffect } from 'react';
import './Header.css';

const Header = () => {
    const [time, setTime] = useState(new Date());

    useEffect(() => {
        const timer = setInterval(() => setTime(new Date()), 1000);
        return () => clearInterval(timer);
    }, []);

    return (
        <header className="header-container geometric-container">
            <div className="header-title">
                <h1>田野感知</h1>
                <span>FieldSense v1.0</span>
            </div>
            <div className="header-stats">
                <div>
                    時間 <span className="stat-value">{time.toLocaleTimeString('zh-TW')}</span>
                </div>
                <div>
                    節點 <span className="stat-value">3</span>
                </div>
                <div>
                    狀態 <span className="stat-value">運行中</span>
                </div>
            </div>
        </header>
    );
};

export default Header;
