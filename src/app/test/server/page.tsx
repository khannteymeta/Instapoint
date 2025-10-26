import User from "../user";
import MyAction from "./myAction";

export default async function Page() {
  const user = await (
    await fetch("https://api.github.com/users/sokeng99")
  ).json();

  console.log("User data fetched:", user);
  return (
    <>
      {user ? <User user={user} /> : <p>Loading...</p>}
      <h1>Hello World</h1>
      <MyAction />
    </>
  );
}
