function Results({ candidates, votes }) {
  return (
    <section className="results" id="results">
      <h2>Live Election Results</h2>

      <div className="results-container">
        {candidates.map(function (candidate) {
          return (
            <div className="result-card" key={candidate.id}>
              <h3>{candidate.name}</h3>
              <p>{candidate.position}</p>
              <h2>{votes[candidate.id] || 0} Votes</h2>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default Results;