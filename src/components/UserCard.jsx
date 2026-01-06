import "../../css/utilities.css";
export default function UserCard(props) {
  return (
    <div className="card w-25">
      <div className="text-center">
        <img
          src={props.avatar}
          alt={`${props.firstName} ${props.lastName}`}
          className="avatar-image rounded-circle mb-3"
        />
        <h4 className="card-title">
          {props.firstName} {props.lastName}
        </h4>
      </div>
      <div className="houses-section">
        <h5 className="mb-2">Preferred Houses:</h5>
        <div className="houses-list text-start">
          {props.houses.map((house, idx) => (
            <span key={idx} className="badge bg-dark me-1">
              {house}
            </span>
          ))}
        </div>
      </div>
      <button className="btn btn-dark mt-3">see more</button>
    </div>
  );
}
