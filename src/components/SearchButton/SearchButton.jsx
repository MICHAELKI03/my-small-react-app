import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { SearchIcon } from "../icons";
import { setSearchText } from "../../store/searchSlice";
import "./SearchButton.scss";
import "../shared/Popup.scss";

/**
 * Search Button component - Example of how to add new HEADER_ACTION items
 * This demonstrates the extensibility of the Registry system
 */
const SearchButton = () => {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchValue, setSearchValue] = useState("");
  const dispatch = useDispatch();

  const handleSearchClick = () => {
    setIsSearchOpen(true);
  };

  const handleCloseSearch = () => {
    setIsSearchOpen(false);
    setSearchValue("");
  };

  const handleSearchSubmit = () => {
    if (searchValue.trim()) {
      dispatch(setSearchText(searchValue.trim()));
      handleCloseSearch();
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      handleSearchSubmit();
    }
  };

  const handleInputChange = (e) => {
    setSearchValue(e.target.value);
  };

  return (
    <>
      <button className="search-button" onClick={handleSearchClick}>
        <SearchIcon className="search-icon" />
      </button>

      {isSearchOpen && (
        <div className="popup-overlay" onClick={(e) => e.stopPropagation()}>
          <div
            className="popup-content search-popup-content"
            onClick={(e) => e.stopPropagation()}
          >
            <button className="close-button" onClick={handleCloseSearch}>
              ×
            </button>
            <div className="search-header">
              <h3>Search</h3>
            </div>
            <div className="search-body">
              <input
                type="text"
                placeholder="Search by name/email..."
                className="search-input"
                value={searchValue}
                onChange={handleInputChange}
                onKeyPress={handleKeyPress}
                autoFocus
              />
              <div className="search-actions">
                <button className="ok-button" onClick={handleSearchSubmit}>
                  OK
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default SearchButton;
