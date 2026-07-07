function StudentCard({ name, department, cgpa }) {
  return (
    <div className="card">
      <h2>{name}</h2>

      <p>
        <strong>Department:</strong> {department}
      </p>

      <p>
        <strong>CGPA:</strong> {cgpa}
      </p>
    </div>
  );
}

export default StudentCard;