import React from "react";
import "../../css/utilities.css";
import defaultImage from "../assets/default.jpg";
import UserCard from "../components/UserCard";
import { users } from "../data/user";

export default function Discover() {
  const [currentIndex, setCurrentIndex] = React.useState(0);

  function nextSlide() {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % users.length);
  }

  function prevSlide() {
    setCurrentIndex(
      (prevIndex) => (prevIndex - 1 + users.length) % users.length
    );
  }

  return (
    <section className="discover">
      <div className="container p-5 d-flex justify-content-center align-items-center gap-3">
        {/* Navigation Arrows */}
        <button className="slide-arrow" onClick={prevSlide}>
          &#10094;
        </button>
        <UserCard
          key={users[currentIndex].id}
          avatar={users[currentIndex].avatar}
          firstName={users[currentIndex].firstName}
          lastName={users[currentIndex].lastName}
          houses={users[currentIndex].houses}
        />
        <button className="slide-arrow" onClick={nextSlide}>
          &#10095;
        </button>
      </div>
    </section>
  );
}
