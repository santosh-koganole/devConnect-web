const UserCard = ({ user }) => {
  const { firstName, lastName, photoUrl, age, gender, about } = user;
  return (
    <div className="card bg-base-300 w-96 h-[500px] shadow-xl">
      <figure className="w-full h-80 shrink-0">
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
        <p className="grow-0 line-clamp-3">{about}</p>
        <div className="card-actions justify-center mt-auto">
          <button className="btn btn-primary">Ignore</button>
          <button className="btn btn-secondary">Interested</button>
        </div>
      </div>
    </div>
  );
};
export default UserCard;
