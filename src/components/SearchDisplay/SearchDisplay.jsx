import React from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  clearSearch,
  setSearchText,
  hideSearchDisplay,
} from "../../store/searchSlice";
import Colors from "../../constants/colors";

/**
 * SearchDisplay component - Shows the current search text from Redux store
 * This demonstrates that the Redux integration is working
 */
const SearchDisplay = () => {
  const { searchText, searchHistory, isVisible } = useSelector(
    (state) => state.search
  );
  const dispatch = useDispatch();

  const handleClearSearch = () => {
    dispatch(clearSearch());
  };

  const handleCloseDisplay = () => {
    dispatch(hideSearchDisplay());
  };

  const handleRerunSearch = (searchTerm) => {
    dispatch(setSearchText(searchTerm));
  };

  if (!isVisible || (!searchText && searchHistory.length === 0)) {
    return null;
  }

  return (
    <div
      style={{
        position: "fixed",
        top: "10px",
        right: "10px",
        background: Colors.background.overlayWhite,
        padding: "10px",
        borderRadius: "8px",
        boxShadow: `0 2px 8px ${Colors.shadow.medium}`,
        fontSize: "14px",
        zIndex: 1000,
        maxWidth: "250px",
      }}
    >
      {/* Close button for entire SearchDisplay */}
      <div
        style={{
          display: "flex",
          justifyContent: "flex-end",
          marginBottom: "5px",
        }}
      >
        <button
          onClick={handleCloseDisplay}
          disabled={searchText !== ""}
          style={{
            background:
              searchText !== ""
                ? Colors.background.disabled
                : Colors.text.secondary,
            color: searchText !== "" ? Colors.text.tertiary : Colors.text.white,
            border: "none",
            borderRadius: "4px",
            padding: "2px 6px",
            fontSize: "12px",
            cursor: searchText !== "" ? "not-allowed" : "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            minWidth: "18px",
            height: "18px",
          }}
          title={
            searchText !== ""
              ? "Clear search first to close display"
              : "Close search display"
          }
        >
          ×
        </button>
      </div>
      {searchText && (
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div>
            <strong>Current Search:</strong> "{searchText}"
          </div>
          <button
            onClick={handleClearSearch}
            style={{
              marginLeft: "10px",
              color: Colors.secondary.accent,
              fontSize: "12px",
              cursor: "pointer",
              textDecoration: "underline",
              background: "none",
              border: "none",
              fontFamily: "inherit",
            }}
            title="Clear search"
          >
            Clear
          </button>
        </div>
      )}
      {searchHistory.length > 0 && (
        <div style={{ marginTop: "8px" }}>
          <strong>Recent Searches:</strong>
          <ul style={{ margin: "4px 0", paddingLeft: "16px" }}>
            {searchHistory.slice(0, 3).map((term, index) => (
              <li key={index} style={{ fontSize: "12px", marginBottom: "2px" }}>
                <button
                  onClick={() => handleRerunSearch(term)}
                  style={{
                    background: "none",
                    border: "none",
                    color: Colors.secondary.accent,
                    cursor: "pointer",
                    fontSize: "12px",
                    padding: "0",
                    textDecoration: "underline",
                    fontFamily: "inherit",
                  }}
                  title={`Click to search for "${term}"`}
                >
                  "{term}"
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default SearchDisplay;
