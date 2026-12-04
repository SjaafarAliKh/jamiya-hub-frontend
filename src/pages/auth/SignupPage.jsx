import { useState } from "react";
import { useNavigate } from "react-router";
import { signUp } from "../../services/authService";

function Signup() {
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const [formData, setFormData] = useState({
    username: "",
    fullName: "",
    phone: "",
    password: "",
    passwordConf: "",

  });
  const [submitting, setSubmitting] = useState(false);

  const { username, fullName, phone, password, passwordConf } = formData;

  function handleChange(event) {
    setError("");
    setFormData({ ...formData, [event.target.name]: event.target.value });

  }

  async function handleSubmit(event) {
    event.preventDefault();

    // Frontend Validation for Password
    const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d).{8,}$/;
    if (!passwordRegex.test(password)) {
      setError("Password must be at least 8 characters and contain at least one letter and one number.");
      return;
    }

    try {
      setSubmitting(true);
      await signUp(formData);
      navigate('/sign-in');
    } catch (err) {
      setError(err.response?.data?.message || "An unexpected error occurred.");
      setSubmitting(false);
    }
  }

  function isFormInvalid() {
    return !(username.trim() && fullName.trim() && password && password === passwordConf);
  }

  return (
    <main>
      <h1>Sign Up</h1>
      {error && <p className="error" style={{ color: 'red' }}>{error}</p>}
      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="username">Username:</label>
          <input type="text" id="username" value={username} name="username" onChange=
            {handleChange}
            required />
        </div>
        <div>
          <label htmlFor="fullName">Full Name:</label>
          <input type="text" id="fullName" value={fullName} name="fullName" onChange=
            {handleChange}
            required />
        </div>
        <div>
          <label htmlFor="phone">Phone:</label>
          <input type="tel" id="phone" value={phone} name="phone" onChange=
            {handleChange}
            required />
        </div>
        <div>
          <label htmlFor="password">Password:</label>
          <input type="password" id="password" value={password} name="password" onChange=
            {handleChange}
            required />
        </div>
        <div>
          <label htmlFor="confirm">Confirm Password:</label>
          <input type="password" id="confirm" value={passwordConf} name="passwordConf" onChange=
            {handleChange}
            required />
        </div>
        <div>
          <button type="submit" disabled={isFormInvalid() || submitting}>
            {submitting ? 'Signing up...' : 'Sign Up'}
          </button>
          <button type="button" onClick={() => navigate("/")}>Cancel</button>
        </div>
      </form>
    </main>
  );
}
export default Signup;
