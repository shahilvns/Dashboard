import React from "react";
import ContentHeader from "./ContentHeader";
import TeacherList from "./TeacherList";
import Card from "./Card";
import "../styles/content.css";

const Content = () => {
  return (
    <div className="content">
      <ContentHeader />
      <Card />
      <TeacherList />
    </div>
  );
};

export default Content;
