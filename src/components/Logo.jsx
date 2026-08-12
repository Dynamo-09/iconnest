import React from 'react';

const Logo = ({ className = "" }) => (
    <div className={`flex flex-col ${className}`}>
        <div className="flex items-center gap-2">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 2L2 12H5V20C5 20.5523 5.44772 21 6 21H18C18.5523 21 19 20.5523 19 20V12H22L12 2Z" fill="#E55812"/>
                <path d="M12 9C10.3431 9 9 10.3431 9 12C9 13.6569 10.3431 15 12 15C13.6569 15 15 13.6569 15 12C15 10.3431 13.6569 9 12 9Z" fill="#2b0a66"/>
            </svg>
            <div className="flex flex-col">
                <span className="font-display-lg text-lg font-bold leading-none tracking-wider text-vibrant-purple uppercase">
                    Icon Nest
                </span>
                <span className="font-body-md text-[10px] tracking-[0.2em] text-terracotta-muted uppercase leading-tight font-semibold">
                    Interior
                </span>
            </div>
        </div>
        <span className="font-body-md text-[8px] text-on-surface-variant tracking-wider mt-1 border-t border-slate-line/40 pt-1 text-center">
            Tailored Designs For A Unique You
        </span>
    </div>
);

export default Logo;
