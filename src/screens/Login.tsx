import React, { useState } from "react";
import { Mail, Lock, Eye, EyeOff, Loader2 } from "lucide-react";
import { LogoMark } from "../components/LogoMark";
import { FieldInput } from "../components/FieldInput";
import { useAppState } from "../context/AppStateContext";
import { useAuth } from "../context/AuthContext";
import { supabase } from "../lib/supabaseClient";
import { NAVY } from "../theme/tokens";

export const Login: React.FC = () => {
  const { nav } = useAppState();
  const { completeAuth } = useAuth();

  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const [errors, setErrors] = useState<{ identifier?: string; password?: string }>();
  const [authError, setAuthError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const errs: { identifier?: string; password?: string } = {};

    if (!identifier.trim()) {
      errs.identifier = "Email atau Nomor HP tidak boleh kosong";
    }

    if (!password) {
      errs.password = "Password tidak boleh kosong";
    } else if (password.length < 6) {
      errs.password = "Password minimal 6 karakter";
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);

    if (!validate()) return;

    setLoading(true);
    try {
      let loginEmail = identifier.trim();

      // If user provided phone number instead of email
      if (!loginEmail.includes("@")) {
        const { data: profile } = await supabase
          .from("profiles")
          .select("email")
          .eq("phone", loginEmail)
          .maybeSingle();

        if (profile?.email) {
          loginEmail = profile.email;
        } else {
          // Attempt phone sign in or set error
          const { data, error } = await supabase.auth.signInWithPassword({
            phone: loginEmail,
            password,
          });

          if (error) {
            setAuthError("Nomor HP atau password tidak terdaftar.");
            return;
          }
          if (data.session) {
            completeAuth();
          }
          return;
        }
      }

      const { data, error } = await supabase.auth.signInWithPassword({
        email: loginEmail,
        password,
      });

      if (error) {
        let msg = error.message;
        if (msg.toLowerCase().includes("invalid login credentials")) {
          msg = "Email/Nomor HP atau password salah. Silakan periksa kembali.";
        }
        setAuthError(msg);
        return;
      }

      if (data.session) {
        completeAuth();
      }
    } catch (err: any) {
      setAuthError(err?.message || "Gagal melakukan login. Silakan coba lagi.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="h-full w-full bg-white flex flex-col px-7 pt-14 overflow-y-auto">
      <LogoMark size={48} />
      <h1 className="font-serif text-[25px] font-semibold mt-6" style={{ color: NAVY }}>
        Welcome back
      </h1>
      <p className="text-[13px] text-[#8B90A6] mt-1.5">Sign in to continue to ER Coffee Lab.</p>

      {authError && (
        <div className="mt-4 p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-600 text-[13px]">
          {authError}
        </div>
      )}

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <FieldInput
          icon={Mail}
          placeholder="Email Address / Phone Number"
          type="text"
          value={identifier}
          onChange={(e) => {
            setIdentifier(e.target.value);
            if (errors?.identifier) setErrors((prev) => ({ ...prev, identifier: undefined }));
            if (authError) setAuthError(null);
          }}
          error={errors?.identifier}
        />
        <FieldInput
          icon={Lock}
          placeholder="Password"
          type={showPassword ? "text" : "password"}
          rightIcon={showPassword ? EyeOff : Eye}
          onRightIconClick={() => setShowPassword((s) => !s)}
          value={password}
          onChange={(e) => {
            setPassword(e.target.value);
            if (errors?.password) setErrors((prev) => ({ ...prev, password: undefined }));
            if (authError) setAuthError(null);
          }}
          error={errors?.password}
        />

        <div className="flex justify-end">
          <button type="button" className="text-[12.5px] font-semibold" style={{ color: NAVY }}>
            Forgot Password?
          </button>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full py-4 rounded-2xl text-white font-semibold text-[14.5px] mt-4 active:scale-[0.98] transition-transform shadow-md flex items-center justify-center gap-2 disabled:opacity-70"
          style={{ backgroundColor: NAVY }}
        >
          {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : "Login"}
        </button>
      </form>

      <div className="flex items-center gap-3 my-6">
        <div className="h-px flex-1 bg-[#EEEFF5]" />
        <span className="text-[11px] text-[#B4B8C9]">OR</span>
        <div className="h-px flex-1 bg-[#EEEFF5]" />
      </div>

      <p className="text-center text-[13px] text-[#8B90A6]">
        Don't have an account?{" "}
        <button onClick={() => nav("register")} className="font-bold" style={{ color: NAVY }}>
          Register
        </button>
      </p>
    </div>
  );
};

