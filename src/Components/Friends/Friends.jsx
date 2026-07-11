export default function Friends({ friends }) {
  return (
    <ul>
      {friends.map(({ avatar, name, isOnline, id }) => (
        <li key={id}>
          <span >{isOnline ? "онлайн" : "офлайн"}</span>

          <img src={avatar} alt="User avatar" width="48" />

          <p >{name}</p>
        </li>
      ))}
    </ul>
  );
}