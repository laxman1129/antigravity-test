import { create } from 'zustand'
import axios from 'axios'

interface MessageState {
  message: string
  loading: boolean
  fetchMessage: () => Promise<void>
}

export const useMessageStore = create<MessageState>((set) => ({
  message: '',
  loading: false,
  fetchMessage: async () => {
    set({ loading: true })
    try {
      // Assuming backend runs on 8080.
      // In production/dev we might need proxy or CORS.
      // For now hardcoding localhost:8080.
      const response = await axios.get('http://localhost:8080/api/message')
      set({ message: response.data.content, loading: false })
    } catch (error) {
      console.error('Failed to fetch message:', error)
      set({ message: 'Error fetching message', loading: false })
    }
  },
}))
