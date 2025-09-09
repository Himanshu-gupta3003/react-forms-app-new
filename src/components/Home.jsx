import { Link } from "react-router-dom"



const Home =()=>{
    return(
        <>
        <h1> Welcome to the Home Page</h1>
        <p>This is a simple authentication flow demo</p>
        <nav>
            <Link to="/login">Login</Link><br />
            <Link to="/dashboard">Dashboard</Link>
        </nav>
        </>
    )
}
export default Home;
