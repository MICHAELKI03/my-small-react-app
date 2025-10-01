# Icons

This directory contains reusable SVG icon components that have been extracted from inline SVG elements throughout the application.

## Available Icons

- **PlusIcon** - Plus/Add icon used in the PlusButton component
- **SearchIcon** - Search/Magnifying glass icon used in the SearchButton component
- **CardsIcon** - Cards view icon used in the ViewToggle component
- **GridIcon** - Grid view icon used in the ViewToggle component

## Usage

Import icons from the main index file:

```jsx
import { PlusIcon, SearchIcon, CardsIcon, GridIcon } from '../icons';

// Use with custom props
<PlusIcon className="my-icon" width="24" height="24" />

// Icons inherit currentColor by default
<SearchIcon className="search-icon" />
```

## Icon Component Structure

Each icon component:

- Accepts a `className` prop for styling
- Spreads additional props to the SVG element
- Uses `currentColor` for stroke/fill to inherit text color
- Maintains original viewBox and styling attributes

## Benefits

- **Reusability**: Icons can be easily reused across components
- **Maintainability**: Single source of truth for each icon
- **Consistency**: Standardized prop interface across all icons
- **Flexibility**: Easy to modify styling via props or CSS classes
