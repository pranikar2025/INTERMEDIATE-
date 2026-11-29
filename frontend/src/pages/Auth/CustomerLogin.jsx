
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { customerLoginSchema } from "../../components/formschema/registerSchema";
import { useNavigate, Link } from "react-router-dom";

function CustomerLogin() {
  const navigate = useNavigate();
  const {
    register,handleSubmit,formState: { errors }} = useForm({
    resolver: zodResolver(customerLoginSchema)
  });
  const onSubmit = (data) => {
    console.log("Customer Login Details:", data);
    navigate("/customer-dashboard");
  };
  return (
    <div>
    <h2>Customer Login</h2>
    <p>Welcome to LaneLedger Customer Panel.</p>
    <form onSubmit={handleSubmit(onSubmit)}>
    <div>
    <label>Customer Name</label>
    <input type="text"
            {...register("customerName")}
            placeholder="Enter customer name"/>
          <p>{errors.customerName?.message}</p>
        </div>
        <div>
          <label>Password</label>
          <input
            type="password"
            {...register("password")}
            placeholder="Enter password"/>
          <p>{errors.password?.message}</p>
        </div>
        <button type="submit">Login</button>
        </form>
      <p>
        Don't have an account?{" "}
        <Link to="/customer-register">Register</Link>
      </p>
    </div>
  );
}
export default CustomerLogin;
