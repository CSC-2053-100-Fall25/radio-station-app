  import { useState } from 'react'
  import StationCard from './components/StationCard'
  import { sampleStations } from './data/sampleStations'
  import './App.css'

  function App() {
    const [stations] = useState(sampleStations);

    return (
      <div className="App">
        <header>
          <h1>RadioLand Station List</h1>
          <p>Philadelphia Area Radio Stations</p>
        </header>

        <main>
          <div className="station-count">
            Found {stations.length} stations
          </div>

          <div className="station-list">
            {stations.map((station) => (
              <StationCard key={station.callsign} station={station} />
            ))}
          </div>
        </main>
      </div>
    )
  }

  export default App
