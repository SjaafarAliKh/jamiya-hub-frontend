import { useState } from 'react';
import { useNavigate } from 'react-router';

import { signIn } from '../../services/authService';
import { useAuth } from '../../context/AuthContext';

const SignInForm = ({ }) => {
  const { setUser } = useAuth();
  const navigate = useNavigate();
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    username: '',
    password: '',
  });
  const [submitting, setSubmitting] = useState(false);


  function handleChange(event) {
    setError("");
    setFormData({ ...formData, [event.target.name]: event.target.value });
  }

  async function handleSubmit(event) {
    event.preventDefault();
    try {
      setSubmitting(true);
      const signedInUser = await signIn(formData);
      setUser(signedInUser);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || "Invalid username or password.");
      setSubmitting(false);
    }
  };

  return (
    <main>
      <h1>Sign In</h1>
      {error && <p className='error' style={{ color: 'red' }}>{error}</p>}
      <form autoComplete='off' onSubmit={handleSubmit}>
        <div>
          <label htmlFor='username'>Username:</label>
          <input
            type='text'
            autoComplete='off'
            id='username'
            value={formData.username}
            name='username'
            onChange={handleChange}
            required
          />
        </div>
        <div>
          <label htmlFor='password'>Password:</label>
          <input
            type='password'
            autoComplete='off'
            id='password'
            value={formData.password}
            name='password'
            onChange={handleChange}
            required
          />
        </div>
        <div>
          <button type="submit" disabled={submitting}>
            {submitting ? 'Signing in...' : 'Sign In'}
          </button>
          <button type="button" onClick={() => navigate('/')}>Cancel</button>
        </div>
      </form>
    </main>
  );
};

export default SignInForm;
