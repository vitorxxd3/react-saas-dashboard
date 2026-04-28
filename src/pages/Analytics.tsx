import { useEffect, useState } from "react";
import Skeleton from "../components/Skeleton";

export default function Analytics() {
  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => { // simula delay real
      fetch("https://jsonplaceholder.typicode.com/users")
        .then((res) => res.json())
        .then((data) => {
          setUsers(data);
          setLoading(false);
        });
    }, 1000);
  }, []);

  if (loading) return <Skeleton />;

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Analytics</h1>

      <div className="bg-white p-6 rounded-xl shadow">
        <ul className="space-y-2">
          {users.slice(0, 6).map((user) => (
            <li key={user.id} className="flex justify-between border-b pb-2">
              <span>{user.name}</span>
              <span className="text-gray-500">{user.email}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}