import './App.css'
import { water } from './chemistry/molecules'
import Molecule2D from './components/Molecule2D'

function App() {
  return (
    <div className="app">
      <header className="header">
        <div className="logo">
          Molecule Studio
        </div>

        <div className="header-actions">
          <button>New Molecule</button>
          <button>Load</button>
        </div>
      </header>

      <main className="main">

        <section className="search-section">
          <h1>Explore Molecules</h1>

          <p>
            Create, visualize, and interact with chemical structures.
          </p>

          <div className="search-bar">
            <input
              type="text"
              placeholder="Search for a molecule..."
            />

            <button>Search</button>
          </div>
        </section>

        <section className="viewer-grid">

          <div className="viewer">
            <div className="viewer-header">
              <h2>2-D Structure</h2>
            </div>

            <div className="viewer-content">
              <Molecule2D molecule={water} />
            </div>
          </div>

          <div className="viewer">
            <div className="viewer-header">
              <h2>3-D Structure</h2>
            </div>

            <div className="viewer-content">
              <p>3-D molecular structure will appear here.</p>
            </div>
          </div>

        </section>

        <section className="molecule-info">

          <h2>Molecule Information</h2>

          <div className="info-grid">

            <div>
              <span>Name</span>
              <strong>{water.name}</strong>
            </div>

            <div>
              <span>Formula</span>
              <strong>{water.formula}</strong>
            </div>

            <div>
              <span>Molecular Weight</span>
              <strong>{water.molecularWeight} g/mol</strong>
            </div>

            <div>
              <span>Atoms</span>
              <strong>{water.atoms.length}</strong>
            </div>

            <div>
              <span>Bonds</span>
            <strong>{water.bonds.length}</strong>
            </div>

          </div>

        </section>

      </main>
    </div>
  )
}

export default App