import { useEffect, useState } from "react";
import UserCard from "./components/UserCard";

function App() {
  const [userData, setUserData] = useState([]);
  useEffect(() => {
    getUserData();
  }, []);
  const getUserData = async () => {
    const data = await fetch("https://jsonplaceholder.typicode.com/users");
    const jsonData = await data.json();
    console.log(jsonData);
    setUserData(jsonData);
  };

  return (
    <div>
      {userData.map((user)=>(
        <UserCard
        key={user.id}
        name={user.name}
        email={user.email}
        city= {user.address.city}
        />
      ))}
    </div>
  );
}

export default App;
