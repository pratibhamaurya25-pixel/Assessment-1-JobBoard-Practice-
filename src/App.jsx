import Header from "./components/Header";
import Footer from "./components/Footer"
import ProfileSection from "./components/ProfileSection";
import {user, jobs} from "./data";
import JobBoard from "./components/JobBoard";

function App() {
  return (
    <>
     <Header />
     <hr />
     <ProfileSection user={user} />
     <hr />
     <JobBoard jobs={jobs} />
     <hr />
     <Footer />
    </>
  )
}
export default App

