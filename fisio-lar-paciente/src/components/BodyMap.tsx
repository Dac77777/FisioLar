import React from 'react';

// Define the structure for a body part area
interface BodyPart {
  id: string;
  name: string;
  styles: React.CSSProperties;
}

// Define the clickable areas
const bodyParts: BodyPart[] = [
  {
    id: 'head',
    name: 'Cabeça',
    styles: { top: '2%', left: '41%', width: '18%', height: '10%' },
  },
  {
    id: 'chest',
    name: 'Peito',
    styles: { top: '15%', left: '35%', width: '30%', height: '15%' },
  },
  {
    id: 'left-arm',
    name: 'Braço Esquerdo',
    styles: { top: '15%', left: '15%', width: '20%', height: '25%' },
  },
  {
    id: 'right-arm',
    name: 'Braço Direito',
    styles: { top: '15%', left: '65%', width: '20%', height: '25%' },
  },
];

interface BodyMapProps {
  selectedParts: string[];
  onPartClick: (partId: string) => void;
}

const BodyMap: React.FC<BodyMapProps> = ({ selectedParts, onPartClick }) => {
  return (
    <div className="relative inline-block">
      <img src="/body-map.svg" alt="Body map" className="w-full h-auto" />

      {bodyParts.map((part) => (
        <div
          key={part.id}
          className={`absolute cursor-pointer border-2 border-dashed border-transparent hover:border-blue-500 rounded-md`}
          style={part.styles}
          onClick={() => onPartClick(part.id)}
        >
          {selectedParts.includes(part.id) && (
            <div className="w-full h-full bg-blue-500 bg-opacity-50 rounded-md" />
          )}
        </div>
      ))}
    </div>
  );
};

export default BodyMap;
