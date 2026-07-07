import "./App.css";
import StudentCard from "./components/StudentCard";

function App() {
  return (
    <div className="container">
      <h1>Student Profile</h1>

      <StudentCard
        name="Moses Jaya Singh"
        department="Information Technology"
        cgpa="8.5"
      />
    </div>
  );
}

export default App;