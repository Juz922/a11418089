import React from 'react';

const FieldCard = ({ node }) => {
    return (
        <div className="field-card geometric-container" style={{ padding: '16px', cursor: 'default' }}>
            {node.image && (
                <div style={{
                    width: '100%',
                    height: '140px',
                    overflow: 'hidden',
                    marginBottom: '12px',
                    border: '1px solid var(--glass-border)'
                }}>
                    <img
                        src={node.image}
                        alt={node.title}
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                </div>
            )}
            <h3 style={{
                color: 'var(--color-accent-teal)',
                fontSize: '0.95rem',
                marginBottom: '6px',
                letterSpacing: '1px'
            }}>
                {node.title}
            </h3>
            <span style={{
                fontSize: '0.7rem',
                color: 'var(--color-silver-metallic)',
                opacity: 0.6,
                marginBottom: '8px',
                display: 'block'
            }}>
                {node.dimension}
            </span>
            <p style={{
                fontSize: '0.82rem',
                color: 'var(--color-text-secondary)',
                lineHeight: 1.5
            }}>
                {node.description}
            </p>
        </div>
    );
};

export default FieldCard;
