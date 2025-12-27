import { Outlet } from "react-router-dom";
import AdminSidebar from "./AdminSidebar";
import AdminNavbar from "./AdminNavbar";

export default function AdminLayout() {
    return (
        <div className="flex min-h-screen bg-[#f5f5f5]">

            <AdminSidebar />

            <div className="flex-1 flex flex-col">
                <AdminNavbar />

                <div className="p-6">
                    <Outlet />
                </div>
            </div>

        </div>
    );
}
