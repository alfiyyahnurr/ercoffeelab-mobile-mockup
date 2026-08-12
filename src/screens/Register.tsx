import React, { useState } from "react";
import { User, Mail, Phone, Lock, ArrowLeft, Loader2 } from "lucide-react";
import { FieldInput } from "../components/FieldInput";
import { useAppState } from "../context/AppStateContext";
import { useAuth } from "../context/AuthContext";
import { supabase } from "../lib/supabaseClient";
import { NAVY } from "../theme/tokens";

export const Register: React.FC = () => {
  const { back } = useAppState();
  const { completeAuth } = useAuth();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [errors, setErrors] = useState<{
    fullName?: string;
    email?: string;
    phone?: string;
    password?: string;
    confirmPassword?: string;
  }>({});
  const [authError, setAuthError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const errs: typeof errors = {};

    if (!fullName.trim()) {
      errs.fullName = "Nama lengkap tidak boleh kosong";
    } else if (fullName.trim().length < 2) {
      errs.fullName = "Nama minimal 2 karakter";
    }

    if (!email.trim()) {
      errs.email = "Email tidak boleh kosong";
    } else if (!email.includes("@") || !/\S+@\S+\.\S+/.test(email.trim())) {
      errs.email = "Format email tidak valid (harus mengandung '@')";
    }

    if (!phone.trim()) {
      errs.phone = "Nomor HP tidak boleh kosong";
    } else if (phone.trim().length < 10) {
      errs.phone = "Nomor HP minimal 10 digit";
    }

    if (!password) {
      errs.password = "Password tidak boleh kosong";
    } else if (password.length < 6) {
      errs.password = "Password minimal 6 karakter";
    }

    if (!confirmPassword) {
      errs.confirmPassword = "Konfirmasi password tidak boleh kosong";
    } else if (confirmPassword !== password) {
      errs.confirmPassword = "Konfirmasi password tidak cocok dengan password";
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
      const { data, error } = await supabase.auth.signUp({
        email: email.trim(),
        password,
        options: {
          data: {
            full_name: fullName.trim(),
            phone: phone.trim(),
          },
        },
      });

      if (error) {
        let msg = error.message;
        const lowerMsg = msg.toLowerCase();
        if (lowerMsg.includes("user already registered")) {
          msg = "Email sudah terdaftar. Silakan login atau gunakan email lain.";
        } else if (lowerMsg.includes("rate limit") || lowerMsg.includes("over_email_send_rate_limit")) {
          msg = "Batas pengiriman email Supabase terlampaui. Matikan 'Confirm email' di Supabase Dashboard (Authentication > Providers > Email) untuk mode development.";
        }
        setAuthError(msg);
        return;
      }

      if (data.user) {
        // Explicitly upsert profile row with name, email, and phone
        await supabase.from("profiles").upsert({
          id: data.user.id,
          full_name: fullName.trim(),
          email: email.trim(),
          phone: phone.trim(),
        });

        completeAuth();
      }
    } catch (err: any) {
      setAuthError(err?.message || "Gagal mendaftar. Silakan coba lagi.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="h-full w-full bg-white flex flex-col px-7 pt-8 overflow-y-auto">
      <button
        onClick={back}
        className="w-9 h-9 rounded-full bg-[#F4F5F9] flex items-center justify-center mb-5 shrink-0"
      >
        <ArrowLeft size={18} color={NAVY} />
      </button>

      <h1 className="font-serif text-[25px] font-semibold" style={{ color: NAVY }}>
        Create account
      </h1>
      <p className="text-[13px] text-[#8B90A6] mt-1.5">
        Join ER Coffee Lab and start earning rewards.
      </p>

      {authError && (
        <div className="mt-4 p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-600 text-[13px]">
          {authError}
        </div>
      )}

      <form onSubmit={handleSubmit} className="mt-5 space-y-4 pb-8">
        <FieldInput
          icon={User}
          placeholder="Full Name"
          value={fullName}
          onChange={(e) => {
            setFullName(e.target.value);
            if (errors.fullName) setErrors((p) => ({ ...p, fullName: undefined }));
            if (authError) setAuthError(null);
          }}
          error={errors.fullName}
        />
        <FieldInput
          icon={Mail}
          placeholder="Email Address"
          type="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (errors.email) setErrors((p) => ({ ...p, email: undefined }));
            if (authError) setAuthError(null);
          }}
          error={errors.email}
        />
        <FieldInput
          icon={Phone}
          placeholder="Phone Number"
          type="tel"
          value={phone}
          onChange={(e) => {
            setPhone(e.target.value);
            if (errors.phone) setErrors((p) => ({ ...p, phone: undefined }));
            if (authError) setAuthError(null);
          }}
          error={errors.phone}
        />
        <FieldInput
          icon={Lock}
          placeholder="Password"
          type="password"
          value={password}
          onChange={(e) => {
            setPassword(e.target.value);
            if (errors.password) setErrors((p) => ({ ...p, password: undefined }));
            if (authError) setAuthError(null);
          }}
          error={errors.password}
        />
        <FieldInput
          icon={Lock}
          placeholder="Confirm Password"
          type="password"
          value={confirmPassword}
          onChange={(e) => {
            setConfirmPassword(e.target.value);
            if (errors.confirmPassword) setErrors((p) => ({ ...p, confirmPassword: undefined }));
            if (authError) setAuthError(null);
          }}
          error={errors.confirmPassword}
        />

        <button
          type="submit"
          disabled={loading}
          className="w-full py-4 rounded-2xl text-white font-semibold text-[14.5px] mt-3 active:scale-[0.98] transition-transform shadow-md flex items-center justify-center gap-2 disabled:opacity-70"
          style={{ backgroundColor: NAVY }}
        >
          {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : "Create Account"}
        </button>
      </form>
    </div>
  );
};

