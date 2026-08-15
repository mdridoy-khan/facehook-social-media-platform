import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";
import Field from "../common/Field";

const LoginForm = () => {
  const navigate = useNavigate();
  const { setAuth } = useAuth();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();
  const formSubmit = (formData) => {
    console.log(formData);
    const user = { ...formData };
    setAuth({ user });
    navigate("/");
  };
  return (
    <form
      onSubmit={handleSubmit(formSubmit)}
      className="border-b border-[#3F3F3F] pb-10 lg:pb-[60px]"
    >
      <Field label="Email" error={errors.email}>
        <input
          {...register("email", { required: "Email id is required" })}
          className={`auth-input ${errors.email ? "border-red-500" : "border-gray-200"}`}
          type="email"
          name="email"
          id="email"
          placeholder="Enter your email"
        />
      </Field>
      <Field label="Password" error={errors.password}>
        <input
          {...register("password", {
            required: "password is required",
            minLength: {
              value: 8,
              message: "Your password must be at least 8 characters",
            },
          })}
          className={`auth-input ${errors.password ? "border-red-500" : "border-gray-200"}`}
          type="password"
          name="password"
          id="password"
          placeholder="Enter your password"
        />
      </Field>
      <Field>
        <button className="auth-input bg-lwsGreen font-bold text-deepDark transition-all hover:opacity-90 cursor-pointer">
          Login
        </button>
      </Field>
    </form>
  );
};

export default LoginForm;
