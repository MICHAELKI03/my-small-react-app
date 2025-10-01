import "./registrations"; // Import registrations to ensure they are loaded
import Header from "./components/Header/Header.jsx";
import Body from "./components/Body/Body.jsx";
import SearchDisplay from "./components/SearchDisplay/SearchDisplay.jsx";
import { ViewProvider } from "./contexts/ViewContext";
import { Provider } from "react-redux";
import store from "./store/store";
import "./App.css";

const App = () => {
  return (
    <Provider store={store}>
      <div className="App">
        <ViewProvider>
          <Header />
          <Body />
          <SearchDisplay />
        </ViewProvider>
      </div>
    </Provider>
  );
};

export default App;
