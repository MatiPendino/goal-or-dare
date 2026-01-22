import { useEffect, useState } from "react";

const emptyGoal = {
  title: "",
  description: "",
  start_date: "",
  deadline: "",
  amount: "",
  beneficiary: "",
  beneficiary_type: "friend"
};

const formatCurrency = (amount) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD"
  }).format(amount);

export default function App() {
  const [goals, setGoals] = useState([]);
  const [formData, setFormData] = useState(emptyGoal);
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");

  const loadGoals = async () => {
    try {
      setStatus("loading");
      const response = await fetch("http://localhost:8000/api/goals/");
      if (!response.ok) {
        throw new Error("Unable to load goals.");
      }
      const data = await response.json();
      setGoals(data);
      setStatus("ready");
    } catch (err) {
      setError(err.message);
      setStatus("error");
    }
  };

  useEffect(() => {
    loadGoals();
  }, []);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    try {
      const response = await fetch("http://localhost:8000/api/goals/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          ...formData,
          amount: Number.parseFloat(formData.amount || 0)
        })
      });
      if (!response.ok) {
        throw new Error("Unable to save goal.");
      }
      setFormData(emptyGoal);
      await loadGoals();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="app">
      <header>
        <p className="eyebrow">Goal or Dare</p>
        <h1>Set your goal with a daring stake</h1>
        <p className="subtitle">
          Pick a deadline, commit an amount, and name the person or organization who gets the
          payout if you miss the mark.
        </p>
      </header>

      <main>
        <section className="card">
          <h2>Create a new goal</h2>
          <form onSubmit={handleSubmit} className="goal-form">
            <label>
              Goal title
              <input name="title" value={formData.title} onChange={handleChange} required />
            </label>
            <label>
              Description
              <textarea
                name="description"
                rows="3"
                value={formData.description}
                onChange={handleChange}
              />
            </label>
            <div className="grid">
              <label>
                Start date
                <input
                  type="date"
                  name="start_date"
                  value={formData.start_date}
                  onChange={handleChange}
                  required
                />
              </label>
              <label>
                Deadline
                <input
                  type="date"
                  name="deadline"
                  value={formData.deadline}
                  onChange={handleChange}
                  required
                />
              </label>
            </div>
            <div className="grid">
              <label>
                Amount at stake
                <input
                  type="number"
                  step="0.01"
                  name="amount"
                  value={formData.amount}
                  onChange={handleChange}
                  required
                />
              </label>
              <label>
                Beneficiary type
                <select
                  name="beneficiary_type"
                  value={formData.beneficiary_type}
                  onChange={handleChange}
                >
                  <option value="friend">Friend</option>
                  <option value="family">Family</option>
                  <option value="charity">Charity</option>
                  <option value="anti_charity">Anti-Charity</option>
                </select>
              </label>
            </div>
            <label>
              Beneficiary name
              <input
                name="beneficiary"
                value={formData.beneficiary}
                onChange={handleChange}
                placeholder="e.g., Alex, Meals on Wheels"
                required
              />
            </label>
            <button type="submit">Save goal</button>
            {error ? <p className="error">{error}</p> : null}
          </form>
        </section>

        <section className="card">
          <h2>Current goals</h2>
          {status === "loading" ? <p>Loading goals...</p> : null}
          {status === "error" ? <p className="error">{error}</p> : null}
          {!goals.length && status === "ready" ? <p>No goals yet. Add one above!</p> : null}
          <div className="goal-list">
            {goals.map((goal) => (
              <article key={goal.id} className="goal">
                <div>
                  <h3>{goal.title}</h3>
                  <p className="muted">{goal.description || "No description provided."}</p>
                </div>
                <ul>
                  <li>
                    Timeline: {goal.start_date} → {goal.deadline}
                  </li>
                  <li>Stake: {formatCurrency(goal.amount)}</li>
                  <li>
                    Beneficiary: {goal.beneficiary} ({goal.beneficiary_type.replace("_", " ")})
                  </li>
                  <li>Status: {goal.status}</li>
                </ul>
              </article>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
