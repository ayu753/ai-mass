import { useState } from 'react';
import './index.css';
import { analyzeMassBalance } from './services/aiService';

function App() {
  const [scenario, setScenario] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const handleAnalyze = async () => {
    setLoading(true);
    setResult(null);
    try {
      const response = await analyzeMassBalance(scenario);
      setResult(response);
    } catch (error) {
      console.error(error);
      setResult({
        status: 'error',
        title: 'Error Analyzing Data',
        message: 'Could not reach the AI service.',
        reasoning: ''
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app-container">
      <header className="header">
        <h1>AI Biomass Calculator</h1>
        <p>Validate your fermentation scenarios and verify mass balances with AI reasoning.</p>
      </header>

      <div className="main-content">
        <section className="glass-panel input-section">
          <div className="form-group">
            <label>Fermentation Scenario</label>
            <textarea 
              value={scenario}
              onChange={(e) => setScenario(e.target.value)}
              placeholder="E.g., Aerobic growth of E. coli on glucose to produce acetate..."
            />
          </div>

          <button className="btn-primary" onClick={handleAnalyze} disabled={loading || !scenario}>
            <div className="btn-content">
              {loading && <span className="loader"></span>}
              {loading ? 'Analyzing...' : 'Analyze Mass Balance'}
            </div>
          </button>
        </section>

        <section className="glass-panel results-area">
          <h2>AI Analysis Results</h2>
          
          {!result && !loading && (
            <div className="results-placeholder">
              Enter your natural language scenario, then click analyze. The AI will extract the parameters automatically!
            </div>
          )}

          {result && (
            <div className="result-layout">
              <div className={`result-card ${result.status}`}>
                <h3>
                  {result.status === 'success' ? '✅' : '❌'} {result.title}
                </h3>
              </div>
              
              <div className="result-card">
                <h3>🧠 AI Understanding</h3>
                <p>{result.understanding}</p>
              </div>

              <div className="result-card">
                <h3>🔍 Data Extraction</h3>
                <p>{result.extraction}</p>
              </div>

              <div className="result-card">
                <h3>⚖️ Mass Balance Check</h3>
                <p>{result.balanceCheck}</p>
              </div>

              <div className="result-card conclusion-card">
                <h3>💡 Conclusion</h3>
                <p><strong>{result.conclusion}</strong></p>
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

export default App;
