
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { truckOwnerLoginSchema } from "../../components/formschema/registerSchema";
import { useNavigate, Link } from "react-router-dom";

function TruckOwnerLogin() {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm({
    resolver: zodResolver(truckOwnerLoginSchema)
  });
  const onSubmit = (data) => {
    console.log("Truck Owner Login Details:", data);
    navigate("/truckowner-dashboard");
  };
  return (
    <div>
      <h2>Truck Owner Login</h2>
      <p>Welcome to LaneLedger Truck Owner Panel.</p>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div>
          <label>Owner Name</label>
          <input
            type="text"
            {...register("ownerName")}
            placeholder="Enter owner name"
          />
          <p>{errors.ownerName?.message}</p>
        </div>
        <div>
          <label>Password</label>
          <input
            type="password"
            {...register("password")}
            placeholder="Enter password"
          />
          <p>{errors.password?.message}</p>
        </div>
        <button type="submit">Login</button>
      </form>
      <p>
        Don't have an account?{" "}
        <Link to="/truckowner-register">Register</Link>
      </p>
    </div>
  );
}
export default TruckOwnerLogin;
