import React, { useState } from "react";
import "./App.css";

function App() {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");

  const responses = {
    "what is dbms":
      "DBMS stands for Database Management System. It helps manage data efficiently.",

    "what is ai":
      "Artificial Intelligence is simulation of human intelligence by machines.",

    "what is python":
      "Python is a popular programming language.",

    "what is cloud computing":
      "Cloud computing provides services through the internet."
  };

  const handleAsk = () => {
    const lowerQuestion = question.toLowerCase().trim();

    if (responses[lowerQuestion]) {
      setAnswer(responses[lowerQuestion]);
    } else {
      setAnswer("Sorry, answer not available.");
    }
  };

  return (
    <div className="container">
      <h1>AI Study Assistant</h1>

      <textarea
        placeholder="Ask your question..."
        value={question}
        onChange={(e) => setQuestion(e.target.value)}
      />

      <button onClick={handleAsk}>
        Ask AI
      </button>

      <div className="answer-box">
        <h3>Answer:</h3>
        <p>{answer}</p>
      </div>
    </div>
  );
}

export default App;