"use client";

import { useState } from "react";
import { supabase } from "../../lib/supabaseClient";
import { useRouter } from "next/navigation";

export default function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const router = useRouter();

  const handleLogin = async (e) => {
    e.preventDefault();
    setErrorMsg("");

    const { data: user } = await supabase
      .from("members")
      .select("id, password")
      .eq("email", email)
      .single();

    if (!user) {
      setErrorMsg("Email not registered. Please sign up.");
      return;
    }

    if (user.password !== password) {
      setErrorMsg("Incorrect password.");
      return;
    }

    alert("Login successful!");
    router.push("/dashboard");
  };

  const handleResetPassword = async () => {
    if (!email) {
      setErrorMsg("Enter your email to reset password.");
      return;
    }

    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/login`,
    });

    if (error) {
      setErrorMsg("Error sending reset link: " + error.message);
    } else {
      alert("Password reset link sent to your email!");
    }
  };

  return (
    <div className="max-w-md mx-auto p-6 bg-white rounded-lg shadow-md">
      <h1 className="text-2xl font-bold text-center mb-4">Member Login</h1>

      {errorMsg && <div className="bg-red-100 text-red-700 p-2 mb-4 rounded">{errorMsg}</div>}

      <form onSubmit={handleLogin}>
        <label>Email</label>
        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="input mb-3" required />

        <label>Password</label>
        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="input mb-3" required />

        <button type="submit" className="w-full py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">
          Login
        </button>
      </form>

      <p className="mt-4 text-center">
        Not registered?{" "}
        <span className="text-blue-600 hover:underline cursor-pointer" onClick={() => router.push("/register")}>
          Sign up
        </span>
      </p>

      <p className="mt-2 text-center">
        <span className="text-blue-600 hover:underline cursor-pointer" onClick={handleResetPassword}>
          Forgot password?
        </span>
      </p>
    </div>
  );
}
