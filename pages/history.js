import { useEffect, useState } from "react";
import Header from "../components/Header";
import JobCard from "../components/JobCard";

export default function History() {
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    const saved = localStorage.getItem("jobHistory");
    if (saved) setJobs(JSON.parse(saved));
  }, []);

  return (
    <div>
      <Header />
      <main>
        <h2>History</h2>
        {jobs.map((job, idx) => (
          <JobCard key={idx} job={job} />
        ))}
      </main>
    </div>
  );
}
