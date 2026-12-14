import { useEffect, useMemo, useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import Heading from "./components/Heading";
import UpdateData from "./components/UpdateData";
import AddDataDialog from "./components/AddDataDialog";
import "./App.css";

const STORAGE_KEY = "healthAndFitness";
const PIE_COLORS = ["#83c99c", "#f4b65f"];

const readStoredRecords = () => {
  try {
    const storedRecords = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    return Array.isArray(storedRecords) ? storedRecords : [];
  } catch {
    return [];
  }
};

function App() {
  const [records, setRecords] = useState(readStoredRecords);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingRecord, setEditingRecord] = useState(null);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
  }, [records]);

  const sortedRecords = useMemo(
    () => [...records].sort((a, b) => b.date.localeCompare(a.date)),
    [records],
  );
  const recentRecords = sortedRecords.slice(0, 5);

  const weeklyData = useMemo(() => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return Array.from({ length: 7 }, (_, index) => {
      const date = new Date(today);
      date.setDate(today.getDate() - (6 - index));
      const dateKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
      const dayRecords = records.filter((record) => record.date === dateKey);

      return {
        date: dateKey,
        day: new Intl.DateTimeFormat("en", { weekday: "short" }).format(date),
        intake: dayRecords.reduce(
          (sum, record) => sum + Number(record.calorieIntake || 0),
          0,
        ),
        burned: dayRecords.reduce(
          (sum, record) => sum + Number(record.calorieBurned || 0),
          0,
        ),
      };
    });
  }, [records]);
  const hasWeeklyRecords = weeklyData.some((day) =>
    records.some((record) => record.date === day.date),
  );

  const pieData = useMemo(() => {
    const intake = records.reduce(
      (sum, record) => sum + Number(record.calorieIntake || 0),
      0,
    );
    const burned = records.reduce(
      (sum, record) => sum + Number(record.calorieBurned || 0),
      0,
    );
    if (intake === 0 && burned === 0) return [{ name: "No data", value: 1 }];
    return [
      { name: "Calories Intake", value: intake },
      { name: "Calories Burned", value: burned },
    ];
  }, [records]);

  const openAddDialog = () => {
    setEditingRecord(null);
    setDialogOpen(true);
  };

  const openEditDialog = (record) => {
    setEditingRecord(record);
    setDialogOpen(true);
  };

  const handleSave = (data) => {
    if (editingRecord) {
      setRecords((current) =>
        current.map((record) =>
          record.id === editingRecord.id ? { ...data, id: record.id } : record,
        ),
      );
    } else {
      setRecords((current) => [
        ...current,
        { ...data, id: crypto.randomUUID() },
      ]);
    }
    setDialogOpen(false);
    setEditingRecord(null);
  };

  const handleDelete = (id) => {
    setRecords((current) => current.filter((record) => record.id !== id));
  };

  return (
    <main className="app-shell">
      <header className="topbar">
        <Heading title="Health And Fitness Tracker" />
        <span className="header-mark" aria-hidden="true">
          HF
        </span>
      </header>

      <section className="dashboard-grid" aria-label="Health dashboard">
        <div className="dashboard-panel add-panel">
          <UpdateData onAddData={openAddDialog} />
        </div>

        {hasWeeklyRecords && (
          <section className="dashboard-panel chart-panel weekly-panel">
            <div className="panel-heading">
              <h2>Weekly Health Trends</h2>
              <span>Last 7 calendar days</span>
            </div>
            <div className="chart-area">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={weeklyData}
                  margin={{ top: 8, right: 8, left: -20, bottom: 0 }}
                >
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="#41464a"
                    vertical={false}
                  />
                  <XAxis
                    dataKey="day"
                    tick={{ fill: "#a9adae", fontSize: 11 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    tick={{ fill: "#a9adae", fontSize: 10 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip
                    contentStyle={{
                      background: "#24282a",
                      border: "1px solid #44494c",
                      borderRadius: 4,
                    }}
                  />
                  <Legend wrapperStyle={{ color: "#c2c5c6", fontSize: 11 }} />
                  <Bar
                    dataKey="intake"
                    name="Calories Intake"
                    fill="#8ac99e"
                    radius={[2, 2, 0, 0]}
                  />
                  <Bar
                    dataKey="burned"
                    name="Calories Burned"
                    fill="#9a8bdb"
                    radius={[2, 2, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </section>
        )}

        <section className="dashboard-panel recent-panel">
          <div className="panel-heading">
            <h2>Recent Health Statistics</h2>
            <span>
              {records.length} {records.length === 1 ? "record" : "records"}
            </span>
          </div>
          {recentRecords.length > 0 ? (
            <ul className="record-list">
              {recentRecords.map((record) => (
                <li className="record-row" key={record.id}>
                  <div className="record-main">
                    <strong>
                      {record.description || "Daily health record"}
                    </strong>
                    <span>{record.date}</span>
                  </div>
                  <div className="record-calories">
                    <span>
                      Calories Intake = {record.calorieIntake}
                    </span>
                    <span>
                      Calories Burned = {record.calorieBurned}
                    </span>
                  </div>
                  <div className="record-actions">
                    <button
                      type="button"
                      onClick={() => openEditDialog(record)}
                      aria-label={`Edit ${record.description || "record"}`}
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(record.id)}
                      aria-label={`Delete ${record.description || "record"}`}
                    >
                      Delete
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <div className="list-empty">
              Your recent health records will appear here.
            </div>
          )}
        </section>

        <section className="dashboard-panel chart-panel overall-panel">
          <div className="panel-heading">
            <h2>Overall Data</h2>
            <span>Calories balance</span>
          </div>
          <div className="pie-wrap">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  dataKey="value"
                  nameKey="name"
                  innerRadius="52%"
                  outerRadius="76%"
                  paddingAngle={pieData.length > 1 ? 3 : 0}
                  stroke="none"
                >
                  {pieData.map((entry, index) => (
                    <Cell
                      key={entry.name}
                      fill={
                        entry.name === "No data" ? "#646a6c" : PIE_COLORS[index]
                      }
                    />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    background: "#24282a",
                    border: "1px solid #44494c",
                    borderRadius: 4,
                  }}
                />
                <Legend
                  verticalAlign="bottom"
                  wrapperStyle={{ color: "#c2c5c6", fontSize: 11 }}
                />
              </PieChart>
            </ResponsiveContainer>
            {records.length === 0 && (
              <span className="pie-empty-label">No data yet</span>
            )}
          </div>
        </section>
      </section>

      <AddDataDialog
        key={editingRecord?.id ?? "add"}
        open={dialogOpen}
        mode={editingRecord ? "edit" : "add"}
        initialData={editingRecord}
        onClose={() => setDialogOpen(false)}
        onSubmit={handleSave}
      />
    </main>
  );
}

export default App;
App;
