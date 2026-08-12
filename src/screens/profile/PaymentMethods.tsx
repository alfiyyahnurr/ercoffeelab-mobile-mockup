import React, { useState } from "react";
import { CreditCard, Wallet, Plus, Trash2, User } from "lucide-react";
import { BackHeader } from "../../components/BackHeader";
import { FieldInput } from "../../components/FieldInput";
import { useAppState } from "../../context/AppStateContext";
import { useAuth } from "../../context/AuthContext";
import { NAVY, NAVY_SOFT, MIST, LINE } from "../../theme/tokens";

export const PaymentMethods: React.FC = () => {
  const { back } = useAppState();
  const { paymentMethodsList, addPaymentMethod, deletePaymentMethod, setDefaultPaymentMethod } = useAuth();

  const [newOpen, setNewOpen] = useState(false);
  const [cardNumber, setCardNumber] = useState("");
  const [cardName, setCardName] = useState("");
  const [errors, setErrors] = useState<{ cardNumber?: string; cardName?: string }>({});

  const validate = () => {
    const errs: typeof errors = {};
    const cleanNum = cardNumber.replace(/\D/g, "");
    if (!cleanNum) {
      errs.cardNumber = "Nomor kartu tidak boleh kosong";
    } else if (cleanNum.length < 16) {
      errs.cardNumber = "Nomor kartu minimal 16 digit";
    }

    if (!cardName.trim()) {
      errs.cardName = "Nama pemilik kartu tidak boleh kosong";
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSaveCard = () => {
    if (!validate()) return;
    const cleanNum = cardNumber.replace(/\D/g, "");
    const last4 = cleanNum.slice(-4).padStart(4, "•");
    addPaymentMethod({
      type: "Card",
      name: cardName.trim(),
      detail: `**** **** **** ${last4}`,
      isDefault: paymentMethodsList.length === 0,
    });
    setNewOpen(false);
    setCardNumber("");
    setCardName("");
    setErrors({});
  };

  return (
    <div className="h-full w-full bg-white flex flex-col">
      <BackHeader title="Payment Methods" onBack={back} />
      <div className="flex-1 overflow-y-auto px-5 pb-6">
        <div className="space-y-3">
          {paymentMethodsList.map((pm) => {
            const Icon = pm.type === "Card" ? CreditCard : Wallet;
            return (
              <div
                key={pm.id}
                className="border rounded-xl p-3.5 flex items-center gap-3"
                style={{
                  borderColor: pm.isDefault ? NAVY : LINE,
                  backgroundColor: pm.isDefault ? MIST : "#fff",
                }}
              >
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0"
                  style={{ backgroundColor: "#fff" }}
                >
                  <Icon size={18} color={NAVY} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="text-[13px] font-semibold" style={{ color: NAVY }}>
                      {pm.name}
                    </p>
                    {pm.isDefault && (
                      <span
                        className="text-[9.5px] font-bold px-2 py-[2px] rounded-full text-white"
                        style={{ backgroundColor: NAVY }}
                      >
                        DEFAULT
                      </span>
                    )}
                  </div>
                  <p className="text-[11.5px] text-[#8B90A6] mt-0.5">
                    {pm.type} · {pm.detail}
                  </p>
                </div>
                <div className="flex flex-col items-end gap-1.5">
                  {!pm.isDefault && (
                    <button
                      onClick={() => setDefaultPaymentMethod(pm.id)}
                      className="text-[10.5px] font-bold"
                      style={{ color: NAVY }}
                    >
                      Set Default
                    </button>
                  )}
                  <button onClick={() => deletePaymentMethod(pm.id)}>
                    <Trash2 size={13} color="#C9576B" />
                  </button>
                </div>
              </div>
            );
          })}
          {paymentMethodsList.length === 0 && (
            <p className="text-center text-[12.5px] text-[#8B90A6] mt-8">No payment methods saved.</p>
          )}
        </div>

        {newOpen ? (
          <div className="mt-4 border border-[#EEEFF5] rounded-xl p-4 space-y-3">
            <FieldInput
              icon={CreditCard}
              placeholder="Card Number (16 digits)"
              value={cardNumber}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                setCardNumber(e.target.value);
                if (errors.cardNumber) setErrors((p) => ({ ...p, cardNumber: undefined }));
              }}
              error={errors.cardNumber}
            />
            <FieldInput
              icon={User}
              placeholder="Cardholder Name"
              value={cardName}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                setCardName(e.target.value);
                if (errors.cardName) setErrors((p) => ({ ...p, cardName: undefined }));
              }}
              error={errors.cardName}
            />
            <div className="flex gap-2.5">
              <button
                onClick={() => {
                  setNewOpen(false);
                  setCardNumber("");
                  setCardName("");
                  setErrors({});
                }}
                className="flex-1 py-3 rounded-xl text-[12.5px] font-semibold"
                style={{ backgroundColor: MIST, color: NAVY }}
              >
                Cancel
              </button>
              <button
                onClick={handleSaveCard}
                className="flex-1 py-3 rounded-xl text-[12.5px] font-semibold text-white active:scale-[0.98] transition-transform"
                style={{ backgroundColor: NAVY }}
              >
                Save Card
              </button>
            </div>
          </div>
        ) : (
          <button
            onClick={() => setNewOpen(true)}
            className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl border border-dashed mt-4 text-[12.5px] font-semibold active:scale-[0.99] transition-transform"
            style={{ borderColor: NAVY_SOFT, color: NAVY }}
          >
            <Plus size={15} /> Add Payment Method
          </button>
        )}
      </div>
    </div>
  );
};
