import StatCard from "./StatCard";
import { stats } from "../../../services/demoData";

const StatGrid = () => {
    return (
        <div className="stat-grid">
            {stats.map((item, i) => (
                <StatCard key={i} {...item} />
            ))}
        </div>
    );
};

export default StatGrid;
