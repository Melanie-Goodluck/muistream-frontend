import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useAuthStore } from "../store/authUser";
import { CheckCircle, XCircle, Loader } from "lucide-react";

const EmailVerificationPage = () => {
  const { token } = useParams();
  const navigate = useNavigate();
  const { verifyEmail } = useAuthStore();
  const [status, setStatus] = useState("verifying");
  const [message, setMessage] = useState("Verifying your email...");

  useEffect(() => {
    const verify = async () => {
      try {
        const result = await verifyEmail(token);
        if (result.success) {
          setStatus("success");
          setMessage("Your email has been verified successfully! You can now log in.");
          // Redirect to login page after 3 seconds
          setTimeout(() => {
            navigate("/login");
          }, 3000);
        } else {
          setStatus("error");
          setMessage(result.message || "Verification failed. Please try again.");
        }
      } catch (error) {
        setStatus("error");
        setMessage(
          error.response?.data?.message || 
          "Verification failed. The link may be invalid or expired."
        );
      }
    };

    verify();
  }, [token, navigate, verifyEmail]);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gray-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-md space-y-8">
        <div>
          <h2 className="mt-6 text-center text-3xl font-bold tracking-tight text-gray-900">
            Email Verification
          </h2>
        </div>
        <div className="bg-white p-8 rounded-lg shadow-md">
          {status === "verifying" && (
            <div className="text-center py-8">
              <Loader className="animate-spin mx-auto h-12 w-12 text-indigo-600" />
              <p className="mt-4 text-lg text-gray-600">{message}</p>
            </div>
          )}
          
          {status === "success" && (
            <div className="text-center py-8">
              <CheckCircle className="mx-auto h-12 w-12 text-green-500" />
              <p className="mt-4 text-lg text-green-700">{message}</p>
              <button
                onClick={() => navigate("/login")}
                className="mt-6 w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
              >
                Go to Login
              </button>
            </div>
          )}
          
          {status === "error" && (
            <div className="text-center py-8">
              <XCircle className="mx-auto h-12 w-12 text-red-500" />
              <p className="mt-4 text-lg text-red-700">{message}</p>
              <button
                onClick={() => navigate("/login")}
                className="mt-6 w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
              >
                Back to Login
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default EmailVerificationPage;