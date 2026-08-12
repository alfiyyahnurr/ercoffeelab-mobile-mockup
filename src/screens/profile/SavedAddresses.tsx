import React, { useState } from "react";
import { MapPin, Plus, Trash2, Tag } from "lucide-react";
import { BackHeader } from "../../components/BackHeader";
import { FieldInput } from "../../components/FieldInput";
import { useAppState } from "../../context/AppStateContext";
import { useAuth } from "../../context/AuthContext";
import { NAVY, NAVY_SOFT, MIST, LINE } from "../../theme/tokens";

export const SavedAddresses: React.FC = () => {
  const { back } = useAppState();
  const { savedAddresses, addAddress, deleteAddress, setDefaultAddress, profileName } = useAuth();

  const [newOpen, setNewOpen] = useState(false);
  const [label, setLabel] = useState("");
  const [addressText, setAddressText] = useState("");
  const [errors, setErrors] = useState<{ label?: string; addressText?: string }>({});

  const validate = () => {
    const errs: typeof errors = {};
    if (!label.trim()) errs.label = "Label alamat tidak boleh kosong";
    if (!addressText.trim()) errs.addressText = "Alamat lengkap tidak boleh kosong";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSaveNew = () => {
    if (!validate()) return;
    addAddress({
      label: label.trim(),
      recipient: profileName,
      address: addressText.trim(),
      isDefault: savedAddresses.length === 0,
    });
    setNewOpen(false);
    setLabel("");
    setAddressText("");
    setErrors({});
  };

  return (
    <div className="h-full w-full bg-white flex flex-col">
      <BackHeader title="Saved Addresses" onBack={back} />
      <div className="flex-1 overflow-y-auto px-5 pb-6">
        <div className="space-y-3">
          {savedAddresses.map((a) => (
            <div
              key={a.id}
              className="border rounded-xl p-3.5"
              style={{
                borderColor: a.isDefault ? NAVY : LINE,
                backgroundColor: a.isDefault ? MIST : "#fff",
              }}
            >
              <div className="flex items-start gap-3">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center shrink-0"
                  style={{ backgroundColor: "#fff" }}
                >
                  <MapPin size={17} color={NAVY} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="text-[13px] font-semibold" style={{ color: NAVY }}>
                      {a.label}
                    </p>
                    {a.isDefault && (
                      <span
                        className="text-[9.5px] font-bold px-2 py-[2px] rounded-full text-white"
                        style={{ backgroundColor: NAVY }}
                      >
                        DEFAULT
                      </span>
                    )}
                  </div>
                  <p className="text-[11.5px] text-[#8B90A6] mt-0.5">{a.recipient}</p>
                  <p className="text-[11.5px] text-[#8B90A6]">{a.address}</p>
                  <div className="flex items-center gap-4 mt-2.5">
                    {!a.isDefault && (
                      <button
                        onClick={() => setDefaultAddress(a.id)}
                        className="text-[11.5px] font-bold"
                        style={{ color: NAVY }}
                      >
                        Set as Default
                      </button>
                    )}
                    <button
                      onClick={() => deleteAddress(a.id)}
                      className="text-[11.5px] font-bold flex items-center gap-1"
                      style={{ color: "#C9576B" }}
                    >
                      <Trash2 size={12} /> Delete
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
          {savedAddresses.length === 0 && (
            <p className="text-center text-[12.5px] text-[#8B90A6] mt-8">No saved addresses yet.</p>
          )}
        </div>

        {newOpen ? (
          <div className="mt-4 border border-[#EEEFF5] rounded-xl p-4 space-y-3">
            <FieldInput
              icon={Tag}
              placeholder="Label (e.g. Home, Office)"
              value={label}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                setLabel(e.target.value);
                if (errors.label) setErrors((p) => ({ ...p, label: undefined }));
              }}
              error={errors.label}
            />
            <FieldInput
              icon={MapPin}
              placeholder="Full Address"
              value={addressText}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                setAddressText(e.target.value);
                if (errors.addressText) setErrors((p) => ({ ...p, addressText: undefined }));
              }}
              error={errors.addressText}
            />
            <div className="flex gap-2.5">
              <button
                onClick={() => {
                  setNewOpen(false);
                  setLabel("");
                  setAddressText("");
                  setErrors({});
                }}
                className="flex-1 py-3 rounded-xl text-[12.5px] font-semibold"
                style={{ backgroundColor: MIST, color: NAVY }}
              >
                Cancel
              </button>
              <button
                onClick={handleSaveNew}
                className="flex-1 py-3 rounded-xl text-[12.5px] font-semibold text-white active:scale-[0.98] transition-transform"
                style={{ backgroundColor: NAVY }}
              >
                Save Address
              </button>
            </div>
          </div>
        ) : (
          <button
            onClick={() => setNewOpen(true)}
            className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl border border-dashed mt-4 text-[12.5px] font-semibold active:scale-[0.99] transition-transform"
            style={{ borderColor: NAVY_SOFT, color: NAVY }}
          >
            <Plus size={15} /> Add New Address
          </button>
        )}
      </div>
    </div>
  );
};
