import React, { useState, useEffect } from "react";
import { User, Mail, Phone, Loader2 } from "lucide-react";
import { BackHeader } from "../../components/BackHeader";
import { FieldInput } from "../../components/FieldInput";
import { useAppState } from "../../context/AppStateContext";
import { useAuth } from "../../context/AuthContext";
import { useToast } from "../../context/ToastContext";
import { NAVY } from "../../theme/tokens";

export const PersonalInformation: React.FC = () => {
  const { back } = useAppState();
  const {
    profileName,
    profileEmail,
    profilePhone,
    profileGender,
    updateProfile,
  } = useAuth();
  const { showToast } = useToast();

  const [name, setName] = useState(profileName);
  const [phone, setPhone] = useState(profilePhone);
  const [gender, setGender] = useState<"Male" | "Female">(profileGender);

  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setName(profileName);
    setPhone(profilePhone);
    setGender(profileGender);
  }, [profileName, profilePhone, profileGender]);

  const handleSave = async () => {
    setSaving(true);
    try {
      const ok = await updateProfile({
        full_name: name.trim(),
        phone: phone.trim(),
        gender,
      });

      if (ok) {
        setSaved(true);
        showToast("Informasi pribadi berhasil disimpan");
        setTimeout(() => setSaved(false), 2000);
      } else {
        showToast("Gagal menyimpan informasi pribadi");
      }
    } catch (err) {
      showToast("Terjadi kesalahan saat menyimpan");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="h-full w-full bg-white flex flex-col">
      <BackHeader title="Personal Information" onBack={back} />
      <div className="flex-1 overflow-y-auto px-5 pt-3 pb-8 space-y-4">
        <FieldInput
          icon={User}
          placeholder="Full Name"
          value={name}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => setName(e.target.value)}
        />
        <FieldInput
          icon={Mail}
          type="email"
          placeholder="Email Address"
          value={profileEmail}
          disabled
        />
        <FieldInput
          icon={Phone}
          placeholder="Phone Number"
          value={phone}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => setPhone(e.target.value)}
        />

        <div className="space-y-1.5 pt-1">
          <label className="text-[12px] font-semibold" style={{ color: NAVY }}>
            Gender
          </label>
          <div className="flex gap-3">
            {(["Male", "Female"] as const).map((g) => (
              <button
                key={g}
                type="button"
                onClick={() => setGender(g)}
                className={`flex-1 py-3 rounded-xl border text-[13px] font-semibold transition-all ${
                  gender === g ? "border-[#181F4B] bg-[#181F4B] text-white" : "border-[#EEEFF5] bg-[#F4F5F9]"
                }`}
                style={{ color: gender === g ? "#fff" : NAVY }}
              >
                {g}
              </button>
            ))}
          </div>
        </div>

        <button
          onClick={handleSave}
          disabled={saving}
          className="w-full py-4 rounded-2xl text-white font-semibold text-[14px] mt-6 shadow-md active:scale-[0.98] transition-all flex items-center justify-center gap-2 disabled:opacity-70"
          style={{ backgroundColor: saved ? "#3E8A5A" : NAVY }}
        >
          {saving ? <Loader2 className="w-5 h-5 animate-spin" /> : saved ? "Saved!" : "Save Changes"}
        </button>
      </div>
    </div>
  );
};

