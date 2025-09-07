import { createSlice } from '@reduxjs/toolkit'
import toast from 'react-hot-toast';

// A slice represents a piece of Redux state and all logic for it
export const pasteSlice = createSlice({
  name: 'paste',                                       // slice name → used in store
  initialState: {
    // Load pastes[array of paste objects] from localStorage if available, otherwise start with empty array
    pastes: localStorage.getItem("pastes")  
      ? JSON.parse(localStorage.getItem("pastes")) 
      : []
  },
  reducers: {
    // ---------------- CREATE ----------------
    addToPastes: (state, action) => {
      const paste = action.payload;                    // new paste object passed in
      state.pastes.push(paste);                        // add paste to state array
      localStorage.setItem("pastes", JSON.stringify(state.pastes)); // persist data
      toast.success("Paste created successfully");     // notify user
    },

    // ---------------- UPDATE ----------------
    updateToPastes: (state, action) => {
      const paste = action.payload;                    // updated paste object
      // find the index of paste we want to update by comparing IDs
      const index = state.pastes.findIndex(
        (item) => item._id === paste._id
      );
      if (index >= 0) {
        state.pastes[index] = paste;                   // replace old paste with new
        localStorage.setItem("pastes", JSON.stringify(state.pastes)); // persist changes
        toast.success("Paste updated successfully");   // notify user
      }
    },

    // ---------------- RESET ALL ----------------
    resetAllPastes: (state) => {
      state.pastes = [];                               // clear all pastes from memory
      localStorage.removeItem("pastes");               // clear storage as well
      toast.success("All pastes cleared");             // notify user
    },

    // ---------------- DELETE ----------------
    removeFromPastes: (state, action) => {
      const pasteID = action.payload;                  // ID of paste to be removed
      // find the index of paste with that ID
      const index = state.pastes.findIndex(
        (item) => item._id === pasteID
      );
      if (index >= 0) {
        state.pastes.splice(index, 1);                 // ✅ remove exactly 1 paste
        localStorage.setItem("pastes", JSON.stringify(state.pastes)); // persist changes
        toast.success("Paste deleted");                // notify user
      }
    }
  }
});

// Export action creators so components can call them
export const { addToPastes, updateToPastes, resetAllPastes, removeFromPastes } = pasteSlice.actions;

// Export reducer so it can be combined in store.js
export default pasteSlice.reducer;
