import { useState } from "react";

export default function JobForm({ onAnalyze }) {
  const [job, setJob] = useState({
    title: "",
    description: "",
    company: "",
    contact: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onAnalyze(job);
    setJob({ title: "", description: "", company: "", contact: "" });
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Job Title"
        value={job.title}
        onChange={(e) => setJob({ ...job, title: e.target.value })}
      />
      <textarea
        placeholder="Job Description"
        rows="4"
        value={job.description}
        onChange={(e) => setJob({ ...job, description: e.target.value })}
      />
      <input
        type="text"
        placeholder="Company Name"
        value={job.company}
        onChange={(e) => setJob({ ...job, company: e.target.value })}
      />
      <input
        type="text"
        placeholder="Contact Info"
        value={job.contact}
        onChange={(e) => setJob({ ...job, contact: e.target.value })}
      />
      <button type="submit">Analyze</button>
    </form>
  );
}
