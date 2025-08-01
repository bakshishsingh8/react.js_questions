import { useState } from "react";

function FirstQuestion() {
    const [name, setName] = useState('');
    const [age, setAge] = useState('');
    const [city, setCity] = useState('');
    const [AllData, setAllData] = useState([]);
    const [showData, setShowData] = useState(false);

    const handleSubmit = () => {
        if (name && age && city) {
            setAllData([...AllData, { name, age, city }]);

            setName('');
            setAge('');
            setCity('');
            setShowData(false);
        }
    };

    // const handleSubmit = () => {
    //     setStoredData({ name, age, roll });
    //     setName('');
    //     setAge('');
    //     setRoll('');
    //     setShowData(false);
    // };
    const handleGetData = () => {
        setShowData(true);
    }

    return (
        <div className="data-container" >
            <h1 className="heading">This is the First question on the basis of state</h1>
            <h2>User Information</h2>
            <input
                className="input"
                type="text"
                placeholder="Enter Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
            /><br />
            <input
                className="input"
                type="number"
                placeholder="Enter Age"
                value={age}
                onChange={(e) => setAge(e.target.value)}
            /><br />
            <input
                className="input"
                type="text"
                placeholder="Enter City"
                value={city}
                onChange={(e) => setCity(e.target.value)}
            /><br />
            <button className="button1" onClick={handleSubmit}>Submit</button>
            <button className="button2" onClick={handleGetData} style={{ marginLeft: '10px' }}>Get Data</button>


            <div className="bottom-container">
                {showData && AllData.length > 0 && (


                    <div className="bottom" style={{ marginTop: '20px' }}>
                        <h3>Submitted Entries:</h3>
                        <div className="entries-container">
                            {AllData.map((entry, index) => (
                                <div key={index} className="entry-box">
                                    <p><strong>Name:</strong> {entry.name}</p>
                                    <p><strong>Age:</strong> {entry.age}</p>
                                    <p><strong>City:</strong> {entry.city}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
                {showData && AllData.length === 0 && <p>No data available.</p>}

            </div>

        </div>
    );
}
export default FirstQuestion;

