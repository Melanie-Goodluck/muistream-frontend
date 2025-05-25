import { useState } from "react";
import { Link } from "react-router-dom";
import { useAuthStore } from "../store/authUser";
import { Eye, EyeOff, Loader } from "lucide-react";

const LoginPage = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [needsVerification, setNeedsVerification] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const {
    login,
    isLoggingIn,
    resendVerificationEmail,
    isResendingVerification,
  } = useAuthStore();

  const handleLogin = async (e) => {
    e.preventDefault();
    setNeedsVerification(false);

    try {
      await login({ email, password });
    } catch (error) {
      if (error.response?.data?.message?.includes("verify your email")) {
        setNeedsVerification(true);
      }
    }
  };

  const handleResendVerification = async (e) => {
    e.preventDefault();
    await resendVerificationEmail(email);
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
          <h2 className="text-center text-white text-xl sm:text-2xl font-bold">Log In</h2>

          {needsVerification && (
            <div className="rounded-md bg-yellow-50 p-4">
              <div className="flex">
                <div className="ml-3">
                  <h3 className="text-sm font-medium text-yellow-800">
                    Please verify your email before logging in
                  </h3>
                  <div className="mt-2">
                    <button
                      onClick={handleResendVerification}
                      disabled={isResendingVerification}
                      className="text-sm font-medium text-yellow-800 underline"
                    >
                      {isResendingVerification ? (
                        <span className="flex items-center">
                          <Loader className="animate-spin h-4 w-4 mr-2" />
                          Sending...
                        </span>
                      ) : (
                        "Resend verification email"
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          <form className="space-y-3 sm:space-y-4" onSubmit={handleLogin}>
            <div>
              <label htmlFor="email" className="text-sm font-medium text-gray-300 block">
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

            <button
              type="submit"
              disabled={isLoggingIn}
              className="w-full py-2 mt-2 bg-red-600 text-white font-semibold rounded-md hover:bg-red-700 transition-colors"
            >
              {isLoggingIn ? (
                <span className="flex items-center justify-center">
                  <Loader className="animate-spin h-4 w-4 mr-2" />
                  Logging in...
                </span>
              ) : (
                "Log In"
              )}
            </button>
          </form>

          <p className="text-center text-gray-400 text-sm sm:text-base">
            Don't have an account?{" "}
            <Link to="/signup" className="text-red-500 hover:underline">
              Sign Up
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
