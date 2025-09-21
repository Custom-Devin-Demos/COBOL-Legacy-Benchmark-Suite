import { useState } from 'react';
import './App.css';

interface Portfolio {
  id: string;
  name: string;
  totalValue: number;
  lastUpdated: string;
}

function App() {
  const [portfolios] = useState<Portfolio[]>([
    {
      id: 'PORT001',
      name: 'Conservative Growth Portfolio',
      totalValue: 125000.5,
      lastUpdated: '2024-01-15',
    },
    {
      id: 'PORT002',
      name: 'Aggressive Growth Portfolio',
      totalValue: 89750.25,
      lastUpdated: '2024-01-15',
    },
  ]);

  return (
    <div className="app">
      <header className="app-header">
        <h1>COBOL Legacy Benchmark Suite</h1>
        <p>Investment Portfolio Management System - Frontend</p>
      </header>

      <main className="app-main">
        <section className="portfolio-section">
          <h2>Portfolio Overview</h2>
          <div className="portfolio-grid">
            {portfolios.map(portfolio => (
              <div key={portfolio.id} className="portfolio-card">
                <h3>{portfolio.name}</h3>
                <p className="portfolio-id">ID: {portfolio.id}</p>
                <p className="portfolio-value">
                  $
                  {portfolio.totalValue.toLocaleString('en-US', {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  })}
                </p>
                <p className="portfolio-updated">
                  Last Updated: {portfolio.lastUpdated}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="system-info">
          <h2>System Information</h2>
          <p>
            This React TypeScript frontend interfaces with the COBOL Legacy
            Investment Portfolio Management System.
          </p>
          <p>
            Built with React 18, TypeScript, and Vite for modern web
            development.
          </p>
        </section>
      </main>
    </div>
  );
}

export default App;
