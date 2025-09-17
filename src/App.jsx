import React from "react";
import Sidebar from "./component/Sidebar";
import Content from "./component/Content";
import Profile from "./component/Profile";
import "./App.css";

const App = () => {
  return (
    <div className="dashboard">
      <Sidebar />
      <div className="dashboard-conent">
        <Content />
        <Profile />
      </div>
    </div>
  );
};

export default App;
