export default function User({ user }) {
  return (
    <div>
      <img src={user.avatar_url} alt={user.name} width="100" />
      <h2>{user.name}</h2>
      <p>{user.bio}</p>
    </div>
  );
}
