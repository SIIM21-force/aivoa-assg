import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  selectedHcpId: null,
  chatHistory: [
    { role: 'agent', content: 'Hello! I am your Avimo CRM Agent powered by Groq. How can I help you log an interaction today?' }
  ],
  isAgentTyping: false
};

const interactionsSlice = createSlice({
  name: 'interactions',
  initialState,
  reducers: {
    setSelectedHcp: (state, action) => {
      state.selectedHcpId = action.payload;
    },
    addMessage: (state, action) => {
      state.chatHistory.push(action.payload);
    },
    setAgentTyping: (state, action) => {
      state.isAgentTyping = action.payload;
    }
  }
});

export const { setSelectedHcp, addMessage, setAgentTyping } = interactionsSlice.actions;
export default interactionsSlice.reducer;
