import "../../css/cssdemo/dashboard.css"

import StatGrid from "./widgetdemo/StatGrid";
import IncomeChart from "./widgetdemo/IncomeChart";
import RoomTable from "./widgetdemo/RoomTable";
import EmptyState from "./widgetdemo/EmptyState";

const Dashboard = () => {
    return (
        <div className="demo-dashboard">
            <h2 className="dashboard-title">Dashboard</h2>

            <StatGrid />
            <IncomeChart />

            <div className="dashboard-row">
                <RoomTable />
                <EmptyState title="Kamar Terisi" />
            </div>

            <EmptyState title="Jadwal Tenggat (Belum ada data)" />
        </div>
    );
};

export default Dashboard;
