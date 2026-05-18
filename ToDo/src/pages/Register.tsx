import { useState } from "react";
import { Link, useNavigate,} from "react-router-dom";

const Register = () => {

  const navigate = useNavigate();

  const [user, setUser] = useState({ email: "", password: "", });

  const handleRegister = (  e: React.FormEvent) => {
    e.preventDefault();

    localStorage.setItem( "user", JSON.stringify(user));

    alert( "Registration Successful" );

    navigate("/");
  };

  return (

    <div className="auth-page">

   <div className="auth-container">

      <h1> Register </h1>

      <form onSubmit={  handleRegister } >
        <input
          type="email"
          placeholder="Email"
          onChange={(e) =>
            setUser({  ...user, email: e.target.value, })
          }
        />

        <input
          type="password"
          placeholder="Password"
          onChange={(e) =>
            setUser({ ...user, password:  e.target.value, })
          }
        />

        <button type="submit">
          Register
        </button>
      </form>

      <p> Already Registered?
        <Link to="/">
          Login
        </Link>
      </p>
    </div>

 </div>

  
  );
};

export default Register;