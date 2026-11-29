
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { truckOwnerRegisterSchema } from "../../components/formschema/registerSchema";
import { useNavigate, Link } from "react-router-dom";

function TruckOwnerRegister() {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm({
    resolver: zodResolver(truckOwnerRegisterSchema)
  });
  const onSubmit = (data) => {
    console.log("Truck Owner Registration Details:", data);

    navigate("/truckowner-login", {
      state: data
    });
  };
  return (
    <div>
      <h2>Truck Owner Registration</h2>
      <p>Create your LaneLedger Truck Owner Account.</p>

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
          <label>Email</label>
          <input
            type="email"
            {...register("email")}
            placeholder="Enter email"
          />
          <p>{errors.email?.message}</p>
        </div>
        <div>
          <label>Phone Number</label>
          <input
            type="text"
            {...register("phone")}
            placeholder="Enter phone number"
          />
          <p>{errors.phone?.message}</p>
        </div>
        <div>
          <label>Password</label>
          <input
            type="password"
            {...register("password")}
            placeholder="Create password"
          />
          <p>{errors.password?.message}</p>
        </div>
        <button type="submit">Register</button>
      </form>
      <p>
        Already have an account?{" "}
        <Link to="/truckowner-login">Login</Link>
      </p>
    </div>
  );
}
export default TruckOwnerRegister;
