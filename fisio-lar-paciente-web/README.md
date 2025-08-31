# FisioLar - Paciente Web

FisioLar é uma aplicação web progressiva (PWA) voltada para fisioterapia domiciliar, permitindo que pacientes realizem exercícios prescritos por fisioterapeutas ou gerados por inteligência artificial. A plataforma oferece acompanhamento de progresso, gamificação e conteúdo educativo.

## Tecnologias Utilizadas

- **Frontend**: React.js, TypeScript, Tailwind CSS
- **Backend**: Node.js, Express, MongoDB/PostgreSQL
- **Autenticação**: Firebase/AWS
- **PWA**: Service Workers, Manifest.json

## Estrutura do Projeto

```
fisio-lar-paciente-web
├── public
│   ├── index.html
│   ├── manifest.json
│   └── favicon.ico
├── src
│   ├── assets
│   ├── components
│   ├── pages
│   ├── routes
│   ├── services
│   ├── store
│   ├── types
│   ├── utils
│   ├── App.tsx
│   └── index.tsx
├── .env
├── package.json
├── tsconfig.json
├── tailwind.config.js
└── README.md
```

## Instalação

1. Clone o repositório:
   ```
   git clone https://github.com/seu-usuario/fisio-lar-paciente-web.git
   ```
2. Navegue até o diretório do projeto:
   ```
   cd fisio-lar-paciente-web
   ```
3. Instale as dependências:
   ```
   npm install
   ```
4. Inicie o servidor de desenvolvimento:
   ```
   npm start
   ```

## Uso

- Acesse a aplicação em `http://localhost:3000`.
- Realize o cadastro ou login para acessar os recursos.
- Complete a avaliação inicial para receber um plano de tratamento personalizado.
- Execute os exercícios e acompanhe seu progresso.

## Contribuição

Contribuições são bem-vindas! Sinta-se à vontade para abrir issues ou pull requests.

## Licença

Este projeto está licenciado sob a MIT License. Veja o arquivo LICENSE para mais detalhes.