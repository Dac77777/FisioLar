import React from 'react';

const Home: React.FC = () => {
    return (
        <div className="flex flex-col items-center justify-center h-screen">
            <h1 className="text-4xl font-bold mb-4">Bem-vindo ao FisioLar!</h1>
            <p className="text-lg text-center mb-8">
                Sua jornada de fisioterapia domiciliar começa aqui. 
                Acesse seus planos de tratamento, acompanhe seu progresso e 
                descubra conteúdos educativos para melhorar sua saúde.
            </p>
            <a href="/login" className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
                Faça Login
            </a>
            <a href="/register" className="mt-4 text-blue-500 hover:underline">
                Cadastre-se
            </a>
        </div>
    );
};

export default Home;