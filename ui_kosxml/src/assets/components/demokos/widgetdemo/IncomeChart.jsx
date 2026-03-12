import { chartData } from "../../../services/demoData";

const IncomeChart = () => {
    const points = chartData
        .map((d, i) => `${i * 80},${100 - d.value}`)
        .join(" ");

    return (
        <div className="card chart-card">
            <h4>Grafik Pendapatan 2026</h4>

            <div className="chart-wrapper">
                <svg
                    className="chart-line"
                    viewBox="0 0 880 100"
                    preserveAspectRatio="none"
                >
                    <polyline
                        points={points}
                        fill="none"
                        stroke="#22c55e"
                        strokeWidth="2"
                        strokeLinejoin="round"
                        strokeLinecap="round"
                    />
                </svg>

                <div className="chart-points">
                    {chartData.map((d, i) => (
                        <span
                            key={i}
                            className="chart-dot"
                            style={{
                                left: `${(i / (chartData.length - 1)) * 100}%`,
                                bottom: `${d.value}%`,
                            }}
                        />
                    ))}
                </div>

                <div className="chart-labels">
                    {chartData.map((d, i) => (
                        <span key={i}>{d.month}</span>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default IncomeChart;
