import { useAuth } from "../hooks/useAuth";

const Header = () => {
  const { isAuthenticated, logout } = useAuth();

  return (
    <nav>
      <h3>My App</h3>

      {isAuthenticated && (
        <button onClick={logout}>Logout</button>
      )}
    </nav>
  );
};

export default Header;