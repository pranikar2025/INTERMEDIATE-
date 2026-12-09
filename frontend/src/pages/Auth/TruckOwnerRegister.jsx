
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { truckOwnerRegisterSchema } from "../../components/formschema/registerSchema";
import { useNavigate, Link } from "react-router-dom";

function TruckOwnerRegister() {
  const navigate = useNavigate();
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const {
    register, handleSubmit,  formState: { errors }} = useForm({
    resolver: zodResolver(truckOwnerRegisterSchema)
  });
  const onSubmit = async (data) => {
    try {
      setLoading(true);
      setMessage("");

      const response = await fetch(
        "https://intermediate-6ft8-4hxhkhzpl-pranika1.vercel.app//api/users/register",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            name: data.ownerName,
            email: data.email,
            phone: data.phone,
            password: data.password,
            role: "truckowner"
          })
        }
      );
      const result = await response.json();
      if (!response.ok) {
        setMessage(result.message || "Registration failed");
        return;
      }
      navigate("/truckowner-login", {
        state: {
          message: "Registration successful. Please login."
        }
      });

    } catch (error) {
      console.log("Truck Owner Registration Error:", error);
      setMessage("Unable to connect to the server");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center p-4">
      <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-md">

        <h2 className="text-2xl font-bold text-blue-700 text-center mb-2">
          Truck Owner Registration
        </h2>

        <p className="text-gray-600 text-center mb-6">
          Create your LaneLedger Truck Owner Account.
        </p>

        {message && (
          <p className="text-red-500 text-center mb-4">
            {message}
          </p>
        )}

        <form onSubmit={handleSubmit(onSubmit)}>

          <div className="mb-4">
            <label className="block mb-2 font-medium">
              Owner Name
            </label>
            <input
              type="text"
              {...register("ownerName")}
              placeholder="Enter owner name"
              className="w-full border border-gray-300 p-2 rounded"
            />
            <p className="text-red-500 text-sm mt-1">
              {errors.ownerName?.message}
            </p>
          </div>

          <div className="mb-4">
            <label className="block mb-2 font-medium">
              Email
            </label>
            <input
              type="email"
              {...register("email")}
              placeholder="Enter email"
              className="w-full border border-gray-300 p-2 rounded"
            />
            <p className="text-red-500 text-sm mt-1">
              {errors.email?.message}
            </p>
          </div>

          <div className="mb-4">
            <label className="block mb-2 font-medium">
              Phone Number
            </label>
            <input
              type="text"
              {...register("phone")}
              placeholder="Enter phone number"
              className="w-full border border-gray-300 p-2 rounded"
            />
            <p className="text-red-500 text-sm mt-1">
              {errors.phone?.message}
            </p>
          </div>

          <div className="mb-4">
            <label className="block mb-2 font-medium">
              Password
            </label>
            <input
              type="password"
              {...register("password")}
              placeholder="Create password"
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
            {loading ? "Registering..." : "Register"}
          </button>

        </form>

        <p className="text-center mt-5 text-gray-600">
          Already have an account?{" "}
          <Link to="/truckowner-login" className="text-blue-600">
            Login
          </Link>
        </p>

      </div>
    </div>
  );
}

export default TruckOwnerRegister;
