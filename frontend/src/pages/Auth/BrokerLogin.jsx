
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { brokerLoginSchema } from "../../components/formschema/registerSchema";
import { useNavigate, useLocation, Link } from "react-router-dom";

function BrokerLogin() {
  const navigate = useNavigate();
  const location = useLocation();
  const registerdata = location.state;
  const {
    register,handleSubmit,formState: { errors }} = useForm({
    resolver: zodResolver(brokerLoginSchema)
  });
const onSubmit = (data) => {
  if (
    registerdata &&
    data.brokerName === registerdata.brokerName &&
    data.password === registerdata.password
  ) {
    alert("Successful Login");
    navigate("/broker-dashboard");
  } else {
    alert("Invalid Credentials");
  }
};
return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center">
    <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-md">
    <h2 className="text-2xl font-bold text-blue-700 text-center mb-2">
          Broker Login
     </h2>
    <p className="text-gray-600 text-center mb-6">
         Login to your LaneLedger account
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
              Password
    </label>
    <input
    type="password"
    {...register("password")}
    placeholder="Enter password"
   className="w-full border border-gray-300 p-2 rounded" />
    <p className="text-red-500 text-sm mt-1">
     {errors.password?.message} </p>
    </div>
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700" >
            Login
          </button>
        </form>
        <p className="text-center mt-5 text-gray-600">
          Don't have an account?{" "}
        <Link to="/broker-register" className="text-blue-600">
        Register </Link> </p>
        <div className="text-center mt-4">
        <Link to="/" className="text-gray-500 hover:text-blue-600">
            Back to Home
         </Link></div>
        </div></div>
  );
}
export default BrokerLogin;
