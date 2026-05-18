import { useState } from "react";

import { Link, useNavigate,} from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const handleLogin = ( e: React.FormEvent) => {
    e.preventDefault();

    const user = localStorage.getItem( "user" );

    if (!user) {
      alert( "Please Register First");
      return;
    }

    const storedUser = JSON.parse(user);

    if ( storedUser.email === email && storedUser.password ===  password) {
      localStorage.setItem( "isAuth", "true");
      localStorage.setItem( "userEmail",email);
      navigate("/dashboard");
    } else {
      alert( "Invalid Credentials");
    }
  };

  return (

     <div className="auth-page">
    <div className="auth-container">
      <h1>Login</h1>
      <form onSubmit={handleLogin}>
        <input
          type="email"
          placeholder="Email"
          onChange={(e) => setEmail( e.target.value )
          }
        />

        <input
          type="password"
          placeholder="Password"
          onChange={(e) => setPassword( e.target.value )
          }
        />

        <button type="submit">
          Login
        </button>

      </form>

      <p>
        No account?
        <Link to="/register">
          Register
        </Link>
      </p>

    </div>
    </div>
  );
};

export default Login;