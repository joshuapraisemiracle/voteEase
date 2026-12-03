function CandidateCard({ candidate, selected, onSelect, onVote, isVerified, hasVoted }) {


    return (
        <div className={selected ? "candidate-card selected" : "candidate-card"}>

            <div className="candidate-avatar">
                {candidate.name.charAt(0)}
            </div>

            <h3>{candidate.name}</h3>

            <p className="candidate-position">
                {candidate.position}
            </p>

            <p className="candidate-manifesto">
                {candidate.manifesto}
            </p>

            <button
                className="select-btn"
                onClick={() => onSelect(candidate.id)}
                disabled={!isVerified || hasVoted}
            >
                {selected ? "Selected" : "Select Candidate"}
            </button>

            {isVerified && !hasVoted && (
                <button className="vote-btn" onClick={onVote}>
                    Vote
                </button>
            )}

            {hasVoted && <p>You have already voted.</p>}




        </div>
    );
}

export default CandidateCard;