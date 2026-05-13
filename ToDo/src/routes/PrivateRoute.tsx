import { Navigate,} from "react-router-dom";

interface Props { children: JSX.Element;}

const PrivateRoute = ({ children,}: Props) => {
  const isAuth = localStorage.getItem( "isAuth" );
  return isAuth ? children: <Navigate to="/" />;
};

export default PrivateRoute;