import React from "react";

function Main() {
  return (
    <>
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

export default Main;
