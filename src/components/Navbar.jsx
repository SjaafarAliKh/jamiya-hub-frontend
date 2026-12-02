import { Link } from 'react-router';
import { useAuth } from '../context/AuthContext';

function Navbar() {
  const { logout, user } = useAuth()

  return (
    <nav>
      <Link to='/'>Homepage</Link>
      <Link to='/jamiyas'>All Jamiyas</Link>

      {user ? (
        <>
          <Link to='/dashboard'>Dashboard</Link>
          <Link to='/my-jamiyas'>My Jamiyas</Link>
          <Link to='/jamiyas/create'>Create Jamiya</Link>


          <button onClick={logout}>Sign Out</button>
        </>
      ) : (
        <>
          <Link to='/sign-up'>Sign Up</Link>
          <Link to='/sign-in'>Sign In</Link>
        </>
      )}
    </nav>
  );
}

export default Navbar;