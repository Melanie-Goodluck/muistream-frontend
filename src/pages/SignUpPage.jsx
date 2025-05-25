import { useState } from "react";
import { Link } from "react-router-dom";
import { useAuthStore } from "../store/authUser";
import { useNavigate } from "react-router-dom";
import { Loader } from "lucide-react";
import { Eye, EyeOff } from "lucide-react";

const SignUpPage = () => {
  const { searchParams } = new URL(document.location);
  const emailValue = searchParams.get("email");
  const navigate = useNavigate();

  const [email, setEmail] = useState(emailValue || "");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const { signup, isSigningUp } = useAuthStore();

  const handleSignUp = async (e) => {
    e.preventDefault();
    try {
      await signup({ email, username, password });
      // ✅ Redirect after successful signup
      navigate("/login");
    } catch (error) {
      // error handling already done inside store with toast
    }
  };

  return (
    <div className="min-h-screen w-full hero-bg">
      <header className="max-w-6xl mx-auto flex items-center justify-between p-4">
        <Link to={"/"}>
          <img src="/ms.svg" alt="logo" className="w-36 sm:w-52" />
        </Link>
      </header>

      <div className="flex justify-center items-center px-4 pb-6 pt-2 sm:pt-8 md:pt-12">
        <div className="w-full max-w-md p-4 sm:p-6 md:p-8 space-y-4 bg-black/60 rounded-lg shadow-md">
          <h1 className="text-center text-white text-xl sm:text-2xl font-bold">
            Sign Up
          </h1>

          <form className="space-y-3 sm:space-y-4" onSubmit={handleSignUp}>
            <div>
              <label
                htmlFor="email"
                className="text-sm font-medium text-gray-300 block"
              >
                Email
              </label>
              <input
                type="email"
                className="w-full px-3 py-2 mt-1 border border-gray-700 rounded-md bg-transparent text-white focus:outline-none focus:ring"
                placeholder="you@example.com"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div>
              <label
                htmlFor="username"
                className="text-sm font-medium text-gray-300 block"
              >
                Username
              </label>
              <input
                type="text"
                className="w-full px-3 py-2 mt-1 border border-gray-700 rounded-md bg-transparent text-white focus:outline-none focus:ring"
                placeholder="johndoe"
                id="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
            </div>

            <div>
              <label
                htmlFor="password"
                className="text-sm font-medium text-gray-300 block"
              >
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"} // ✅ Toggle input type
                  className="w-full px-3 py-2 mt-1 border border-gray-700 rounded-md bg-transparent text-white focus:outline-none focus:ring pr-10"
                  placeholder="*****"
                  id="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                <span
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 cursor-pointer"
                  onClick={() => setShowPassword((prev) => !prev)}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </span>
              </div>
              <p className="text-xs text-gray-400 mt-1">
                Password should be at least 6 characters long.
              </p>
            </div>
            <button
              type="submit"
              disabled={isSigningUp}
              className="w-full py-2 mt-2 bg-red-600 text-white font-semibold rounded-md hover:bg-red-700 transition-colors flex justify-center items-center"
            >
              {isSigningUp ? (
                <span className="flex items-center">
                  <Loader className="animate-spin h-4 w-4 mr-2" />
                  Signing up...
                </span>
              ) : (
                "Sign Up"
              )}
            </button>
          </form>
          <div className="text-center text-gray-400 text-sm sm:text-base">
            Already a member?{" "}
            <Link to={"/login"} className="text-red-500 hover:underline">
              Sign In
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignUpPage;
