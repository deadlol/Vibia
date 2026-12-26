import React from 'react';

interface WhatsAppIconProps {
  size?: number;
  className?: string;
}

export const WhatsAppIcon: React.FC<WhatsAppIconProps> = ({
  size = 16,
  className = '',
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    className={className}
  >
    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
    <path d="M9.5 9.2c.2-.5.4-.5.7-.5h.5c.2 0 .4.1.5.4l.7 1.6c.1.2.1.4 0 .6l-.4.5c-.1.1-.2.3-.1.5.3.6.8 1.2 1.4 1.7.5.4 1 .7 1.6.9.2.1.4 0 .5-.1l.6-.6c.2-.2.4-.2.6-.1l1.5.7c.2.1.4.3.4.5v.5c0 .4-.2.9-.7 1.1-.5.3-1.2.4-2 .2-1.1-.2-2.4-.9-3.6-2-1.1-1.1-1.9-2.3-2.1-3.4-.2-.8-.1-1.5.2-2z" />
  </svg>
);
