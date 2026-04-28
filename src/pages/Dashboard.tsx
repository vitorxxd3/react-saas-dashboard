import Card from "../components/Card";
import { motion } from "framer-motion";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const data = [
  { name: "Jan", users: 400 },
  { name: "Feb", users: 800 },
  { name: "Mar", users: 1200 },
  { name: "Apr", users: 900 },
  { name: "May", users: 1700 },
];

export default function Dashboard() {
  return (
    <div>
      <h1 className="text-3xl font-semibold mb-8">Dashboard</h1>

      {/* CARDS */}

      <div className="grid grid-cols-3 gap-6 mb-8">
  
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: 0.1 }}
  >
    <Card>
      <p className="text-sm text-gray-500">Revenue</p>
      <h2 className="text-2xl font-semibold">$12,400</h2>
    </Card>
  </motion.div>

  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: 0.2 }}
  >
    <Card>
      <p className="text-sm text-gray-500">Users</p>
      <h2 className="text-2xl font-semibold">1,240</h2>
    </Card>
  </motion.div>

  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: 0.3 }}
  >
    <Card>
      <p className="text-sm text-gray-500">Growth</p>
      <h2 className="text-2xl font-semibold text-green-600">+18%</h2>
    </Card>
  </motion.div>

</div>

      {/* GRÁFICO */}
      <Card>
        <div className="flex justify-between mb-4">
          <h2 className="font-semibold">User Growth</h2>
          <span className="text-sm text-gray-500">Last 5 months</span>
        </div>

        <div className="w-full h-64">
          <ResponsiveContainer>
            <LineChart data={data}>
              <XAxis dataKey="name" stroke="#9ca3af" />
              <YAxis stroke="#9ca3af" />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="users"
                stroke="#6366f1"
                strokeWidth={3}
                dot={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </Card>
    </div>
  );
}