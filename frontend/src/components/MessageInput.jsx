import { useState } from 'react';

export default function MessageInput({ onSend, isLoading }) {
  const [message, setMessage] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (message.trim() && !isLoading) {
      onSend(message.trim());
      setMessage('');
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  return (
    <div
      className="border-t p-4"
      style={{
        backgroundColor: 'var(--bg-primary)',
        borderColor: 'var(--border-color)',
      }}
    >
      <form onSubmit={handleSubmit} className="max-w-3xl mx-auto">
        <div
          className="flex items-end gap-3 rounded-2xl p-2 transition-all duration-200"
          style={{
            backgroundColor: 'var(--bg-secondary)',
            border: '1px solid var(--border-color)',
          }}
        >
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Write thy message here..."
            rows={1}
            className="flex-1 resize-none bg-transparent px-3 py-2 text-sm focus:outline-none placeholder:opacity-50"
            style={{
              color: 'var(--text-primary)',
              minHeight: '44px',
              maxHeight: '120px',
            }}
            disabled={isLoading}
          />
          <button
            type="submit"
            disabled={!message.trim() || isLoading}
            className="p-2.5 rounded-xl transition-all duration-200 disabled:opacity-40 disabled:cursor-not-allowed hover:opacity-80"
            style={{
              backgroundColor: message.trim() ? 'var(--text-primary)' : 'var(--bg-tertiary)',
              color: message.trim() ? 'var(--bg-primary)' : 'var(--text-muted)',
            }}
            aria-label="Send message"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
              />
            </svg>
          </button>
        </div>
        <p
          className="text-xs text-center mt-2"
          style={{ color: 'var(--text-muted)' }}
        >
          Powered by TinyLlama fine-tuned on Shakespeare
        </p>
      </form>
    </div>
  );
}
