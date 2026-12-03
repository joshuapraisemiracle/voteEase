function Navbar() {
  return (
    <nav>
      <div className="logo">
        VoteEase
      </div>

      <ul>
        <li><a href="#">Home</a></li>
        <li><a href="#candidates">Candidates</a></li>
        <li><a href="#results">Results</a></li>
      </ul>

      <button className="login-btn">
        Get Started
      </button>
    </nav>
  );
}

export default Navbar;