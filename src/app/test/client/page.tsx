"use client";

import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";
import User from "../user";

export default function Page() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    async function fetchUser() {
      const response = await fetch("https://api.github.com/users/sokeng99");
      const data = await response.json();
      setUser(data);
    }

    fetchUser();
  }, []);

  return (
    <>
      {user ? <User user={user} /> : <p>Loading...</p>}
      <h1>Hello World</h1>
      <Button onClick={() => alert("Button clicked!")}>Click Me</Button>
    </>
  );
}
