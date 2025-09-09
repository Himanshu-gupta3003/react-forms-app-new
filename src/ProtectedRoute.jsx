import { Navigate } from "react-router-dom";
import { AuthContext } from "./context/AuthContext";


const {useAuth} =AuthContext;//extract hook

const ProtectedRoute =({children})=>{
    const {isAuthenticated } =useAuth();

    if (!isAuthenticated){
        return <Navigate to ="/login" replace/>;
    }

    return children;
}

export default ProtectedRoute;