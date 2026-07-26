import LoginForm from "../../components/LoginForm";
import "./index.css";

const Login = () => {
  return (
    <div className="login-page">
      <div className="login-left">
        <h1 className="login-logo">NXTFLIX</h1>

        <p className="login-description">
          Unlimited movies, shows and more.
          <br />
          Watch anywhere. Cancel anytime.
        </p>
      </div>

      <div className="login-right">
        <LoginForm />
      </div>
    </div>
  );
};

export default Login;