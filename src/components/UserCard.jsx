import axios from "axios";
import { BASE_URL } from "../utils/constants";
import { useDispatch } from "react-redux";
import { removeUserFromFeed } from "../utils/feedSlice";

const UserCard = ({ user, showActions = true }) => {
  const { _id, firstName, lastName, photoUrl, age, gender, about } = user;
  const dispatch = useDispatch();

  const handleSendRequest = async (status, userId) => {
    try {
      const res = await axios.post(
        BASE_URL + "/request/send/" + status + "/" + userId,
        {},
        { withCredentials: true },
      );
      dispatch(removeUserFromFeed(userId));
    } catch (err) {}
  };
  return (
    <div className="card bg-base-300 w-96 h-125 shadow-xl">
      <figure className="w-full h-72 shrink-0">
        <img
          src={photoUrl}
          alt="photo"
          className="w-full h-full object-cover"
        />
      </figure>
      <div className="card-body">
        <h2 className="card-title block truncate">
          {firstName + " " + lastName}
        </h2>
        {age && gender && <p className="grow-0">{age + ", " + gender}</p>}
        <p
          className="grow-0 shrink-0 line-clamp-2 wrap-anywhere"
          onMouseEnter={(e) => {
            // Show the full text on hover only when it is actually cut off
            const el = e.currentTarget;
            el.title = el.scrollHeight > el.clientHeight ? about : "";
          }}
        >
          {about}
        </p>
        {showActions && (
          <div className="card-actions justify-center mt-auto">
            <button
              className="btn btn-primary"
              onClick={() => handleSendRequest("ignored", _id)}
            >
              Ignore
            </button>
            <button
              className="btn btn-secondary"
              onClick={() => handleSendRequest("interested", _id)}
            >
              Interested
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
export default UserCard;
