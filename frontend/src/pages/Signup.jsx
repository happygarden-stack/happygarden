import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { apiClient } from "../utils/api";
import logo from "../assets/image_a9e5cd.jpg";


export default function Signup() {

  const navigate = useNavigate();

  const [form, setForm] = useState({
    full_name: "",
    email: "",
    password: "",
    confirmPassword: ""
  });


  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);


  const register = async (e) => {
    e.preventDefault();

    setError("");

    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match");
      return;
    }


    try {

      setLoading(true);

      const data = await apiClient.enroll(form.email, form.password, form.full_name);
      if (!data || !data.message) {
        throw new Error('Registration failed');
      }

      navigate('/login');


    } catch (err) {

      setError(err.message);

    } finally {

      setLoading(false);

    }

  };


  return (

    <div
      className="
      min-h-screen
      bg-[#050505]
      flex
      items-center
      justify-center
      px-6
      py-24
      "
    >


      <div
        className="
        w-full
        max-w-md
        bg-black/60
        backdrop-blur-xl
        border
        border-[#D4AF37]/20
        rounded-3xl
        p-10
        shadow-[0_0_40px_rgba(212,175,55,0.15)]
        "
      >


        {/* Logo */}

        <img
          src={logo}
          alt="Happy Garden"
          className="
          w-24
          h-24
          rounded-full
          mx-auto
          object-cover
          border
          border-[#D4AF37]/40
          shadow-[0_0_25px_rgba(212,175,55,0.4)]
          "
        />



        <h1
          className="
          text-center
          text-3xl
          text-[#D4AF37]
          font-serif
          mt-6
          tracking-widest
          "
        >
          Create Account
        </h1>


        <p
          className="
          text-center
          text-gray-400
          mt-2
          mb-8
          "
        >
          Join Happy Garden
        </p>



        {error && (

          <div
            className="
            mb-5
            text-red-400
            text-sm
            text-center
            "
          >
            {error}
          </div>

        )}



        <form
          onSubmit={register}
          className="space-y-5"
        >


          {/* Name */}

          <input
            type="text"
            placeholder="Full Name"
            required
            className="
            w-full
            bg-black/40
            border
            border-gray-700
            rounded-full
            px-6
            py-3
            text-white
            outline-none
            focus:border-[#D4AF37]
            transition
            "
            onChange={(e) =>
              setForm({
                ...form,
                full_name: e.target.value
              })
            }
          />



          {/* Email */}

          <input
            type="email"
            placeholder="Email Address"
            required
            className="
            w-full
            bg-black/40
            border
            border-gray-700
            rounded-full
            px-6
            py-3
            text-white
            outline-none
            focus:border-[#D4AF37]
            transition
            "
            onChange={(e) =>
              setForm({
                ...form,
                email: e.target.value
              })
            }
          />



          {/* Password */}

          <input
            type="password"
            placeholder="Password"
            required
            className="
            w-full
            bg-black/40
            border
            border-gray-700
            rounded-full
            px-6
            py-3
            text-white
            outline-none
            focus:border-[#D4AF37]
            transition
            "
            onChange={(e) =>
              setForm({
                ...form,
                password: e.target.value
              })
            }
          />



          {/* Confirm Password */}

          <input
            type="password"
            placeholder="Confirm Password"
            required
            className="
            w-full
            bg-black/40
            border
            border-gray-700
            rounded-full
            px-6
            py-3
            text-white
            outline-none
            focus:border-[#D4AF37]
            transition
            "
            onChange={(e) =>
              setForm({
                ...form,
                confirmPassword: e.target.value
              })
            }
          />



          <button
            disabled={loading}
            className="
            w-full
            bg-[#D4AF37]
            text-black
            rounded-full
            py-3
            uppercase
            tracking-widest
            font-semibold
            hover:bg-yellow-400
            transition-all
            duration-300
            shadow-[0_0_20px_rgba(212,175,55,0.4)]
            disabled:opacity-50
            "
          >

            {loading ? "Creating..." : "Sign Up"}

          </button>


        </form>



        <p
          className="
          text-center
          text-gray-400
          mt-6
          "
        >

          Already have an account?

          <Link
            to="/login"
            className="
            text-[#D4AF37]
            ml-2
            hover:underline
            "
          >
            Login
          </Link>

        </p>


      </div>


    </div>

  );

}