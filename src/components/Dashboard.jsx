import { AuthContext } from "../context/AuthContext";

const {useAuth} = AuthContext;

const Dashboard =() =>{
    const{logout}=useAuth();

    return(
        <div>
            <h1>Dashboard</h1>
            <h2>Welcome! You are Logged In.</h2>
            <button onClick={logout}>Logout</button>
        </div>
    )
}
export default Dashboard;