import { useEffect, useState } from "react";
import Image from "../Image";
import Button from "../Button";
import {User} from "../../types";

const Content = () => {
  const [users, setUsers] = useState<User[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      const url = `${process.env.API_BASE_URL}/users`;
      const response = await fetch(url);
      const data = await response.json();
      setUsers(data);
    };

    fetchData();
  }, []);

  return (
    <div>
      <p>This app is bundled using Webpack</p>
      <Image />
      <Button />
      {users.map((user) => (
        <div key={user.id}>
          <span>{user.name}</span>
        </div>
      ))}
    </div>
  );
};

export default Content;
