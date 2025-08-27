# Uniswap Pool Dashboard

Welcome to the Uniswap Pool Dashboard, a web application built with Next.js that provides detailed insights into a specific Uniswap v3 liquidity pool. This dashboard fetches and displays real-time data from The Graph's Uniswap v3 subgraph.

## ✨ Features

- **Real-time Data:** Fetches the latest data directly from the Uniswap v3 subgraph.
- **Pool Overview:** Displays essential pool information like name, symbol, and ID.
- **Key Metrics:** Shows important metrics such as Total Value Locked (TVL) in USD and cumulative swap count.
- **Token Balances:** Details the current balances of the input tokens in the pool.
- **Responsive Design:** A clean and modern interface built with Tailwind CSS that works on all devices.
- **Error Handling:** Provides clear feedback on loading states and potential data fetching errors.

## 🚀 Technologies Used

- **[Next.js](https://nextjs.org/)** - React framework for server-side rendering and static site generation.
- **[React](https://reactjs.org/)** - JavaScript library for building user interfaces.
- **[TypeScript](https://www.typescriptlang.org/)** - Typed superset of JavaScript.
- **[Tailwind CSS](https://tailwindcss.com/)** - A utility-first CSS framework for rapid UI development.
- **[The Graph](https://thegraph.com/)** - A decentralized protocol for indexing and querying data from blockchains.

## 🛠️ Getting Started

Follow these instructions to get a copy of the project up and running on your local machine for development and testing purposes.

### Prerequisites

- [Node.js](https://nodejs.org/en/) (v20.x or later recommended)
- [npm](https://www.npmjs.com/), [yarn](https://yarnpkg.com/), or [pnpm](https://pnpm.io/)
- A **The Graph API Key** to access the Uniswap subgraph. You can get one from [The Graph's website](https://thegraph.com/studio/).

### Installation & Setup

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/your-username/uniswap-dashboard.git
    cd uniswap-dashboard
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    # or
    yarn install
    # or
    pnpm install
    ```

3.  **Set up environment variables:**
    Create a file named `.env.local` in the root of your project and add your The Graph API key:
    ```env
    GRAPH_API_KEY=your_graph_api_key_here
    ```

4.  **Run the development server:**
    ```bash
    npm run dev
    ```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## 📁 Project Structure

Here's an overview of the key files and directories in this project:

```
/
├── public/              # Static assets
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   └── subgraph/
│   │   │       └── route.ts  # API route to proxy requests to The Graph
│   │   ├── layout.tsx        # Main app layout
│   │   └── page.tsx          # Main page component
│   ├── components/
│   │   └── PoolDashboard.tsx # The main dashboard component
│   └── lib/
│       └── subgraph-service.ts # Service for fetching data from the subgraph
├── .env.local           # Environment variables (untracked)
├── next.config.ts       # Next.js configuration
└── package.json         # Project dependencies and scripts
```

## ⚙️ How It Works

The application follows a simple data flow:

1.  The `PoolDashboard.tsx` component on the client-side calls the `getPoolData` function from `subgraph-service.ts`.
2.  The `getPoolData` function makes a `POST` request to our internal API route at `/api/subgraph`.
3.  The API route in `route.ts` receives the request, attaches the `GRAPH_API_KEY` from environment variables, and forwards the GraphQL query to the official Uniswap v3 subgraph URL.
4.  The subgraph returns the data, which is then passed back to the frontend and displayed in the `PoolDashboard.tsx` component.

This architecture keeps the API key secure on the server-side and avoids exposing it to the client.

## 🚀 Deployment

The easiest way to deploy this Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme), from the creators of Next.js.

Remember to set the `GRAPH_API_KEY` environment variable in your Vercel project settings.

Check out the [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.