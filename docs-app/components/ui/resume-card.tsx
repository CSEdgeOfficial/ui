import React, { useState } from 'react';

export function ResumeCard({ children, className = "", style, onMouseEnter, onMouseLeave, ...props }: React.HTMLAttributes<HTMLDivElement>) {
    const [isHovered, setIsHovered] = useState(false);

    return (
        <div
            {...props}
            className={`cs-resume-card ${className}`}
            style={{
                background: '#fff',
                border: `1px solid ${isHovered ? '#2563eb' : '#e5e7eb'}`,
                borderRadius: '10px',
                padding: '1.5rem',
                transition: 'transform 0.2s, box-shadow 0.2s, border-color 0.2s',
                display: 'flex',
                flexDirection: 'column',
                color: '#000',
                transform: isHovered ? 'translateY(-4px)' : 'none',
                boxShadow: isHovered ? '0 10px 20px -5px rgba(0,0,0,0.1)' : 'none',
                ...style
            }}
            onMouseEnter={(e) => {
                setIsHovered(true);
                if (onMouseEnter) onMouseEnter(e);
            }}
            onMouseLeave={(e) => {
                setIsHovered(false);
                if (onMouseLeave) onMouseLeave(e);
            }}
        >
            {children}
        </div>
    );
}
