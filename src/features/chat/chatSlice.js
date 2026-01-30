import { createSlice } from "@reduxjs/toolkit";

const initialState = {
 contacts: [
  { id: 1, name: "Rahul", number: "9876543210" },
  { id: 2, name: "Sanjana", number: "9123456780" },
  { id: 3, name: "Akash", number: "9988776655" },
],
  activeContactId: 1,
  messages: {
    1: [],
    2: [],
    3: [],
  },
};

const chatSlice = createSlice({
  name: "chat",
  initialState,
  reducers: {
    selectContact: (state, action) => {
      state.activeContactId = action.payload;
    },
    sendMessage: (state, action) => {
      const { contactId, message } = action.payload;
      state.messages[contactId].push(message);
    },
  },
});

export const { selectContact, sendMessage } = chatSlice.actions;
export default chatSlice.reducer;