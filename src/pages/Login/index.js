import LoginForm from "../../components/LoginForm";

const Login = () => {
  return (
    <div className="login-page">
      <div>
        <h1>NXTFLIX</h1>

        <p>
          Unlimited movies, shows and more.
          <br />
          Watch anywhere. Cancel anytime.
        </p>
      </div>

      <LoginForm />
    </div>
  );
};

export default Login;