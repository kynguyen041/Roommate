// Profile.jsx
import "../../css/utilities.css";

export default function Profile(props) {
  return (
    <div className="card">
      <div>
        <input
          type="file"
          id="avatar"
          accept="image/*"
          onChange={props.handleAvatar}
          className="avatar-input"
        />

        <div className="avatar-container" onClick={props.triggerFileInput}>
          <img
            src={props.avatar}
            alt="avatar"
            className="avatar-image rounded-circle"
          />

          <div className="avatar-overlay rounded-circle">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="40"
              height="40"
              fill="white"
              viewBox="0 0 16 16"
              className="upload-icon"
            >
              <path d="M.5 9.9a.5.5 0 0 1 .5.5v2.5a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-2.5a.5.5 0 0 1 1 0v2.5a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2v-2.5a.5.5 0 0 1 .5-.5z" />
              <path d="M7.646 1.146a.5.5 0 0 1 .708 0l3 3a.5.5 0 0 1-.708.708L8.5 2.707V11.5a.5.5 0 0 1-1 0V2.707L5.354 4.854a.5.5 0 1 1-.708-.708l3-3z" />
            </svg>
          </div>
        </div>
      </div>
      <div>
        <form>
          <div className="row my-3">
            <div className="col-6">
              <label htmlFor="fname" className="col-form-label">
                First Name
              </label>
              <input
                type="text"
                id="fname"
                name="firstName"
                value={props.firstName}
                onChange={props.handleInput}
              />
            </div>
            <div className="col-6">
              <label htmlFor="lname" className="form-label col-form-label">
                Last Name
              </label>
              <input
                type="text"
                id="lname"
                name="lastName"
                value={props.lastName}
                onChange={props.handleInput}
              />
            </div>
          </div>
          <div className="my-3">
            <label htmlFor="major" className="form-label">
              Major
            </label>
            <input
              type="text"
              id="major"
              name="major"
              value={props.major}
              onChange={props.handleInput}
            />
          </div>
          <div className="my-3">
            <label className="form-label">Gender</label>
            <select
              name="gender"
              value={props.gender}
              onChange={props.handleInput}
            >
              <option value="">Select gender</option>
              {props.genderOptions.map((gender) => (
                <option key={gender} value={gender}>
                  {gender}
                </option>
              ))}
            </select>
          </div>
          <div className="my-3">
            <label className="form-label">House(s)</label>
            {[0, 1, 2].map((idx) => (
              <select
                key={idx}
                value={props.houses[idx]}
                onChange={(e) => props.handleHouseChange(idx, e.target.value)}
              >
                {props.houseOptions.map((house) => (
                  <option key={house} value={house}>
                    {house}
                  </option>
                ))}
              </select>
            ))}
          </div>
          <div className="my-3">
            <label className="form-label">Status</label>
            <select
              name="status"
              value={props.status}
              onChange={props.handleInput}
            >
              <option value="">Select status</option>
              {props.statusOptions.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
          </div>
          <button type="button" className="btn btn-secondary">
            Save
          </button>
        </form>
      </div>
    </div>
  );
}
