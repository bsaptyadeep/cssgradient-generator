import React from 'react';
import './Toast.css';

type ToastProps = {
  message: string;
  visible: boolean;
};

const Toast = ({ message, visible }: ToastProps) => {
  return (
    <div className={`toast ${visible ? 'toast--visible' : ''}`}>
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <polyline points="20 6 9 17 4 12"></polyline>
      </svg>
      <span>{message}</span>
    </div>
  );
};

export default Toast;

