import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useForm } from "react-hook-form";
import { useHistory } from "react-router-dom";
import { toast } from "react-toastify";
import { Loader2 } from "lucide-react";
import api from "../api/axiosInstance";
import { fetchRolesIfNeeded } from "../store/actions/clientActions";

const inputClass = "w-full h-[50px] bg-[#F9F9F9] border border-[#DDDDDD] rounded-[5px] px-[18px] font-montserrat text-sm text-[#252B42]";
const labelClass = "font-montserrat font-bold text-sm leading-6 tracking-[0.2px] text-[#252B42]";
const errorClass = "font-montserrat text-xs leading-4 text-[#E74040]";

const isValidIban = (value) => {
  const iban = value.replace(/\s/g, "").toUpperCase();
  if (!/^TR\d{24}$/.test(iban)) return false;
  const rearranged = iban.slice(4) + iban.slice(0, 4);
  const numeric = rearranged.replace(/[A-Z]/g, (c) => String(c.charCodeAt(0) - 55));
  let remainder = 0;
  for (const digit of numeric) remainder = (remainder * 10 + Number(digit)) % 97;
  return remainder === 1;
};

export default function SignUpPage() {
  const history = useHistory();
  const dispatch = useDispatch();
  const roles = useSelector((state) => state.client.roles);
  const [loading, setLoading] = useState(false);
  const [serverError, setServerError] = useState("");

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    getValues,
    formState: { errors },
  } = useForm({
    shouldUnregister: true,
    defaultValues: { name: "", email: "", password: "", passwordConfirm: "", role_id: "" },
  });

  useEffect(() => {
    dispatch(fetchRolesIfNeeded()).catch(() =>
      setServerError("Roles could not be loaded. Please refresh the page.")
    );
  }, [dispatch]);

  useEffect(() => {
    if (roles.length === 0) return;
    const customer = roles.find((r) => (r.code || r.name || "").toLowerCase() === "customer") || roles[0];
    setValue("role_id", String(customer.id));
  }, [roles, setValue]);

  const roleId = watch("role_id");
  const selectedRole = roles.find((r) => String(r.id) === String(roleId));
  const isStore = (selectedRole?.code || selectedRole?.name || "").toLowerCase() === "store";

  const onSubmit = async (data) => {
    setLoading(true);
    setServerError("");

    const payload = {
      name: data.name,
      email: data.email,
      password: data.password,
      role_id: Number(data.role_id),
    };

    if (isStore) {
      payload.store = {
        name: data.storeName,
        phone: data.storePhone.replace(/\s/g, ""),
        tax_no: data.storeTaxNo,
        bank_account: data.storeBankAccount.replace(/\s/g, "").toUpperCase(),
      };
    }

    try {
      await api.post("/signup", payload);
      toast.warn("You need to click link in email to activate your account!");
      if (history.length > 1) history.goBack();
      else history.push("/");
    } catch (error) {
      setServerError(error.response?.data?.message || "Sign up failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="flex flex-col">
      <section className="w-full bg-[#FAFAFA] px-4 md:px-8 py-16">
        <div className="w-full max-w-[480px] mx-auto bg-white rounded-[5px] p-6 md:p-10 flex flex-col gap-8">
          <h2 className="font-montserrat font-bold text-[40px] leading-[50px] tracking-[0.2px] text-[#252B42] text-center">Sign Up</h2>

          <form noValidate onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5">
            <div className="flex flex-col gap-[6px]">
              <label className={labelClass} htmlFor="name">Name</label>
              <input
                id="name"
                type="text"
                className={inputClass}
                {...register("name", {
                  required: "Name is required",
                  minLength: { value: 3, message: "Name must be at least 3 characters" },
                })}
              />
              {errors.name && <p className={errorClass}>{errors.name.message}</p>}
            </div>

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
              <input
                id="password"
                type="password"
                className={inputClass}
                {...register("password", {
                  required: "Password is required",
                  minLength: { value: 8, message: "Password must be at least 8 characters" },
                  pattern: {
                    value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/,
                    message: "Use numbers, lower case, upper case and special characters",
                  },
                })}
              />
              {errors.password && <p className={errorClass}>{errors.password.message}</p>}
            </div>

            <div className="flex flex-col gap-[6px]">
              <label className={labelClass} htmlFor="passwordConfirm">Confirm Password</label>
              <input
                id="passwordConfirm"
                type="password"
                className={inputClass}
                {...register("passwordConfirm", {
                  required: "Please confirm your password",
                  validate: (value) => value === getValues("password") || "Passwords do not match",
                })}
              />
              {errors.passwordConfirm && <p className={errorClass}>{errors.passwordConfirm.message}</p>}
            </div>

            <div className="flex flex-col gap-[6px]">
              <label className={labelClass} htmlFor="role_id">Role</label>
              <select id="role_id" className={inputClass} {...register("role_id", { required: "Role is required" })}>
                {roles.length === 0 && <option value="">Loading roles...</option>}
                {roles.map((role) => (
                  <option key={role.id} value={role.id}>{role.name}</option>
                ))}
              </select>
              {errors.role_id && <p className={errorClass}>{errors.role_id.message}</p>}
            </div>

            {isStore && (
              <>
                <div className="flex flex-col gap-[6px]">
                  <label className={labelClass} htmlFor="storeName">Store Name</label>
                  <input
                    id="storeName"
                    type="text"
                    className={inputClass}
                    {...register("storeName", {
                      required: "Store name is required",
                      minLength: { value: 3, message: "Store name must be at least 3 characters" },
                    })}
                  />
                  {errors.storeName && <p className={errorClass}>{errors.storeName.message}</p>}
                </div>

                <div className="flex flex-col gap-[6px]">
                  <label className={labelClass} htmlFor="storePhone">Store Phone</label>
                  <input
                    id="storePhone"
                    type="tel"
                    placeholder="+90 5XX XXX XX XX"
                    className={inputClass}
                    {...register("storePhone", {
                      required: "Store phone is required",
                      pattern: {
                        value: /^(\+90|0)?\s?5\d{2}\s?\d{3}\s?\d{2}\s?\d{2}$/,
                        message: "Enter a valid Türkiye phone number",
                      },
                    })}
                  />
                  {errors.storePhone && <p className={errorClass}>{errors.storePhone.message}</p>}
                </div>

                <div className="flex flex-col gap-[6px]">
                  <label className={labelClass} htmlFor="storeTaxNo">Store Tax ID</label>
                  <input
                    id="storeTaxNo"
                    type="text"
                    placeholder="TXXXXVXXXXXX"
                    className={inputClass}
                    {...register("storeTaxNo", {
                      required: "Tax ID is required",
                      pattern: { value: /^T\d{4}V\d{6}$/, message: "Tax ID must match TXXXXVXXXXXX" },
                    })}
                  />
                  {errors.storeTaxNo && <p className={errorClass}>{errors.storeTaxNo.message}</p>}
                </div>

                <div className="flex flex-col gap-[6px]">
                  <label className={labelClass} htmlFor="storeBankAccount">Store Bank Account</label>
                  <input
                    id="storeBankAccount"
                    type="text"
                    placeholder="TR00 0000 0000 0000 0000 0000 00"
                    className={inputClass}
                    {...register("storeBankAccount", {
                      required: "Bank account is required",
                      validate: (value) => isValidIban(value) || "Enter a valid IBAN",
                    })}
                  />
                  {errors.storeBankAccount && <p className={errorClass}>{errors.storeBankAccount.message}</p>}
                </div>
              </>
            )}

            {serverError && (
              <p className="font-montserrat text-sm leading-5 text-[#E74040] bg-[#FDECEC] rounded-[5px] px-4 py-3">{serverError}</p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="flex items-center justify-center gap-2 h-[50px] bg-[#23A6F0] text-white rounded-[5px] font-montserrat font-bold text-sm tracking-[0.2px] disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading && <Loader2 size={18} className="animate-spin" />}
              {loading ? "Submitting" : "Submit"}
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}