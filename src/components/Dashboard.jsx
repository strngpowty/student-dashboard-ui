import { Routes, Route, Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import Home from "./Home";

const Dashboard = () => {
    return (
        <>
        <Navbar />
        <Outlet />
        </>
    )
}

export default Dashboard;