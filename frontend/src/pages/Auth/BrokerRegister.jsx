
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { brokerRegisterSchema } from "../../components/formschema/registerSchema";
import { useNavigate, Link } from "react-router-dom";

function BrokerRegister() {
  const navigate = useNavigate();
  const {
    register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(brokerRegisterSchema)
  });
  const onSubmit = (data) => {
  console.log("Broker Registration Details:", data);
    navigate("/broker-login", {
      state: data
    });
  };
  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center p-4">
    <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-md">
    <h2 className="text-2xl font-bold text-blue-700 text-center mb-2">
          Broker Registration
    </h2>
        <p className="text-gray-600 text-center mb-6">
          Create your LaneLedger account
        </p>

    <form onSubmit={handleSubmit(onSubmit)}>
          <div className="mb-4">
          <label className="block mb-2 font-medium">
              Broker Name
          </label>
            <input
              type="text"
              {...register("brokerName")}
              placeholder="Enter broker name"
              className="w-full border border-gray-300 p-2 rounded"
            />
            <p className="text-red-500 text-sm mt-1">
              {errors.brokerName?.message}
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
              className="w-full border border-gray-300 p-2 rounded" />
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
              placeholder="Enter 10-digit phone number"
              className="w-full border border-gray-300 p-2 rounded"/>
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
              className="w-full border border-gray-300 p-2 rounded" />
            <p className="text-red-500 text-sm mt-1">
              {errors.password?.message}
            </p>
            </div>
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700" >
            Register
          </button>
          </form>
        <p className="text-center mt-5 text-gray-600">
          Already have an account?{" "}
         <Link to="/broker-login" className="text-blue-600">
            Login
          </Link>
          </p>
      </div>
    </div>
  );
}
export default BrokerRegister;
