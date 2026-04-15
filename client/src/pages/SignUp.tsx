import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Logo from "../assets/logo.svg";

type FormData = {
  username: string;
  email: string;
  password: string;
};

export default function SignUp() {
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();
  const API_URL = import.meta.env.VITE_BACKEND_URL;

  const [form, setForm] = useState<FormData>({
    username: "",
    email: "",
    password: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    if (name in form) {
      setForm((prev) => ({
        ...prev,
        [name]: value,
      }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const result = await fetch(`${API_URL}/api/auth/signup`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const text = await result.text();

      if (!result.ok) {
        throw new Error(text || "Signup failed");
      }

      const data = text ? JSON.parse(text) : null;

      if (data?.token) {
        localStorage.setItem("token", data.token);
      }

      if (data?.user) {
        localStorage.setItem("user", JSON.stringify(data.user));
      }

      navigate("/dashboard");
      console.log(data);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="min-h-screen bg-white flex">
      {/* Left panel */}
      <div className="hidden lg:flex flex-col justify-between flex-1 bg-[#6B3FA0] p-12 overflow-hidden relative">
        <div className="absolute w-72 h-72 rounded-full bg-[#7dee6d] opacity-60 -top-20 -right-10 blur-3xl" />
        <div className="absolute w-48 h-48 rounded-full bg-amber-200 opacity-50 -bottom-20 left-10 blur-2xl" />

        <img src={Logo} alt="text VYNE" className="w-20 h-20" />

        <div className="relative z-10">
          <h2 className="text-[60px] font-black font-geist text-white leading-tight mb-4">
            Your link.
            <br />
            <span className="text-[#C5F135]">Your world.</span>
          </h2>
          <div className="hero-sub mt-6 flex items-center gap-3 max-w-xl">
            <span className="text-white/60 text-6xl font-extralight font-geist leading-none mt-1">{`{`}</span>
            <p className="text-white/40 text-sm align-middle md:text-lg leading-relaxed font-geist">
              Create your Vyne page and share everything you are — in one simple
              link.
            </p>
            <span className="text-white/60 text-6xl font-extralight font-geist leading-none mt-1">{`}`}</span>
          </div>
        </div>

        <p className="text-white/20 text-xs relative z-10">© 2026 VYNE</p>
      </div>

      {/* Right panel */}
      <div className="flex-1 flex items-center justify-center px-6 py-12 lg:w-full">
        <div className="w-full max-w-sm">
          <Link
            to="/"
            className="block lg:hidden text-xl font-black text-[#6B3FA0] mb-8"
          >
            Vyne
          </Link>

          <h1 className="text-3xl font-black text-gray-900 mb-1">
            Create your page
          </h1>
          <p className="text-sm text-gray-400 mb-8 font-geist">
            Already have an account?{" "}
            <Link
              to="/login"
              className="text-[#6B3FA0] font-bold hover:underline"
            >
              Sign in →
            </Link>
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">
                Username
              </label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-sm text-gray-300 font-semibold">
                  vyne.com/
                </span>
                <input
                  type="text"
                  value={form.username}
                  name="username"
                  onChange={handleChange}
                  placeholder="yourname"
                  required
                  className="w-full pl-24 pr-4 py-3.5 border-2 border-gray-100 rounded-xl text-sm text-gray-900 outline-none focus:border-[#6B3FA0] transition bg-gray-50 placeholder:text-gray-300"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">
                Email address
              </label>
              <input
                type="email"
                value={form.email}
                name="email"
                onChange={handleChange}
                placeholder=""
                required
                className="w-full px-4 py-3.5 border-2 border-gray-100 rounded-xl text-sm text-gray-900 outline-none focus:border-[#6B3FA0] transition bg-gray-50 placeholder:text-gray-300"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  value={form.password}
                  name="password"
                  onChange={handleChange}
                  placeholder="Min. 8 characters"
                  required
                  minLength={8}
                  className="w-full px-4 py-3.5 border-2 border-gray-100 rounded-xl text-sm text-gray-900 outline-none focus:border-[#6B3FA0] transition bg-gray-50 placeholder:text-gray-300 pr-12"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-300 hover:text-gray-500 text-xs font-bold transition"
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-[#6B3FA0] text-white font-semibold tracking-wide font-geist py-3.5 rounded-xl text-sm hover:bg-[#522d80] transition"
            >
              Create my Vyne →
            </button>

            <button
              type="button"
              className="w-full bg-white text-gray-700 font-semibold tracking-wide font-geist py-3.5 rounded-xl text-sm border-2 border-gray-100 hover:bg-gray-50 transition"
            >
              Continue with Google
            </button>
          </form>

          <p className="text-center text-xs text-gray-300 mt-6">
            By signing up you agree to our{" "}
            <a href="#" className="text-[#6B3FA0] hover:underline">
              Terms
            </a>{" "}
            &{" "}
            <a href="#" className="text-[#6B3FA0] hover:underline">
              Privacy Policy
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
