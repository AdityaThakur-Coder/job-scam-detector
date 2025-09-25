export default function JobCard({ job }) {
  return (
    <div className="job-card">
      <h2>{job.title}</h2>
      <p>{job.description}</p>
      <p><strong>Company:</strong> {job.company}</p>
      <p><strong>Contact:</strong> {job.contact}</p>
      <span className={`badge ${job.isScam ? "scam" : "safe"}`}>
        {job.isScam ? "⚠️ Likely Scam" : "✅ Safe"}
      </span>
    </div>
  );
}
