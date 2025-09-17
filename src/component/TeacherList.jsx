import React from "react";
import "../styles/teacherList.css";
import User from "../assets/manager.png";

const teachers = [
  {
    image: User,
    name: "Amit Patel",
    duration: "20 hourse lession",
    cost: "100",
  },
  {
    image: User,
    name: "Amit Patel",
    duration: "20 hourse lession",
    cost: "100",
  },
  {
    image: User,
    name: "Amit Patel",
    duration: "20 hourse lession",
    cost: "100",
  },
  {
    image: User,
    name: "Amit Patel",
    duration: "20 hourse lession",
    cost: "100",
  },
  {
    image: User,
    name: "Amit Patel",
    duration: "20 hourse lession",
    cost: "100",
  },
  {
    image: User,
    name: "Amit Patel",
    duration: "20 hourse lession",
    cost: "100",
  },
  {
    image: User,
    name: "Amit Patel",
    duration: "20 hourse lession",
    cost: "100",
  },
  {
    image: User,
    name: "Amit Patel",
    duration: "20 hourse lession",
    cost: "100",
  },
];
const TeacherList = () => {
  return (
    <div className="teacher--list">
      <div className="list--header">
        <h2>Teacher</h2>
        <select>
          <option value="english">English</option>
          <option value="hindi">Hindi</option>
        </select>
      </div>
      <div className="list--container">
        {teachers.map((teacher) => (
          <div className="list">
            <div className="teacher-details">
              <img src={teacher.User} alt={teacher.name} />
              <h2>{teacher.name}</h2>
            </div>
            <span>{teacher.duration}</span>
            <span>{teacher.cost}</span>
            <span className="teacher--todo"></span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TeacherList;
