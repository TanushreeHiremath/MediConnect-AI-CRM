import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

interface Message {
  sender: "user" | "ai";
  text: string;
}

interface ChatState {
  messages: Message[];
}

const initialState: ChatState = {
  messages: [
    {
      sender: "ai",
      text: "👋 Hi! Tell me about your interaction with the HCP, and I'll automatically extract the details.",
    },
  ],
};

const chatSlice = createSlice({
  name: "chat",

  initialState,

  reducers: {
    addMessage(state, action: PayloadAction<Message>) {
      state.messages.push(action.payload);
    },

    clearMessages(state) {
      state.messages = [];
    },
  },
});

export const { addMessage, clearMessages } = chatSlice.actions;

export default chatSlice.reducer;