
function JobCard({job}) {
  return (
    <>
     <h2>{job.title}  {job.isNew && <span> || Hot</span>}</h2>
     <p>{job.company} | {job.location}</p>
     <p>{job.salary}</p>
      <hr />
    </>
  )
}

export default JobCard


