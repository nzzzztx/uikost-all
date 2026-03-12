const StatCard = ({ label, value, color }) => {
    return (
        <div className={`stat-card ${color}`}>
            <span className="stat-label">{label}</span>
            <h3 className="stat-value">{value}</h3>
        </div>
    );
};

export default StatCard;
