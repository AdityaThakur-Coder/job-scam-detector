import { useState } from "react";
import Header from "../components/Header";
import JobForm from "../components/JobForm";
import JobCard from "../components/JobCard";

export default function Home() {
  const [jobs, setJobs] = useState([]);

  const analyzeJob = (job) => {
    const scamWords = ["earn money fast", "no experience needed", "telegram", "whatsapp"];
    const isScam = scamWords.some((word) =>
      job.description.toLowerCase().includes(word)
    );

    const newJob = { ...job, isScam };
    setJobs([newJob, ...jobs]);
    localStorage.setItem("jobHistory", JSON.stringify([newJob, ...jobs]));
  };

  return (
    <div>
      <Header />
      <main>
        <JobForm onAnalyze={analyzeJob} />
        {jobs.map((job, idx) => (
          <JobCard key={idx} job={job} />
        ))}
      </main>
    </div>
  );
}
