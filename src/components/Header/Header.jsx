import React from "react";
import registry from "../../Registry";
import "./Header.scss";

const Header = () => {
  // Get all HEADER_ACTION items from the registry
  const headerActions = registry.getByType("HEADER_ACTION");

  // Sort by order property (lower numbers first)
  const sortedActions = headerActions.sort(
    (a, b) => (a.order || 0) - (b.order || 0)
  );

  return (
    <>
      <header className="App-header">
        <div className="header-content">
          <h1 className="header-title">My App</h1>
          <div className="header-actions">
            {sortedActions.map((action) => {
              const ActionComponent = action.component;
              return <ActionComponent key={action.id} />;
            })}
          </div>
        </div>
        <div className="hero-section">
          <div className="hero-content">
            <h2>Welcome to Our App</h2>
            <p>This is the main content area of the application.</p>
          </div>
        </div>
      </header>
    </>
  );
};

export default Header;
