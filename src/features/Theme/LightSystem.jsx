import React from 'react';

const LightSystem = ({ isLight, onToggle }) => {
    return (
        <button
            onClick={onToggle}
            style={{
                background: 'none',
                border: '1px solid var(--glass-border)',
                color: 'var(--color-accent-teal)',
                padding: '4px 12px',
                fontSize: '0.75rem',
                cursor: 'pointer',
                letterSpacing: '1px',
                transition: 'all 0.3s'
            }}
        >
            {isLight ? '人工光' : '自然光'}
        </button>
    );
};

export default LightSystem;
