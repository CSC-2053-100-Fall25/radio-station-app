  function StationCard({ station }) {
    return (
      <div className="station-card">
        <div className="station-header">
          <div className="frequency">{station.frequency}</div>
          <div className="callsign">{station.callsign}</div>
        </div>

        <div className="station-info">
          <div className="format">{station.format}</div>
          <div className="slogan">"{station.slogan}"</div>
          <div className="location">{station.city}, {station.sp}</div>
        </div>

        <div className="station-details">
          <div>Distance: {station.distance} miles</div>
          <div>Signal: {station.field_strength} dBuV/m</div>
          {station.mlb && <div>⚾ {station.mlb}</div>}
          {station.nfl && <div>🏈 {station.nfl}</div>}
        </div>
      </div>
    );
  }
export default StationCard;
