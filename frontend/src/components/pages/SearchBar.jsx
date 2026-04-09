import React, { useState } from "react";
import "../pages/Searchbar.css";

export default function SearchBar() {
  const [query, setQuery] = useState("");

  return (
    <div className="search-page">

      {/* RESULT MESSAGE */}
      <p className="no-result">
        {query
          ? `YOUR SEARCH FOR "${query.toUpperCase()}" DID NOT YIELD ANY RESULTS.`
          : ""}
      </p>

      {/* INPUT */}
      <div className="search-input-wrapper">
        <input
          type="text"
          placeholder="SEARCH STORE..."
          value={query}
          onChange={(e) => setQuery(e.target.value.trimStart())}
          autoFocus
        />
      </div>

    </div>
  );
}