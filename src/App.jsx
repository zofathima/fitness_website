import { useState, useEffect, useMemo } from "react";
import "./App.css";

function App() {
  const [entries, setEntries] = useState(() => {
    const saved = localStorage.getItem("fitnessEntries");
    return saved ? JSON.parse(saved) : [];
  });

  const [activity, setActivity] = useState("");
  const [amount, setAmount] = useState("");
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [activeIndex, setActiveIndex] = useState(2);

  const images = [
    "https://i.pinimg.com/736x/40/5f/09/405f09c35584c1bc687b071b1351f0de.jpg",
    "https://i.pinimg.com/736x/0d/7d/cd/0d7dcd6da1ef3617b00495cb44938dc1.jpg",
    "https://i.pinimg.com/1200x/f7/6f/8f/f76f8f8e16a4ee407e6818d06e7e9c7d.jpg",
    "https://i.pinimg.com/736x/d5/01/35/d50135bf0b39e70aadbfcfaa6c97e756.jpg",
    "https://i.pinimg.com/1200x/6a/9b/06/6a9b067cdebc53ab31fe934f060fef22.jpg",
  ];

  // --- PERSISTENCE ---
  useEffect(() => {
    localStorage.setItem("fitnessEntries", JSON.stringify(entries));
  }, [entries]);

  // --- LOGIC (Calculated values) ---
  const stats = useMemo(() => {
    const today = new Date().toDateString();
    const todayEntries = entries.filter((e) => e.date === today);

    // Workout Total
    const workoutTotal = todayEntries.reduce((sum, e) => sum + e.amount, 0);

    // Habit Status
    const habitCompleted = todayEntries.some((e) =>
      e.activity.toLowerCase().includes("habit"),
    );

    // Streak
    let streak = 0;
    let checkDate = new Date();
    while (entries.some((e) => e.date === checkDate.toDateString())) {
      streak++;
      checkDate.setDate(checkDate.getDate() - 1);
    }

    return { workoutTotal, habitCompleted, streak };
  }, [entries]);

  // --- HANDLERS ---
  const handleAddEntry = () => {
    if (!activity || !amount) {
      alert("Please enter both activity and amount.");
      return;
    }

    const newEntry = {
      activity,
      amount: parseInt(amount),
      date: new Date().toDateString(),
    };

    setEntries([...entries, newEntry]);
    setActivity("");
    setAmount("");
  };
  return (
    <>
      <nav className="nav">
        <div className="logo">
          <img src="./ripple.jpg" alt="Ripple logo" classNameName="logo-img" />
        </div>

        <div className="links">
          <div className="nav-link-wrapper">
            <a href="nutrition.html">Nutrition</a>
            <svg
              className="doodle-svg"
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
            >
              <path d="M52.3,8.7c15.2,1.2,32.2,6.3,38.5,19.2c5.8,11.8,1.2,27.5-4.2,38.9c-6.1,12.8-17.5,23.3-31.5,26.7C40,97.3,24.5,93,13.8,83.1c-10.4-9.6-11.8-25.2-7.8-38.3c4.1-13.4,17.4-24.9,30.8-28.5" />
            </svg>
          </div>

          <div className="nav-link-wrapper">
            <a href="#">Stats</a>
            <svg
              className="doodle-svg"
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
            >
              <path d="M48.5,7.2c18.2,0.8,36.5,8.5,41.2,26.5c3.2,12.5-2.5,26.2-10.8,36.2c-9.1,11-23.5,16.5-37.5,15.5C25.2,84.4,10.5,71.2,7.5,55.2c-2.8-15,5.2-31.8,18.5-39.5c9.5-5.5,21.2-7.2,32-6.5" />
            </svg>
          </div>

          <div className="nav-link-wrapper">
            <a href="#">Goals</a>
            <svg
              className="doodle-svg"
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
            >
              <path d="M50,7 C70,7 93,20 93,50 C93,80 70,93 50,93 C30,93 7,80 7,50 C7,20 30,7 50,7" />
            </svg>
          </div>

          <div className="nav-link-wrapper">
            <a href="#">Contact</a>
            <svg
              className="doodle-svg"
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
            >
              <path d="M50,7 C70,7 93,20 93,50 C93,80 70,93 50,93 C30,93 7,80 7,50 C7,20 30,7 50,7" />
            </svg>
          </div>
        </div>
      </nav>

      <section className="hero">
        <div className="hero-text">
          <h1>Build your body like a system.</h1>
          <p>Track workouts, habits, and progress in one minimal dashboard.</p>
        </div>
        <div className="carousel-container">
          <div className="carousel">
            <img
              src="https://i.pinimg.com/736x/40/5f/09/405f09c35584c1bc687b071b1351f0de.jpg"
              alt="Image 1"
            />
            <img
              src="https://i.pinimg.com/736x/0d/7d/cd/0d7dcd6da1ef3617b00495cb44938dc1.jpg"
              alt="Image 2"
            />
            <img
              src="https://i.pinimg.com/1200x/f7/6f/8f/f76f8f8e16a4ee407e6818d06e7e9c7d.jpg"
              alt="Image 3"
            />
            <img
              src="https://i.pinimg.com/736x/d5/01/35/d50135bf0b39e70aadbfcfaa6c97e756.jpg"
              alt="Image 4"
            />
            <img
              src="https://i.pinimg.com/1200x/6a/9b/06/6a9b067cdebc53ab31fe934f060fef22.jpg"
              alt="Image 5"
            />
          </div>
        </div>
      </section>

      <div className="dashboard">
        <div className="card">
          <h2>Today's Workout</h2>
          <p id="workoutTotal">0</p>
          <p>minutes</p>
        </div>
        <div className="card">
          <h2>Habit Status</h2>
          <p id="habitStatus">❌</p>
        </div>
        <div className="card">
          <h2>Streak</h2>
          <p id="streak">0</p>
          <p>days</p>
        </div>
      </div>
      <div className="input-section">
        <input
          type="text"
          id="activity"
          placeholder="Activity (e.g., Running)"
        />
        <input type="number" id="amount" placeholder="Amount (minutes)" />
        <button onclick="addEntry()">Add</button>
      </div>
    </>
  );
}

export default App;
