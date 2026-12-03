import "./App.css";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Verification from "./components/Verification";
import CandidateCard from "./components/candidateCard";
import Results from "./components/Results";
import Footer from "./components/Footer";
import { useState } from "react";

function App() {
  const [selectedCandidate, setSelectedCandidate] = useState(null);
  const candidates = [
    {
      id: 1,
      name: "Possible Kells",
      position: "President",
      manifesto: "Building a better student community.",
    },
    {
      id: 2,
      name: "Joshua Funds",
      position: "Vice President",
      manifesto: "Creating more opportunities for student.",
    },
    {
      id: 3,
      name: "Alex Obi",
      position: "General Secretary",
      manifesto: "Promoting transparency and accountability.",
    },

  ];

  const registeredUsers = [
    { id: "STU001", name: "John" },
    { id: "STU002", name: "Mary" },
    { id: "STU003", name: "David" },
  ];


  const [name, setName] = useState("");
  const [studentId, setStudentId] = useState("");
  const [verifiedUser, setVerifiedUser] = useState(null);
  const [message, setMessage] = useState("");

  const [votes, setVotes] = useState({});
  const [votedUsers, setVotedUsers] = useState([]);


  function verifyUser() {
    const user = registeredUsers.find(function (user) {
      return (
        user.name.toLowerCase() === name.toLowerCase() &&
        user.id === studentId
      );
    });

    if (user) {
      if (votedUsers.includes(user.id)) {
        setVerifiedUser(null);
        setMessage("You have already voted!");
        return;
      }

      setVerifiedUser(user);
      setMessage("Verification successful!");
    }
  }

  

  function castVote() {
    if (!verifiedUser) {
      setMessage("Please verify your identity first.");
      return;
    }

    if (votedUsers.includes(verifiedUser.id)) {
      setMessage("You have already voted!");
      return;
    }

    if (!selectedCandidate) {
      setMessage("Please select a candidate.");
      return;
    }

    setVotes(function (previousVotes) {
      return {
        ...previousVotes,
        [selectedCandidate]: (previousVotes[selectedCandidate] || 0) + 1,
      };
    });

    setVotedUsers([...votedUsers, verifiedUser.id]);
    setMessage("Your vote has been submitted successfully!");
  }

  const totalVotes = Object.values(votes).reduce(function (total, count) {
    return total + count;
  }, 0);


  return (
    <div>
      <Navbar />
      <Hero />
      <Verification
        name={name}
        setName={setName}
        studentId={studentId}
        setStudentId={setStudentId}
        verifyUser={verifyUser}
        message={message}
      />

      {verifiedUser && (
        <p className="welcome-message">
          Welcome, {verifiedUser.name}! You are eligible to vote.
        </p>
      )}

      <section className="candidates" id="candidates">
        <h2>Meet the Candidates</h2>

        <div className="candidate-container">
          {candidates.map((candidate) => (
            <CandidateCard
              key={candidate.id}
              candidate={candidate}
              selected={selectedCandidate === candidate.id}
              onSelect={setSelectedCandidate}
              onVote={castVote}
              isVerified={!!verifiedUser}
              hasVoted={verifiedUser && votedUsers.includes(verifiedUser.id)}
            />
          ))}
        </div>
      </section>
      <p className="total-votes">
        Total Votes Cast: {totalVotes}
      </p>



      <Results candidates={candidates} votes={votes} />
      <Footer />


    </div>
  );
}

export default App;
