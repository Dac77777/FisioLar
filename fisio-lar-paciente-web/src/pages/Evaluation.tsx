import React, { useState } from 'react';

const Evaluation: React.FC = () => {
    const [selectedAreas, setSelectedAreas] = useState<number[]>([]);
    const [painScale, setPainScale] = useState<number>(0);
    const [limitations, setLimitations] = useState<string>('');
    const [injuryHistory, setInjuryHistory] = useState<string>('');

    const handleAreaSelection = (area: number) => {
        setSelectedAreas(prev => 
            prev.includes(area) ? prev.filter(a => a !== area) : [...prev, area]
        );
    };

    const handleSubmit = () => {
        // Logic to handle submission of evaluation data
        const evaluationData = {
            selectedAreas,
            painScale,
            limitations,
            injuryHistory,
        };
        console.log('Evaluation Data:', evaluationData);
        // Further processing like API call can be done here
    };

    return (
        <div className="evaluation-container">
            <h1>Initial Evaluation</h1>
            <div className="body-map">
                {/* Interactive body map component can be implemented here */}
                <h2>Select Pain Areas</h2>
                {/* Example areas */}
                {[1, 2, 3, 4, 5].map(area => (
                    <button key={area} onClick={() => handleAreaSelection(area)}>
                        Area {area}
                    </button>
                ))}
            </div>
            <div className="pain-scale">
                <h2>Pain Scale (0-10)</h2>
                <input 
                    type="number" 
                    value={painScale} 
                    onChange={(e) => setPainScale(Number(e.target.value))} 
                    min="0" 
                    max="10" 
                />
            </div>
            <div className="limitations">
                <h2>Limitations</h2>
                <textarea 
                    value={limitations} 
                    onChange={(e) => setLimitations(e.target.value)} 
                />
            </div>
            <div className="injury-history">
                <h2>Injury History</h2>
                <textarea 
                    value={injuryHistory} 
                    onChange={(e) => setInjuryHistory(e.target.value)} 
                />
            </div>
            <button onClick={handleSubmit}>Submit Evaluation</button>
        </div>
    );
};

export default Evaluation;