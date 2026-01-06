// Settings.jsx
import { useState } from "react";
import "../../css/utilities.css";
import defaultImage from "../assets/default.jpg";
import Profile from "../components/Profile";

export default function Settings() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    gender: "",
    major: "",
    houses: ["Mary Lyon", "Mary Lyon", "Mary Lyon"],
    status: "",
    avatar: defaultImage,
  });

  const [submittedData, setSubmittedData] = useState(null);
  const [activeSection, setActiveSection] = useState("profiles");

  const houseOptions = ["Mary Lyon", "Crab Tree", "Dwight", "Leech"];
  const statusOptions = [
    "Looking for roommate",
    "Have roommate",
    "Not seeking roommate",
  ];
  const genderOptions = ["male", "female", "private"];

  function handleInput(e) {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  }

  function handleHouseChange(idx, value) {
    setFormData((prev) => {
      const newHouses = [...prev.houses];
      newHouses[idx] = value;
      return { ...prev, houses: newHouses };
    });
  }

  function handleAvatar(e) {
    const file = e.target.files[0];
    if (file) {
      if (formData.avatar !== defaultImage) {
        URL.revokeObjectURL(formData.avatar);
      }
      const imageUrl = URL.createObjectURL(file);
      setFormData((prev) => ({ ...prev, avatar: imageUrl }));
    }
  }

  function handleSubmit() {
    setSubmittedData(formData);
  }

  function handleActiveSection(section) {
    setActiveSection(section);
  }

  function triggerFileInput() {
    document.getElementById("avatar").click();
  }

  return (
    <section className="settings">
      <div className="container grid">
        <div className="card p-3">
          <div>
            <ul className="list-unstyled">
              <li>
                <a
                  className={activeSection === "profiles" ? "active" : ""}
                  href=""
                  onClick={(e) => {
                    e.preventDefault();
                    handleActiveSection("profiles");
                  }}
                >
                  Profiles
                </a>
              </li>
              <li>
                <a
                  className={activeSection === "passwords" ? "active" : ""}
                  href=""
                  onClick={(e) => {
                    e.preventDefault();
                    handleActiveSection("passwords");
                  }}
                >
                  Passwords
                </a>
              </li>
              <li>
                <a
                  className={activeSection === "permission" ? "active" : ""}
                  href=""
                  onClick={(e) => {
                    e.preventDefault();
                    handleActiveSection("permission");
                  }}
                >
                  Permission
                </a>
              </li>
            </ul>
            <button type="button" className="btn btn-danger">
              Log out
            </button>
          </div>
        </div>
        {activeSection === "profiles" && (
          <Profile
            handleAvatar={handleAvatar}
            triggerFileInput={triggerFileInput}
            avatar={formData.avatar}
            handleInput={handleInput}
            handleHouseChange={handleHouseChange}
            handleSubmit={handleSubmit}
            firstName={formData.firstName}
            lastName={formData.lastName}
            major={formData.major}
            gender={formData.gender}
            houses={formData.houses}
            status={formData.status}
            genderOptions={genderOptions}
            statusOptions={statusOptions}
            houseOptions={houseOptions}
          />
        )}
      </div>
    </section>
  );
}
