const STORAGE_KEY = 'tinyllama_chat_history';
const MAX_CHATS = 5;

export function getStoredChats() {
    try {
        const stored = localStorage.getItem(STORAGE_KEY);
        return stored ? JSON.parse(stored) : [];
    } catch (error) {
        console.error('Error reading from localStorage:', error);
        return [];
    }
}

export function saveChat(chat) {
    try {
        const chats = getStoredChats();

        // Check if chat already exists (by id)
        const existingIndex = chats.findIndex(c => c.id === chat.id);

        if (existingIndex !== -1) {
            // Update existing chat
            chats[existingIndex] = chat;
        } else {
            // Add new chat at the beginning
            chats.unshift(chat);
        }

        // Keep only the last MAX_CHATS
        const trimmedChats = chats.slice(0, MAX_CHATS);

        localStorage.setItem(STORAGE_KEY, JSON.stringify(trimmedChats));
        return trimmedChats;
    } catch (error) {
        console.error('Error saving to localStorage:', error);
        return getStoredChats();
    }
}

export function deleteChat(chatId) {
    try {
        const chats = getStoredChats();
        const filteredChats = chats.filter(c => c.id !== chatId);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(filteredChats));
        return filteredChats;
    } catch (error) {
        console.error('Error deleting from localStorage:', error);
        return getStoredChats();
    }
}

export function generateChatId() {
    return `chat_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}
