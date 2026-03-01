import React from 'react';

export function GlassCard({ children, className = "", style, onMouseEnter, onMouseLeave, ...props }: React.HTMLAttributes<HTMLDivElement>) {
    return (
        <div
            {...props}
            className={`cs-glass-card ${className}`}
            style={{
                background: 'rgba(255, 255, 255, 0.03)',
                backdropFilter: 'blur(12px)',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                borderRadius: '24px',
                padding: '2rem',
                transition: 'transform 0.3s ease, border-color 0.3s ease',
                ...style
            }}
            onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.2)';
                e.currentTarget.style.transform = 'translateY(-5px)';
                if (onMouseEnter) onMouseEnter(e);
            }}
            onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.08)';
                e.currentTarget.style.transform = 'none';
                if (onMouseLeave) onMouseLeave(e);
            }}
        >
            {children}
        </div>
    );
}
