import { useEffect, useRef } from 'react';

export default function MessageList({ messages, isLoading }) {
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  if (messages.length === 0 && !isLoading) {
    return (
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="text-center max-w-md">
          <div
            className="w-16 h-16 mx-auto mb-4 rounded-2xl flex items-center justify-center"
            style={{ backgroundColor: 'var(--bg-tertiary)' }}
          >
            <svg
              className="w-8 h-8"
              style={{ color: 'var(--text-muted)' }}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
              />
            </svg>
          </div>
          <h3
            className="text-lg font-semibold mb-2"
            style={{ color: 'var(--text-primary)' }}
          >
            Start a conversation
          </h3>
          <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
            Ask TinyLlama to write something in Shakespeare's style. Try prompts like
            "Write a sonnet about technology" or "Describe modern life as Shakespeare would."
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-y-auto p-4 md:p-6">
      <div className="max-w-3xl mx-auto space-y-6">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex message-animate ${
              message.role === 'user' ? 'justify-end' : 'justify-start'
            }`}
          >
            <div
              className={`max-w-[85%] md:max-w-[75%] rounded-2xl px-4 py-3 ${
                message.role === 'user' ? 'rounded-br-md' : 'rounded-bl-md'
              }`}
              style={{
                backgroundColor:
                  message.role === 'user'
                    ? 'var(--text-primary)'
                    : 'var(--bg-tertiary)',
                color:
                  message.role === 'user'
                    ? 'var(--bg-primary)'
                    : 'var(--text-primary)',
              }}
            >
              <p className="text-sm leading-relaxed whitespace-pre-wrap">
                {message.content}
              </p>
            </div>
          </div>
        ))}

        {isLoading && (
          <div className="flex justify-start message-animate">
            <div
              className="rounded-2xl rounded-bl-md px-4 py-3"
              style={{ backgroundColor: 'var(--bg-tertiary)' }}
            >
              <div className="flex gap-1.5">
                <span
                  className="w-2 h-2 rounded-full loading-dot"
                  style={{ backgroundColor: 'var(--text-muted)' }}
                />
                <span
                  className="w-2 h-2 rounded-full loading-dot"
                  style={{ backgroundColor: 'var(--text-muted)' }}
                />
                <span
                  className="w-2 h-2 rounded-full loading-dot"
                  style={{ backgroundColor: 'var(--text-muted)' }}
                />
              </div>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>
    </div>
  );
}
