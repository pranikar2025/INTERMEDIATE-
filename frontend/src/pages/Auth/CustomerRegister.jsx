
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { customerRegisterSchema } from "../../components/formschema/registerSchema";
import { useNavigate, Link } from "react-router-dom";

function CustomerRegister() {
  const navigate = useNavigate();
  const {
    register,handleSubmit,formState: { errors } } = useForm({
    resolver: zodResolver(customerRegisterSchema)
  });
  const onSubmit = (data) => {
    console.log("Customer Registration Details:", data);
    navigate("/customer-login", {
      state: data
    });
  };
  return (
    <div>
      <h2>Customer Registration</h2>
      <p>Create your LaneLedger Customer Account.</p>
      <form onSubmit={handleSubmit(onSubmit)}>
      <div>
      <label>Customer Name</label>
      <input
            type="text"
            {...register("customerName")}
            placeholder="Enter customer name"/>
        <p>{errors.customerName?.message}</p></div>
        <div>
          <label>Email</label>
          <input
            type="email"
            {...register("email")}
            placeholder="Enter email"/>
          <p>{errors.email?.message}</p>
        </div>
        <div>
          <label>Phone Number</label>
          <input
            type="text"
            {...register("phone")}
            placeholder="Enter phone number"/>
          <p>{errors.phone?.message}</p>
        </div>
        <div>
          <label>Password</label>
          <input
            type="password"
            {...register("password")}
            placeholder="Create password" />
          <p>{errors.password?.message}</p>
        </div>
        <button type="submit">Register</button>
      </form>
      <p>
        Already have an account?{" "}
        <Link to="/customer-login">Login</Link>
      </p>
    </div>
  );
}

export default CustomerRegister;
