# Registry System Usage Guide

## Overview

The Registry system provides a flexible way to register and manage different types of functionalities in the application. Components can be registered by type and automatically displayed in appropriate locations.

## How It Works

### 1. Registry Class (`src/Registry.js`)

- Singleton pattern for managing registered components
- Supports registration by type (e.g., `HEADER_ACTION`)
- Provides methods to register, retrieve, and manage components

### 2. Registration File (`src/registrations.js`)

- Central location for all component registrations
- Must be imported early in the application lifecycle
- Currently supports `HEADER_ACTION` type

### 3. Consumer Components

- Components like `Header.js` automatically load and display registered items
- No need to modify consumer components when adding new functionalities

## Adding New HEADER_ACTION Items

To add a new button or functionality to the header:

1. **Create your component** (e.g., `src/components/MyButton.js`):

```javascript
import React from "react";

function MyButton() {
  const handleClick = () => {
    // Your functionality here
  };

  return (
    <button className="my-button" onClick={handleClick}>
      My Button
    </button>
  );
}

export default MyButton;
```

2. **Register it in `src/registrations.js`**:

```javascript
import MyButton from "./components/MyButton";

registry.register("HEADER_ACTION", "my-button", {
  component: MyButton,
  order: 3, // Controls display order (lower = first)
  title: "My Button",
  description: "Description of what this button does",
});
```

3. **Add CSS styles** for your button in `src/App.css`

That's it! Your button will automatically appear in the header.

## Registry API

### `registry.register(type, id, config)`

Register a new component.

- `type`: String - The category (e.g., 'HEADER_ACTION')
- `id`: String - Unique identifier
- `config`: Object - Configuration including component, order, etc.

### `registry.getByType(type)`

Get all registered items of a specific type.

### `registry.get(type, id)`

Get a specific registered item.

### `registry.unregister(type, id)`

Remove a registered item.

### `registry.has(type, id)`

Check if an item is registered.

## Current Registered Items

- **Plus Button** (`plus-button`): Add new items functionality
- **Search Button** (`search-button`): Search functionality (example)

## Benefits

1. **Extensibility**: Easy to add new functionalities without modifying existing code
2. **Modularity**: Components are self-contained and reusable
3. **Order Control**: Use the `order` property to control display sequence
4. **Type Safety**: Components are organized by type for better management
5. **Future-Proof**: New types can be easily added for other areas of the app

## Future Enhancements

The Registry system can be extended to support:

- `SIDEBAR_ACTION` for sidebar buttons
- `FOOTER_ACTION` for footer components
- `MODAL_ACTION` for modal functionalities
- `TOOLBAR_ACTION` for toolbar items
- And more...
