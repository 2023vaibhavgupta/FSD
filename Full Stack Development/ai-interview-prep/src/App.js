import React, { useState } from "react";
import QuestionCard from "./components/QuestionCard";
import Navbar from "./components/Navbar";

const questions = [
  {
    id: 1,
    question: "What is the difference between var, let, and const in JavaScript?",
    answer: "var is function-scoped, let and const are block-scoped. const cannot be reassigned after initialization.",
    difficulty: "Easy",
    category: "JavaScript"
  },
  {
    id: 2,
    question: "Explain how the useEffect hook works in React.",
    answer: "useEffect runs side effects in function components. It can run after every render, or only when dependencies change.",
    difficulty: "Medium",
    category: "React"
  },
  {
    id: 3,
    question: "How does authentication with JWT work in web applications?",
    answer: "JWTs are issued after successful login and sent with requests to authenticate/authorize users. They are stateless tokens.",
    difficulty: "Medium",
    category: "Backend"
  }
];

function App() {
  const [showAnswers, setShowAnswers] = useState({});
  const [search, setSearch] = useState("");

  const filteredQuestions = questions.filter(q =>
    q.question.toLowerCase().includes(search.toLowerCase()) ||
    q.category.toLowerCase().includes(search.toLowerCase())
  );

  const toggleAnswer = (id) => {
    setShowAnswers(prev => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-100">
      <Navbar />
      <div className="max-w-2xl mx-auto mt-8 px-4">
        <h1 className="text-3xl font-bold text-center mb-6 text-purple-800">AI Interview Prep App</h1>
        <input
          className="w-full p-2 mb-6 border border-purple-300 rounded focus:outline-none focus:ring-2 focus:ring-purple-400"
          type="text"
          placeholder="Search question or category..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
        <div className="space-y-4">
          {filteredQuestions.length ? filteredQuestions.map(q =>
            <QuestionCard
              key={q.id}
              question={q}
              showAnswer={!!showAnswers[q.id]}
              toggleAnswer={() => toggleAnswer(q.id)}
            />
          ) : (
            <div className="text-center text-gray-500">No questions found.</div>
          )}
        </div>
      </div>
      <footer className="mt-10 text-center text-gray-500 text-sm p-4">
        &copy; {new Date().getFullYear()} AI Interview Prep App. Built with React & Tailwind CSS.
      </footer>
    </div>
  );
}

export default App;