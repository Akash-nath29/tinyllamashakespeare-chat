import { useState, useEffect } from 'react';
import ThemeToggle from './components/ThemeToggle';
import ChatHistory from './components/ChatHistory';
import MessageList from './components/MessageList';
import MessageInput from './components/MessageInput';
import { generateResponse } from './utils/api';
import { getStoredChats, saveChat, deleteChat, generateChatId } from './utils/storage';

function App() {
  const [isDark, setIsDark] = useState(() => {
    const stored = localStorage.getItem('theme');
    if (stored) return stored === 'dark';
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  const [chats, setChats] = useState(() => getStoredChats());
  const [currentChat, setCurrentChat] = useState(null);
  const [messages, setMessages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // Apply theme to document
  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
  }, [isDark]);

  // Create new chat on first load if none exists
  useEffect(() => {
    if (!currentChat) {
      handleNewChat();
    }
  }, []);

  const handleNewChat = () => {
    const newChat = {
      id: generateChatId(),
      title: 'New Chat',
      messages: [],
      createdAt: new Date().toISOString(),
    };
    setCurrentChat(newChat);
    setMessages([]);
    setIsSidebarOpen(false);
  };

  const handleSelectChat = (chat) => {
    setCurrentChat(chat);
    setMessages(chat.messages || []);
    setIsSidebarOpen(false);
  };

  const handleDeleteChat = (chatId) => {
    const updatedChats = deleteChat(chatId);
    setChats(updatedChats);

    if (currentChat?.id === chatId) {
      if (updatedChats.length > 0) {
        handleSelectChat(updatedChats[0]);
      } else {
        handleNewChat();
      }
    }
  };

  const handleSendMessage = async (content) => {
    const userMessage = {
      id: `msg_${Date.now()}`,
      role: 'user',
      content,
      timestamp: new Date().toISOString(),
    };

    const newMessages = [...messages, userMessage];
    setMessages(newMessages);
    setIsLoading(true);

    try {
      const response = await generateResponse(content);

      const assistantMessage = {
        id: `msg_${Date.now()}_ai`,
        role: 'assistant',
        content: response,
        timestamp: new Date().toISOString(),
      };

      const updatedMessages = [...newMessages, assistantMessage];
      setMessages(updatedMessages);

      // Update chat title from first message
      const chatTitle =
        currentChat.title === 'New Chat'
          ? content.slice(0, 30) + (content.length > 30 ? '...' : '')
          : currentChat.title;

      const updatedChat = {
        ...currentChat,
        title: chatTitle,
        messages: updatedMessages,
        updatedAt: new Date().toISOString(),
      };

      setCurrentChat(updatedChat);
      const updatedChats = saveChat(updatedChat);
      setChats(updatedChats);
    } catch (error) {
      const errorMessage = {
        id: `msg_${Date.now()}_error`,
        role: 'assistant',
        content: 'Alas! An error hath occurred. Pray, ensure the backend server is running and try again.',
        timestamp: new Date().toISOString(),
      };

      setMessages([...newMessages, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div
      className="h-screen flex overflow-hidden transition-colors duration-300"
      style={{ backgroundColor: 'var(--bg-primary)' }}
    >
      {/* Mobile sidebar overlay */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-20 md:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div
        className={`fixed md:relative z-30 h-full transform transition-transform duration-300 md:transform-none ${
          isSidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        }`}
      >
        <ChatHistory
          chats={chats}
          currentChatId={currentChat?.id}
          onSelectChat={handleSelectChat}
          onNewChat={handleNewChat}
          onDeleteChat={handleDeleteChat}
        />
      </div>

      {/* Main content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Header */}
        <header
          className="flex items-center justify-between px-4 py-3 border-b"
          style={{
            backgroundColor: 'var(--bg-primary)',
            borderColor: 'var(--border-color)',
          }}
        >
          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="p-2 rounded-lg hover:opacity-70 transition-opacity md:hidden"
              style={{ color: 'var(--text-primary)' }}
              aria-label="Toggle sidebar"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
            <div>
              <h1
                className="text-lg font-semibold"
                style={{ color: 'var(--text-primary)' }}
              >
                TinyLlama Shakespeare
              </h1>
              <p
                className="text-xs hidden sm:block"
                style={{ color: 'var(--text-muted)' }}
              >
                AI-powered Shakespearean text generation
              </p>
            </div>
          </div>

          <ThemeToggle isDark={isDark} onToggle={() => setIsDark(!isDark)} />
        </header>

        {/* Messages */}
        <MessageList messages={messages} isLoading={isLoading} />

        {/* Input */}
        <MessageInput onSend={handleSendMessage} isLoading={isLoading} />
      </div>
    </div>
  );
}

export default App;
