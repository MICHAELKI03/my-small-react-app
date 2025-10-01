import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  searchText: "",
  searchHistory: [],
  isVisible: false,
};

const searchSlice = createSlice({
  name: "search",
  initialState,
  reducers: {
    setSearchText: (state, action) => {
      state.searchText = action.payload;
      // Show the SearchDisplay when a search is performed
      if (action.payload) {
        state.isVisible = true;
      }
      // Add to history if it's not empty
      if (action.payload) {
        // Remove the search term if it already exists anywhere in the history
        const existingIndex = state.searchHistory.indexOf(action.payload);
        if (existingIndex !== -1) {
          state.searchHistory.splice(existingIndex, 1);
        }
        // Add to the front of the history
        state.searchHistory.unshift(action.payload);
        // Keep only the last 10 searches
        if (state.searchHistory.length > 10) {
          state.searchHistory.pop();
        }
      }
    },
    clearSearch: (state) => {
      state.searchText = "";
    },
    clearSearchHistory: (state) => {
      state.searchHistory = [];
    },
    hideSearchDisplay: (state) => {
      state.isVisible = false;
    },
  },
});

// Selector to get searchText from state
export const selectSearchText = (state) => state.search.searchText;

export const {
  setSearchText,
  clearSearch,
  clearSearchHistory,
  hideSearchDisplay,
} = searchSlice.actions;
export default searchSlice.reducer;
