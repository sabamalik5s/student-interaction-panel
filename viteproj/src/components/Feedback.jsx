import { useState } from "react";

function Feedback() {
  const [feedback, setFeedback] = useState("");

  return (
    <div className="card">
      <h2>Feedback</h2>
      <input
        type="text"
        placeholder="Enter your feedback..."
        value={feedback}
        onChange={(e) => setFeedback(e.target.value)}
      />
      <p className="feedback-text">
        {feedback ? `Your Feedback: ${feedback}` : "No feedback yet"}
      </p>
    </div>
  );
}

export default Feedback;