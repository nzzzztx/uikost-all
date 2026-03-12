const EmptyState = ({ title }) => {
    const isSchedule = title?.toLowerCase().includes("jadwal");

    return (
        <div className={`card empty ${isSchedule ? "schedule-card" : ""}`}>
            <h4>{title}</h4>
            <p>No data available</p>
        </div>
    );
};

export default EmptyState;
