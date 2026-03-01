import React from 'react';

export function CyberButton({ children, className = "", style, onMouseEnter, onMouseLeave, ...props }: React.ButtonHTMLAttributes<HTMLButtonElement>) {
    return (
        <button
            {...props}
            className={`cs-cyber-button ${className}`}
            style={{
                background: 'transparent',
                border: '2px solid #ff0055',
                color: '#ff0055',
                padding: '10px 20px',
                textTransform: 'uppercase',
                letterSpacing: '2px',
                fontWeight: 900,
                clipPath: 'polygon(10% 0, 100% 0, 100% 70%, 90% 100%, 0 100%, 0 30%)',
                cursor: 'pointer',
                transition: 'all 0.3s',
                ...style
            }}
            onMouseEnter={(e) => {
                e.currentTarget.style.background = '#ff0055';
                e.currentTarget.style.color = '#fff';
                e.currentTarget.style.boxShadow = '0 0 20px #ff0055';
                if (onMouseEnter) onMouseEnter(e);
            }}
            onMouseLeave={(e) => {
                e.currentTarget.style.background = 'transparent';
                e.currentTarget.style.color = '#ff0055';
                e.currentTarget.style.boxShadow = 'none';
                if (onMouseLeave) onMouseLeave(e);
            }}
        >
            {children}
        </button>
    );
}
