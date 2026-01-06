// components/SearchBar.jsx
import React, { useState } from "react";
import "../../css/utilities.css";

export default function SearchBar({ placeholder = "Search..." }) {
  const [searchTerm, setSearchTerm] = useState("");

  function handleChange(e) {
    const value = e.target.value;
    setSearchTerm(value);
  }

  function handleClear() {
    setSearchTerm("");
  }

  function handleSubmit(e) {
    e.preventDefault();
    console.log("Searching for:", searchTerm);
  }

  return (
    <div className="search-bar my-4 mx-auto w-25 d-flex">
      <form onSubmit={handleSubmit}>
        <div className="position-relative d-flex align-items-center">
          <i className="fas fa-search search-icon"></i>
          <input
            type="text"
            className="search-input"
            placeholder={placeholder}
            value={searchTerm}
            onChange={handleChange}
          />
          {searchTerm && (
            <button
              type="button"
              className="clear-button"
              onClick={handleClear}
              aria-label="Clear search"
            >
              <i className="fas fa-times"></i>
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
