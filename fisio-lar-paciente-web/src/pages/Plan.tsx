import React from 'react';
import TreatmentPlan from '../components/TreatmentPlan';

const Plan: React.FC = () => {
    return (
        <div className="container mx-auto p-4">
            <h1 className="text-2xl font-bold mb-4">Meu Plano de Tratamento</h1>
            <TreatmentPlan />
        </div>
    );
};

export default Plan;