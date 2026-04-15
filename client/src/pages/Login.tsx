import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Logo from "../assets/logo.svg";

type FormData = {
  email: string;
  password: string;
};

export default function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();
  const API_URL = import.meta.env.VITE_BACKEND_URL;
  const [form, setForm] = useState<FormData>({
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
      const result = await fetch(`${API_URL}/api/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const text = await result.text();

      if (!result.ok) {
        throw new Error(text || "Login failed");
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
        <div className="absolute w-72 h-72 rounded-full bg-[#afff3f] opacity-60 -top-20 -right-10 blur-3xl" />
        <div className="absolute w-48 h-48 rounded-full bg-[#ffd1d2] opacity-50 -bottom-20 left-10 blur-2xl" />
        <img src={Logo} alt="text VYNE" className="w-20 h-20" />

        <div className="relative z-10">
          <h2 className="text-6xl font-black font-geist text-white leading-tight tracking-wide mb-4">
            Welcome
            <br />
            back. <span className="text-[#C5F135]">✦</span>
          </h2>

          <div className="hero-sub mt-6 flex items-center gap-3 max-w-lg">
            <span className="text-white/60 text-6xl font-extralight font-geist leading-none mt-1">{`{`}</span>
            <p className="text-white/40 text-sm md:text-lg font-geist">
              Sign in to manage your Vyne page and keep your links up to date.
            </p>
            <span className="text-white/60 text-6xl font-extralight font-geist leading-none mt-1">{`}`}</span>
          </div>
        </div>

        <p className="text-white/20 text-xs relative z-10">© 2025 VYNE</p>
      </div>

      {/* Right panel - form */}
      <div className="flex-1 flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-sm">

          <h1 className="text-3xl font-black text-gray-900 tracking-tight mb-1">
            Sign in
          </h1>
          <p className="text-sm text-gray-400 mb-8">
            No account?{" "}
            <Link
              to="/signup"
              className="text-[#6B3FA0] font-bold hover:underline"
            >
              Create your page →
            </Link>
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">
                Email address
              </label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder=""
                required
                className="w-full px-4 py-3.5 border-2 border-gray-100 rounded-xl text-sm text-gray-900 outline-none focus:border-[#6B3FA0] transition bg-gray-50 placeholder:text-gray-300"
              />
            </div>

            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider">
                  Password
                </label>
                <a
                  href="#"
                  className="text-xs text-gray-400 hover:text-[#6B3FA0] transition"
                >
                  Forgot password?
                </a>
              </div>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={form.password}
                  onChange={handleChange}
                  placeholder="••••••••"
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
              className="w-full bg-[#6B3FA0] text-white font-black py-3.5 rounded-xl text-sm hover:bg-[#522d80] transition mt-2"
            >
              Sign in →
            </button>

            <button
              type="button"
              className="w-full bg-white text-gray-700 font-bold py-3.5 rounded-xl text-sm border-2 border-gray-100 hover:bg-gray-50 transition"
            >
              Continue with Google
            </button>
          </form>

          <p className="text-center text-xs text-gray-300 mt-6">
            By continuing you agree to our{" "}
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
