import { useState } from 'react';
import BodyMap from './components/BodyMap';

// A type for the pain scores
type PainScores = {
  [key: string]: number;
};

function App() {
  const [selectedParts, setSelectedParts] = useState<string[]>([]);
  const [painScores, setPainScores] = useState<PainScores>({});

  const handlePartClick = (partId: string) => {
    setSelectedParts((prev) => {
      const newSelectedParts = prev.includes(partId)
        ? prev.filter((id) => id !== partId)
        : [...prev, partId];

      // Initialize pain score if it's a new selection
      if (newSelectedParts.includes(partId) && painScores[partId] === undefined) {
        setPainScores(prevScores => ({ ...prevScores, [partId]: 0 }));
      }

      return newSelectedParts;
    });
  };

  const handlePainChange = (partId: string, value: number) => {
    setPainScores(prevScores => ({ ...prevScores, [partId]: value }));
  };

  const lastSelected = selectedParts.length > 0 ? selectedParts[selectedParts.length - 1] : null;

  return (
    <div className="bg-gray-100 min-h-screen flex flex-col items-center justify-center p-4">
      <h1 className="text-3xl font-bold text-gray-800 mb-8">Avaliação Inicial</h1>
      <div className="flex flex-col md:flex-row gap-8 w-full max-w-4xl">
        <div className="w-full md:w-1/2">
          <BodyMap selectedParts={selectedParts} onPartClick={handlePartClick} />
        </div>
        <div className="w-full md:w-1/2 p-4 bg-white rounded-lg shadow">
          <h2 className="text-xl font-semibold mb-4">Nível de Dor</h2>
          {lastSelected ? (
            <div>
              <label htmlFor="pain-scale" className="block mb-2 capitalize">
                {lastSelected.replace('-', ' ')}: {painScores[lastSelected]}
              </label>
              <input
                id="pain-scale"
                type="range"
                min="0"
                max="10"
                value={painScores[lastSelected] || 0}
                onChange={(e) => handlePainChange(lastSelected, parseInt(e.target.value, 10))}
                className="w-full"
              />
            </div>
          ) : (
            <p>Selecione uma parte do corpo para definir o nível de dor.</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
