import { useState } from "react";
import { useDispatch } from "react-redux";
import { useForm } from "react-hook-form";
import { Link, useHistory, useLocation } from "react-router-dom";
import { toast } from "react-toastify";
import { Loader2 } from "lucide-react";
import { loginUser } from "../store/actions/clientActions";

const inputClass = "w-full h-[50px] bg-[#F9F9F9] border border-[#DDDDDD] rounded-[5px] px-[18px] font-montserrat text-sm text-[#252B42]";
const labelClass = "font-montserrat font-bold text-sm leading-6 tracking-[0.2px] text-[#252B42]";
const errorClass = "font-montserrat text-xs leading-4 text-[#E74040]";

export default function LoginPage() {
  const history = useHistory();
  const location = useLocation();
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);
  const from = location.state && location.state.from;

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: { email: "", password: "", remember: false },
  });

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      await dispatch(loginUser(data));
      if (from) history.replace(from);
      else if (history.length > 1) history.goBack();
      else history.push("/");
    } catch (error) {
      toast.error(error.response?.data?.message || "Login failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="flex flex-col">
      <section className="w-full bg-[#FAFAFA] px-4 md:px-8 py-16">
        <div className="w-full max-w-[480px] mx-auto bg-white rounded-[5px] p-6 md:p-10 flex flex-col gap-8">
          <h2 className="font-montserrat font-bold text-[40px] leading-[50px] tracking-[0.2px] text-[#252B42] text-center">Login</h2>

          {from && (
            <p className="font-montserrat text-sm leading-5 text-[#252B42] bg-[#F0F9FF] border border-[#23A6F0] rounded-[5px] px-4 py-3">
              Please log in to continue.
            </p>
          )}

          <form noValidate onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5">
            <div className="flex flex-col gap-[6px]">
              <label className={labelClass} htmlFor="email">Email</label>
              <input
                id="email"
                type="email"
                className={inputClass}
                {...register("email", {
                  required: "Email is required",
                  pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: "Enter a valid email address" },
                })}
              />
              {errors.email && <p className={errorClass}>{errors.email.message}</p>}
            </div>

            <div className="flex flex-col gap-[6px]">
              <label className={labelClass} htmlFor="password">Password</label>
              <input id="password" type="password" className={inputClass} {...register("password")} />
            </div>

            <label className="flex items-center gap-2 font-montserrat text-sm text-[#737373] cursor-pointer">
              <input type="checkbox" className="w-4 h-4" {...register("remember")} />
              Remember me
            </label>

            <button
              type="submit"
              disabled={loading}
              className="flex items-center justify-center gap-2 h-[50px] bg-[#23A6F0] text-white rounded-[5px] font-montserrat font-bold text-sm tracking-[0.2px] disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading && <Loader2 size={18} className="animate-spin" />}
              {loading ? "Logging in" : "Login"}
            </button>

            <p className="font-montserrat text-sm text-[#737373] text-center">
              Don't have an account?{" "}
              <Link to="/signup" className="font-bold text-[#23A6F0]">Sign Up</Link>
            </p>
          </form>
        </div>
      </section>
    </main>
  );
}