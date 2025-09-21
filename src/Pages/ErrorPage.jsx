import { AlertCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function ErrorPage() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-[#0d1117] p-4">
      <AlertCircle className="text-cyan-400 w-12 h-12 mb-4" />
      <h1 className="text-4xl font-bold text-gray-100 mb-2">Oops! Page Not Found</h1>
      <p className="text-gray-300 mb-6 text-center max-w-md">
        The page you are looking for doesn't exist or has been moved. Please check the URL or go back to the homepage.
      </p>
      <button
        onClick={() => navigate("/")}
        className="bg-cyan-400 hover:bg-cyan-300 text-gray-900 font-semibold px-6 py-2 rounded-lg transition"
      >
        Go Home
      </button>
    </div>
  );
}
