import React from "react";
import { useView } from "../../contexts/ViewContext";
import ViewToggle from "../ViewToggle/ViewToggle.jsx";

const ViewToggleWrapper = () => {
  const { currentView, changeView } = useView();

  return <ViewToggle currentView={currentView} onViewChange={changeView} />;
};

export default ViewToggleWrapper;
