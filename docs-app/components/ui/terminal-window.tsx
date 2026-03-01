import React from 'react';

export function TerminalWindow({ children, title = "bash", className = "", style, ...props }: React.HTMLAttributes<HTMLDivElement> & { title?: string }) {
    return (
        <div
            {...props}
            className={`cs-terminal-window ${className}`}
            style={{
                border: '1px solid rgba(255, 255, 255, 0.1)',
                borderRadius: '8px',
                overflow: 'hidden',
                background: '#0D0D0D',
                boxShadow: '0 20px 50px rgba(0, 0, 0, 0.5)',
                fontFamily: '"Fira Code", monospace',
                color: '#fff',
                minWidth: '300px',
                ...style
            }}
        >
            <div style={{
                background: 'rgba(255, 255, 255, 0.05)',
                padding: '0.75rem 1rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                borderBottom: '1px solid rgba(255, 255, 255, 0.1)'
            }}>
                <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#ff5f56' }}></div>
                <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#ffbd2e' }}></div>
                <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#27c93f' }}></div>
                <div style={{ marginLeft: 'auto', marginRight: 'auto', fontSize: '0.8rem', opacity: 0.5 }}>{title}</div>
                <div style={{ width: '42px' }}></div> {/* Spacer for centering */}
            </div>
            <div style={{ padding: '2rem' }}>
                {children}
            </div>
        </div>
    );
}
