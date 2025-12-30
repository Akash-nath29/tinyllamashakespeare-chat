export default function ChatHistory({ chats, currentChatId, onSelectChat, onNewChat, onDeleteChat }) {
  return (
    <div
      className="w-64 h-full flex flex-col border-r"
      style={{
        backgroundColor: 'var(--bg-secondary)',
        borderColor: 'var(--border-color)',
      }}
    >
      {/* Header */}
      <div
        className="p-4 border-b"
        style={{ borderColor: 'var(--border-color)' }}
      >
        <button
          onClick={onNewChat}
          className="w-full py-2.5 px-4 rounded-lg font-medium text-sm transition-all duration-200 hover:opacity-90 flex items-center justify-center gap-2"
          style={{
            backgroundColor: 'var(--text-primary)',
            color: 'var(--bg-primary)',
          }}
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          New Chat
        </button>
      </div>

      {/* Chat List */}
      <div className="flex-1 overflow-y-auto p-2">
        {chats.length === 0 ? (
          <p
            className="text-sm text-center py-4"
            style={{ color: 'var(--text-muted)' }}
          >
            No recent chats
          </p>
        ) : (
          <div className="space-y-1">
            {chats.map((chat) => (
              <div
                key={chat.id}
                className={`group relative rounded-lg transition-all duration-200 ${
                  currentChatId === chat.id ? 'ring-1' : ''
                }`}
                style={{
                  backgroundColor: currentChatId === chat.id ? 'var(--bg-tertiary)' : 'transparent',
                  ringColor: 'var(--border-color)',
                }}
              >
                <button
                  onClick={() => onSelectChat(chat)}
                  className="w-full text-left p-3 rounded-lg hover:opacity-80 transition-opacity"
                >
                  <p
                    className="text-sm font-medium truncate pr-6"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {chat.title || 'New Chat'}
                  </p>
                  <p
                    className="text-xs mt-0.5 truncate"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    {chat.messages?.length || 0} messages
                  </p>
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onDeleteChat(chat.id);
                  }}
                  className="absolute top-2 right-2 p-1.5 rounded opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-500/10"
                  style={{ color: 'var(--text-muted)' }}
                  aria-label="Delete chat"
                >
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Footer */}
      <div
        className="p-3 border-t text-center"
        style={{ borderColor: 'var(--border-color)' }}
      >
        <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
          Last 5 chats saved
        </p>
      </div>
    </div>
  );
}
