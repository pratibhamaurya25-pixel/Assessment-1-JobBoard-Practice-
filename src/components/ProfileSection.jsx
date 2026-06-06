
function ProfileSection({user}) {

  return (
    <>
     <h1>{user.name}</h1>
     <h2>{user.role}</h2>
     <p>{user.bio}</p>

     {user.isAvailable ? (
      <h3>Hiring Me</h3>
     ):(
      <h3>Not Looking</h3>
     )
     }
    </>
  )
}

export default ProfileSection



