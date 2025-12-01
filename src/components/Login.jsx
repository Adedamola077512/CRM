import { FaUser, FaLock,  FaSignInAlt } from 'react-icons/fa';
import './Login.css';
import { useForm } from "react-hook-form";
import unnamaed from '../assets/unnamed.png';
import { useNavigate } from "react-router-dom";

function Login() { 
  const navigate = useNavigate();
  const { register, handleSubmit } = useForm();

  const onSubmit = (data) => {
    console.log("Login Data:", data);
    navigate("dashboard");
  };

  return (
    <div className="login-page">
      <div className="login-container">
        <div className="login-left">
          <div className="login-brand">
            <img src={unnamaed} alt="School Logo" className="logo" />
            <p>Customer Relationship Result</p>
          </div>
        </div>

        <div className="login-form-container">
          <div className="login-card">
            <div className="login-header">
              <h2>Customer Relationship Result</h2>
              <p>Welcome! Please login to continue</p>
            </div>

            <form onSubmit={handleSubmit(onSubmit)}>
              <div className="form-fields-container">

                <div className="input-container">
                  <div className="input-wrapper">
                    <FaUser className="input-icon" />
                    <input
                      type="text"
                      placeholder="Enter Your Username"
                      {...register("username", { required: true })}
                      required
                    />
                  </div>
                </div>

                <div className="input-container">
                  <div className="input-wrapper">
                    <FaLock className="input-icon" />
                    <input
                      type="password"
                      placeholder="Enter password"
                      {...register("password", { required: true })}
                      required
                    />
                  </div>
                </div>

                <button type="submit" className="login-btn">
                  <FaSignInAlt className="me-2" /> Login
                </button>
              </div>
            </form>

            <div className="login-footer">
              <p>Forgot password? Contact your administrator</p>
              <p>© {new Date().getFullYear()} School Result System</p>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}

export default Login;
