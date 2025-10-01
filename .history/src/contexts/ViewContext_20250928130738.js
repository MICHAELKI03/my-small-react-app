import React, {
  createContext,
  useContext,
  useState,
  useTransition,
} from "react";

const ViewContext = createContext();

export const ViewProvider = ({ children }) => {
  const [currentView, setCurrentView] = useState("cards");
  const [isPending, startTransition] = useTransition();

  const changeView = (newView) => {
    startTransition(() => {
      setCurrentView(newView);
    });
  };

  return (
    <ViewContext.Provider value={{ currentView, changeView, isPending }}>
      {children}
    </ViewContext.Provider>
  );
};

export const useView = () => {
  const context = useContext(ViewContext);
  if (!context) {
    throw new Error("useView must be used within a ViewProvider");
  }
  return context;
};
