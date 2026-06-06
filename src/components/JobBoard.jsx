import JobCard from "./JobCard"

function JobBoard({jobs}) {
  return (
    <>
    <h2>Current Openings</h2>
      {jobs.map((job)=> (
        <JobCard key={job.id} job={job} />
    ))}
      
    </>
  )
}

export default JobBoard

