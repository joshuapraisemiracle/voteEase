
function Verification({ name, setName, studentId, setStudentId, verifyUser, message }) {
    return (
        <section className="verification">
            <div className="verification-content">
                <h2>Verify Your Eligibility</h2>

                <p>Enter your registered name and student ID to participate in the election.</p>

                <input
                    type="text"
                    placeholder="Enter your full name"
                    value={name}
                    onChange={function (event) {
                        setName(event.target.value);
                    }}
                />

                <input
                    type="text"
                    placeholder="Enter your student ID"
                    value={studentId}
                    onChange={function (event) {
                        setStudentId(event.target.value);
                    }}
                />

                <button className="verify-btn" onClick={verifyUser}>
                    Verify Eligibility
                </button>

                {message && (
                    <p className={
                        message.includes("successful") ? "message success" : "message error"
                    }>
                        {message}
                    </p>
                )}
            </div>
        </section>
    );
}

export default Verification;
