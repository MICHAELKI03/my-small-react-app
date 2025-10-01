import registry from "./Registry";
// import PlusButton from "./components/PlusButton/PlusButton.jsx";
import SearchButton from "./components/SearchButton/SearchButton.jsx";
import ViewToggleWrapper from "./components/ViewToggleWrapper/ViewToggleWrapper.jsx";

/**
 * This file registers all functionalities in the Registry
 * Import this file early in the application to ensure all registrations are loaded
 */

// Register the Plus Button as a HEADER_ACTION
// registry.register("HEADER_ACTION", "plus-button", {
//   component: PlusButton,
//   order: 1, // Lower numbers appear first
//   title: "Add Item",
//   description: "Add a new item to the application",
// });

// Register the Search Button as a HEADER_ACTION - demonstrates extensibility!
registry.register("HEADER_ACTION", "search-button", {
  component: SearchButton,
  order: 2,
  title: "Search",
  description: "Search through items",
});

// Register the View Toggle Button as a HEADER_ACTION
registry.register("HEADER_ACTION", "view-toggle", {
  component: ViewToggleWrapper,
  order: 0, // First in order to appear leftmost
  title: "Toggle View",
  description: "Switch between card and grid view",
});

// Future HEADER_ACTION registrations can be added here
// Just import the component and register it with a unique ID and order
// The Header component will automatically display all registered HEADER_ACTION items

export default registry;
