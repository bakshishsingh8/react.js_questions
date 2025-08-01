import { useState } from "react";

function Second() {
    const [formData, setFormData] = useState({ name: '', age: '', city: '' });
    const [allData, setAllData] = useState([]);
    const [showData, setShowData] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prevData) => ({
            ...prevData,
            [name]: value
            
        }));
    };

    const handleSubmit = () => {
        const { name, age, city } = formData;
        if (name && age && city) {
            setAllData([...allData, formData]);
            setFormData({ name: '', age: '', city: '' });
            setShowData(false);
        }
    };

    const handleGetData = () => {
        setShowData(true);
    };

    return (
        <div className="data-container">
            <h1 className="heading">This is the First question on the basis of state</h1>
            <h2>User Information</h2>

            <input
                className="input"
                type="text"
                name="name"
                placeholder="Enter Name"
                value={formData.name}
                onChange={handleChange}
            /><br />
            <input
                className="input"
                type="number"
                name="age"
                placeholder="Enter Age"
                value={formData.age}
                onChange={handleChange}
            /><br />
            <input
                className="input"
                type="text"
                name="city"
                placeholder="Enter City"
                value={formData.city}
                onChange={handleChange}
            /><br />
            <button className="button1" onClick={handleSubmit}>Submit</button>
            <button className="button2" onClick={handleGetData} style={{ marginLeft: '10px' }}>Show Data</button>

            <div className="bottom-container">
                {showData && allData.length > 0 && (
                    <div className="bottom" style={{ marginTop: '20px' }}>
                        <h3>Submitted Entries:</h3>
                        <div className="entries-container">
                            {allData.map((entry, index) => (
                                <div key={index} className="entry-box">
                                    <p><strong>Name:</strong> {entry.name}</p>
                                    <p><strong>Age:</strong> {entry.age}</p>
                                    <p><strong>City:</strong> {entry.city}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
                {showData && allData.length === 0 && <p>No data available.</p>}
            </div>
        </div>
    );
}

export default Second;
