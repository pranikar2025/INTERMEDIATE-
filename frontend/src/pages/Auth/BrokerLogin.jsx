
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { brokerLoginSchema } from "../../components/formschema/registerSchema";
import { useNavigate, Link } from "react-router-dom";

function BrokerLogin() {
  const navigate = useNavigate();

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const {
    register,handleSubmit,formState: { errors }} = useForm({
    resolver: zodResolver(brokerLoginSchema)
  });

  const onSubmit = async (data) => {
    try {
      setLoading(true);
      setMessage("");

      const response = await fetch(
        "https://intermediate-6ft8-4hxhkhzpl-pranika1.vercel.app//api/users/login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            email: data.email,
            password: data.password,
            role: "broker"
          })
        }
      );

      const result = await response.json();

      if (!response.ok) {
        setMessage(result.message || "Invalid credentials");
        return;
      }

      navigate("/broker-dashboard", {
        state: {
          user: result.data
        }
      });

    } catch (error) {
      console.log("Login Error:", error);
      setMessage("Unable to connect to the server");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center p-4">
    <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-md">

    <h2 className="text-2xl font-bold text-blue-700 text-center mb-2">
          Broker Login
    </h2>

    <p className="text-gray-600 text-center mb-6">
          Login to your LaneLedger account
    </p>
    {message && (
          <p className="text-red-500 text-center mb-4">
            {message}
          </p>
        )}

    <form onSubmit={handleSubmit(onSubmit)}>
          <div className="mb-4">
            <label className="block mb-2 font-medium">
              Email
            </label>

            <input
              type="email"
              {...register("email")}
              placeholder="Enter your email"
              className="w-full border border-gray-300 p-2 rounded"
            />

            <p className="text-red-500 text-sm mt-1">
              {errors.email?.message}
            </p>
          </div>

          <div className="mb-4">
          <label className="block mb-2 font-medium">
              Password
          </label>

            <input
              type="password"
              {...register("password")}
              placeholder="Enter password"
              className="w-full border border-gray-300 p-2 rounded"
            />

            <p className="text-red-500 text-sm mt-1">
              {errors.password?.message}
            </p>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 disabled:bg-gray-400"
          >
            {loading ? "Logging in..." : "Login"}
          </button>

        </form>

        <p className="text-center mt-5 text-gray-600">
          Don't have an account?{" "}
          <Link to="/broker-register" className="text-blue-600">
            Register
          </Link>
        </p>

          <div className="text-center mt-4">
          <Link to="/" className="text-gray-500 hover:text-blue-600">
            Back to Home
          </Link>
          </div>

      </div>
    </div>
  );
}

export default BrokerLogin;

