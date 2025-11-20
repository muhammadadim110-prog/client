import React, {useContext} from "react";
import { Navigate } from "react-router-dom";
import { authContext } from "../context/authContext";

const PrivateRoute = ({children}) => {
    const { user, loading } = useContext(authContext);

    if (loading) {
        return <div className="text-center mt-5">Loading...</div>
    }

    return user ? children : <Navigate to="/login" />
}

export default PrivateRoute;