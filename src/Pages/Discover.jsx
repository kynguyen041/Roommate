import React from "react";
import "../../css/utilities.css";
import defaultImage from "../assets/default.jpg";
import UserCard from "../components/UserCard";
export default function Discover() {
  const users = [
    {
      id: 1,
      firstName: "Emma",
      lastName: "Rodriguez",
      gender: "female",
      major: "Computer Science",
      houses: ["Leech", "Dwight", "Crabtree"],
      status: "Looking for roommate",
      avatar: defaultImage,
    },
    {
      id: 2,
      firstName: "Liam",
      lastName: "Chen",
      gender: "male",
      major: "Mechanical Engineering",
      houses: ["Mary Lyon", "Leech", "Dwight"],
      status: "Looking for roommate",
      avatar: defaultImage,
    },
    {
      id: 3,
      firstName: "Sophia",
      lastName: "Patel",
      gender: "female",
      major: "Biology",
      houses: ["Crabtree", "Mary Lyon", "Leech"],
      status: "Have roommate",
      avatar: defaultImage,
    },
    {
      id: 4,
      firstName: "Noah",
      lastName: "Johnson",
      gender: "male",
      major: "Business Management",
      houses: ["Dwight", "Crabtree", "Mary Lyon"],
      status: "Looking for roommate",
      avatar: defaultImage,
    },
    {
      id: 5,
      firstName: "Olivia",
      lastName: "Martinez",
      gender: "female",
      major: "Psychology",
      houses: ["Leech", "Mary Lyon", "Dwight"],
      status: "Not seeking roommate",
      avatar: defaultImage,
    },
    {
      id: 6,
      firstName: "Ethan",
      lastName: "Kim",
      gender: "private",
      major: "Economics",
      houses: ["Mary Lyon", "Crabtree", "Dwight"],
      status: "Looking for roommate",
      avatar: defaultImage,
    },
    {
      id: 7,
      firstName: "Ava",
      lastName: "Thompson",
      gender: "female",
      major: "Nursing",
      houses: ["Dwight", "Leech", "Crabtree"],
      status: "Have roommate",
      avatar: defaultImage,
    },
    {
      id: 8,
      firstName: "Mason",
      lastName: "Williams",
      gender: "male",
      major: "Environmental Science",
      houses: ["Crabtree", "Dwight", "Mary Lyon"],
      status: "Looking for roommate",
      avatar: defaultImage,
    },
    {
      id: 9,
      firstName: "Isabella",
      lastName: "Garcia",
      gender: "female",
      major: "Communications",
      houses: ["Leech", "Crabtree", "Mary Lyon"],
      status: "Looking for roommate",
      avatar: defaultImage,
    },
    {
      id: 10,
      firstName: "James",
      lastName: "Brown",
      gender: "male",
      major: "Civil Engineering",
      houses: ["Mary Lyon", "Leech", "Dwight"],
      status: "Not seeking roommate",
      avatar: defaultImage,
    },
    {
      id: 11,
      firstName: "Mia",
      lastName: "Lee",
      gender: "private",
      major: "Mathematics",
      houses: ["Dwight", "Mary Lyon", "Crabtree"],
      status: "Looking for roommate",
      avatar: defaultImage,
    },
    {
      id: 12,
      firstName: "Lucas",
      lastName: "Anderson",
      gender: "male",
      major: "Marketing",
      houses: ["Crabtree", "Leech", "Dwight"],
      status: "Have roommate",
      avatar: defaultImage,
    },
    {
      id: 13,
      firstName: "Charlotte",
      lastName: "Nguyen",
      gender: "female",
      major: "Chemistry",
      houses: ["Mary Lyon", "Dwight", "Leech"],
      status: "Looking for roommate",
      avatar: defaultImage,
    },
    {
      id: 14,
      firstName: "Benjamin",
      lastName: "Davis",
      gender: "male",
      major: "Political Science",
      houses: ["Leech", "Crabtree", "Mary Lyon"],
      status: "Looking for roommate",
      avatar: defaultImage,
    },
    {
      id: 15,
      firstName: "Amelia",
      lastName: "Wilson",
      gender: "female",
      major: "Public Health",
      houses: ["Dwight", "Mary Lyon", "Crabtree"],
      status: "Have roommate",
      avatar: defaultImage,
    },
  ];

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
