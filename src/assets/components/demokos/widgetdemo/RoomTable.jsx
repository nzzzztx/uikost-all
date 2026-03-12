const RoomTable = () => {
    return (
        <div className="card">
            <h4>Harga Kamar</h4>

            <table className="table">
                <thead>
                    <tr>
                        <th>Nama Kamar</th>
                        <th>Bulanan</th>
                        <th>Harian</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>Kamar A</td>
                        <td>Rp 850.000</td>
                        <td>Rp 75.000</td>
                    </tr>
                    <tr>
                        <td>Kamar B</td>
                        <td>Rp 950.000</td>
                        <td>Rp 85.000</td>
                    </tr>
                </tbody>
            </table>
        </div>
    );
};

export default RoomTable;
