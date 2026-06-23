import { createContext, useContext, useEffect, useMemo, useReducer } from 'react'
import { generateId } from '../utils/id'
import { SEED_CHATS } from '../data/seedChats'
import { requestAiReply } from '../services/chatService'

const ChatContext = createContext(null)
const STORAGE_KEY = 'celume.chats'

function loadInitialChats() {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    if (stored) return JSON.parse(stored)
  } catch {
    // corrupt or unavailable storage — fall back to seed data below
  }
  return SEED_CHATS
}

const initialState = {
  chats: loadInitialChats(),
  typingChatId: null,
  searchQuery: '',
  categoryFilter: 'all',
}

function reducer(state, action) {
  switch (action.type) {
    case 'CREATE_CHAT': {
      const chat = {
        id: action.chatId,
        title: 'New chat',
        category: action.category ?? 'general',
        pinned: false,
        createdAt: Date.now(),
        updatedAt: Date.now(),
        messages: [],
      }
      return { ...state, chats: [chat, ...state.chats] }
    }
    case 'DELETE_CHAT': {
      const chats = state.chats.filter((c) => c.id !== action.chatId)
      return { ...state, chats }
    }
    case 'RENAME_CHAT': {
      const chats = state.chats.map((c) =>
        c.id === action.chatId ? { ...c, title: action.title } : c,
      )
      return { ...state, chats }
    }
    case 'TOGGLE_PIN': {
      const chats = state.chats.map((c) =>
        c.id === action.chatId ? { ...c, pinned: !c.pinned } : c,
      )
      return { ...state, chats }
    }
    case 'ADD_MESSAGE': {
      const chats = state.chats.map((c) => {
        if (c.id !== action.chatId) return c
        const messages = [...c.messages, action.message]
        const title =
          c.title === 'New chat' && action.message.role === 'user'
            ? action.message.content.slice(0, 40)
            : c.title
        return { ...c, messages, title, updatedAt: Date.now() }
      })
      return { ...state, chats }
    }
    case 'SET_TYPING':
      return { ...state, typingChatId: action.chatId }
    case 'SET_SEARCH':
      return { ...state, searchQuery: action.query }
    case 'SET_CATEGORY_FILTER':
      return { ...state, categoryFilter: action.categoryId }
    default:
      return state
  }
}

export function ChatProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState)

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state.chats))
    } catch {
      // ignore storage write failures (quota / private mode)
    }
  }, [state.chats])

  const createChat = (category) => {
    const chatId = generateId('chat')
    dispatch({ type: 'CREATE_CHAT', chatId, category })
    return chatId
  }
  const deleteChat = (chatId) => dispatch({ type: 'DELETE_CHAT', chatId })
  const renameChat = (chatId, title) => dispatch({ type: 'RENAME_CHAT', chatId, title })
  const togglePin = (chatId) => dispatch({ type: 'TOGGLE_PIN', chatId })
  const setSearchQuery = (query) => dispatch({ type: 'SET_SEARCH', query })
  const setCategoryFilter = (categoryId) => dispatch({ type: 'SET_CATEGORY_FILTER', categoryId })

  async function sendMessage(chatId, text, categoryOverride) {
    if (!text.trim()) return
    // categoryOverride covers create-then-send flows (e.g. "use prompt"), where the
    // chat was just created and isn't in `state` yet inside this closure.
    const category = categoryOverride ?? state.chats.find((c) => c.id === chatId)?.category ?? 'general'

    const userMessage = { id: generateId('msg'), role: 'user', content: text.trim(), timestamp: Date.now() }
    dispatch({ type: 'ADD_MESSAGE', chatId, message: userMessage })
    dispatch({ type: 'SET_TYPING', chatId })

    const reply = await requestAiReply(category, text.trim())

    const aiMessage = { id: generateId('msg'), role: 'ai', content: reply, timestamp: Date.now() }
    dispatch({ type: 'ADD_MESSAGE', chatId, message: aiMessage })
    dispatch({ type: 'SET_TYPING', chatId: null })
  }

  const filteredChats = useMemo(() => {
    return state.chats
      .filter((c) => state.categoryFilter === 'all' || c.category === state.categoryFilter)
      .filter((c) => c.title.toLowerCase().includes(state.searchQuery.trim().toLowerCase()))
      .sort((a, b) => Number(b.pinned) - Number(a.pinned) || b.updatedAt - a.updatedAt)
  }, [state.chats, state.categoryFilter, state.searchQuery])

  const value = {
    chats: state.chats,
    filteredChats,
    typingChatId: state.typingChatId,
    searchQuery: state.searchQuery,
    categoryFilter: state.categoryFilter,
    createChat,
    deleteChat,
    renameChat,
    togglePin,
    setSearchQuery,
    setCategoryFilter,
    sendMessage,
  }

  return <ChatContext.Provider value={value}>{children}</ChatContext.Provider>
}

export function useChat() {
  const ctx = useContext(ChatContext)
  if (!ctx) throw new Error('useChat must be used within ChatProvider')
  return ctx
}
