
# Catálogo IoT

Aplicação web desenvolvida como projeto de estudo, com o objetivo de explorar o desenvolvimento de interfaces utilizando React e TypeScript.

O projeto consiste em um catálogo de dispositivos inteligentes, permitindo visualizar produtos organizados por categorias, consultar suas características e conhecer outros modelos disponíveis.

## ✨ Funcionalidades

- **Página inicial:** apresentação das categorias de dispositivos.
- **Navegação por categorias:** visualização dos produtos de acordo com seus segmentos.
- **Detalhes dos produtos:** exibição de imagens e funcionalidades de cada dispositivo.
- **Produtos relacionados:** apresentação de outros modelos da mesma categoria.
- **Tema claro e escuro:** alternância entre diferentes temas da aplicação.

## 🛠️ Tecnologias utilizadas

- React
- TypeScript
- Vite
- Styled Components
- Material UI (MUI)
- React Router DOM

## 📁 Estrutura do projeto

```text
src/
├── assets/
│   ├── icons/
│   └── images/
├── components/
│   └── NavBar/
├── pages/
│   ├── Home/
│   ├── DeviceCategory/
│   ├── DeviceDetail/
│   └── Globalstyles.tsx
├── themes/
├── App.tsx
├── main.tsx
└── types.ts

public/
└── catalogo/
    ├── dispositivos.json
    ├── types.json
    ├── 1pertype.json
    └── imagens/
```

## 🚀 Como executar o projeto

### Pré-requisitos

- [Node.js](https://nodejs.org/)
- npm

### Instalação

1. Clone o repositório:

```bash
git clone https://github.com/baraonataly/catalogo-iot.git
```

2. Acesse a pasta do projeto:

```bash
cd catalogo-iot
```

3. Instale as dependências:

```bash
npm install
```

4. Inicie o servidor de desenvolvimento:

```bash
npm run dev
```

5. Acesse o endereço disponibilizado pelo Vite no terminal.

## 📦 Scripts disponíveis

| Comando | Descrição |
|---|---|
| `npm run dev` | Inicia o ambiente de desenvolvimento |
| `npm run build` | Gera a versão de produção |
| `npm run lint` | Executa a análise de código |
| `npm run preview` | Visualiza a versão de produção |

---

Desenvolvido como projeto de estudo para praticar conceitos de desenvolvimento frontend com React e TypeScript.
