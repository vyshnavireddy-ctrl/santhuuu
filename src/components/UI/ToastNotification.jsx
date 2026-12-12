import React from 'react';

export default function ToastNotification({ toasts }) {
  if (!toasts || toasts.length === 0) return null;

  return (
    <div className="toast-stack" role="status" aria-live="polite">
      {toasts.map((toast) => (
        <div key={toast.id} className="toast-pill">
          <span style={{ fontSize: '1.15rem' }}>{toast.icon || '✨'}</span>
          <span>{toast.message}</span>
        </div>
      ))}
    </div>
  );
}
