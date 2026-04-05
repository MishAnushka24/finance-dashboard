import { useState, useEffect } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

function App() {
  const [dark, setDark] = useState(true);
  const [role, setRole] = useState("viewer");
  const [search, setSearch] = useState("");

  const [data, setData] = useState(() => {
    const saved = localStorage.getItem("transactions");
    return saved
      ? JSON.parse(saved)
      : [
          { id: 1, date: "1 Apr", amount: 5000, category: "Salary", type: "income" },
          { id: 2, date: "2 Apr", amount: 200, category: "Food", type: "expense" },
          { id: 3, date: "3 Apr", amount: 1000, category: "Shopping", type: "expense" },
        ];
  });

  useEffect(() => {
    localStorage.setItem("transactions", JSON.stringify(data));
  }, [data]);

  const chartData = [
    { name: "Jan", income: 4000, expense: 2400 },
    { name: "Feb", income: 3000, expense: 1398 },
    { name: "Mar", income: 5000, expense: 2800 },
    { name: "Apr", income: 4780, expense: 3908 },
  ];

  const income = data.filter(d => d.type === "income").reduce((a, b) => a + b.amount, 0);
  const expense = data.filter(d => d.type === "expense").reduce((a, b) => a + b.amount, 0);
  const balance = income - expense;

  const addTransaction = () => {
    const newTx = {
      id: Date.now(),
      date: "5 Apr",
      amount: 500,
      category: "New",
      type: "expense",
    };
    setData([...data, newTx]);
  };

  return (
    <div style={{
      display: "flex",
      minHeight: "100vh",
      background: dark ? "#0f172a" : "#f1f5f9",
      color: dark ? "white" : "black"
    }}>

      {/* Sidebar */}
      <div style={{
        width: "220px",
        background: "linear-gradient(to bottom, #6366f1, #8b5cf6)",
        color: "white",
        padding: "20px"
      }}>
        <h2>FinSet</h2>
        <p>Dashboard</p>
        <p>Transactions</p>
        <p>Analytics</p>
        <p>Settings</p>
      </div>

      {/* Main */}
      <div style={{ flex: 1, padding: "20px" }}>

        {/* Header */}
        <h1 style={{
          fontSize: "40px",
          fontWeight: "bold",
          background: "linear-gradient(to right, #6366f1, #8b5cf6)",
          WebkitBackgroundClip: "text",
          color: "transparent"
        }}>
          Welcome back, Anushka 👋
        </h1>

        {/* Controls */}
        <div style={{ marginTop: "10px" }}>
          <select onChange={(e) => setRole(e.target.value)}>
            <option value="viewer">Viewer</option>
            <option value="admin">Admin</option>
          </select>

          <button onClick={() => setDark(!dark)} style={{ marginLeft: "10px" }}>
            Toggle Mode
          </button>
        </div>

        {/* Cards */}
        <div style={{
          display: "flex",
          gap: "20px",
          marginTop: "20px",
          flexWrap: "wrap"
        }}>
          <Card title="Balance" value={`₹${balance}`} />
          <Card title="Income" value={`₹${income}`} />
          <Card title="Expense" value={`₹${expense}`} />
        </div>

        {/* Chart */}
        <div style={{
          background: "white",
          color: "black",
          padding: "20px",
          borderRadius: "10px",
          marginTop: "30px",
          boxShadow: "0 4px 20px rgba(0,0,0,0.2)"
        }}>
          <h2>Money Flow</h2>

          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={chartData}>
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="income" />
              <Bar dataKey="expense" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Transactions */}
        <div style={{
          background: "white",
          color: "black",
          padding: "20px",
          borderRadius: "10px",
          marginTop: "30px"
        }}>
          <h2>Transactions</h2>

          <input
            placeholder="Search category..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{ padding: "8px", marginBottom: "10px", width: "100%" }}
          />

          <table style={{ width: "100%" }}>
            <thead>
              <tr>
                <th>Date</th>
                <th>Amount</th>
                <th>Category</th>
                <th>Type</th>
              </tr>
            </thead>

            <tbody>
              {data
                .filter((t) =>
                  t.category.toLowerCase().includes(search.toLowerCase())
                )
                .map((t) => (
                  <tr key={t.id} style={{ textAlign: "center" }}>
                    <td>{t.date}</td>
                    <td>₹{t.amount}</td>
                    <td>{t.category}</td>
                    <td style={{ color: t.type === "income" ? "green" : "red" }}>
                      {t.type}
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>

        {/* Admin Button */}
        {role === "admin" && (
          <button onClick={addTransaction} style={{
            marginTop: "20px",
            padding: "10px 20px",
            background: "#6366f1",
            color: "white",
            border: "none",
            borderRadius: "5px"
          }}>
            Add Transaction
          </button>
        )}

      </div>
    </div>
  );
}

function Card({ title, value }) {
  return (
    <div style={{
      background: "white",
      color: "black",
      padding: "20px",
      borderRadius: "12px",
      width: "160px",
      boxShadow: "0 4px 20px rgba(0,0,0,0.2)",
      textAlign: "center"
    }}>
      <h4>{title}</h4>
      <h2 style={{ fontSize: "24px", fontWeight: "bold" }}>{value}</h2>
    </div>
  );
}

export default App;