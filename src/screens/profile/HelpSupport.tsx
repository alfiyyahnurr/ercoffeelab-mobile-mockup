import React, { useState } from "react";
import { MessageCircle, Mail, Globe, ChevronDown } from "lucide-react";
import { BackHeader } from "../../components/BackHeader";
import { useAppState } from "../../context/AppStateContext";
import { useToast } from "../../context/ToastContext";
import { NAVY, INK_2 } from "../../theme/tokens";

export const HelpSupport: React.FC = () => {
  const { back } = useAppState();
  const { showToast } = useToast();
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [feedback, setFeedback] = useState("");

  const HELP_FAQ = [
    {
      q: "How do I track my order?",
      a: "Go to Orders from the bottom navigation, tap an active order, and you'll see live status updates from preparation to pickup or delivery.",
    },
    {
      q: "Can I change my order after placing it?",
      a: "Orders can't be edited once placed. Please contact the outlet directly via WhatsApp as soon as possible for urgent changes.",
    },
    {
      q: "How do reward points work?",
      a: "You earn 1 point for every Rp5.000 spent. Points can be redeemed for free drinks, discounts, and other perks on the Rewards page.",
    },
    {
      q: "What payment methods are accepted?",
      a: "We accept Cash, QRIS, E-Wallets (GoPay, OVO, DANA), and debit/credit cards at checkout.",
    },
  ];

  const handleSubmitFeedback = () => {
    if (!feedback.trim()) {
      showToast("Tulis masukan kamu terlebih dahulu");
      return;
    }
    showToast("Terima kasih atas masukan kamu!");
    setFeedback("");
  };

  return (
    <div className="h-full w-full bg-white flex flex-col">
      <BackHeader title="Help & Support" onBack={back} />
      <div className="flex-1 overflow-y-auto px-5 pb-6">
        <p className="text-[12.5px] font-semibold mb-2.5" style={{ color: INK_2 }}>
          Contact Us
        </p>
        <div className="grid grid-cols-3 gap-2.5 mb-6">
          <a
            href="https://api.whatsapp.com/send?phone=6281318553810"
            target="_blank"
            rel="noreferrer"
            className="flex flex-col items-center gap-2 border border-[#EEEFF5] rounded-xl py-4"
          >
            <MessageCircle size={19} color="#3E8A5A" />
            <span className="text-[10.5px] font-semibold" style={{ color: NAVY }}>
              WhatsApp
            </span>
          </a>
          <a
            href="mailto:hello@ercoffeelab.com"
            className="flex flex-col items-center gap-2 border border-[#EEEFF5] rounded-xl py-4"
          >
            <Mail size={19} color={NAVY} />
            <span className="text-[10.5px] font-semibold" style={{ color: NAVY }}>
              Email
            </span>
          </a>
          <a
            href="https://www.instagram.com/ercoffeelabs/"
            target="_blank"
            rel="noreferrer"
            className="flex flex-col items-center gap-2 border border-[#EEEFF5] rounded-xl py-4"
          >
            <Globe size={19} color="#C9576B" />
            <span className="text-[10.5px] font-semibold" style={{ color: NAVY }}>
              Instagram
            </span>
          </a>
        </div>

        <p className="text-[12.5px] font-semibold mb-2.5" style={{ color: INK_2 }}>
          Frequently Asked Questions
        </p>
        <div className="space-y-2 mb-6">
          {HELP_FAQ.map((f, i) => {
            const open = openFaq === i;
            return (
              <div key={i} className="border border-[#EEEFF5] rounded-xl overflow-hidden">
                <button
                  onClick={() => setOpenFaq(open ? null : i)}
                  className="w-full flex items-center justify-between px-4 py-3.5"
                >
                  <span
                    className="text-[12.5px] font-semibold text-left pr-3"
                    style={{ color: NAVY }}
                  >
                    {f.q}
                  </span>
                  <ChevronDown
                    size={15}
                    color={NAVY}
                    style={{
                      transform: open ? "rotate(180deg)" : "none",
                      transition: "transform 0.2s",
                    }}
                  />
                </button>
                {open && (
                  <p className="px-4 pb-3.5 text-[11.5px] text-[#8B90A6] leading-relaxed">
                    {f.a}
                  </p>
                )}
              </div>
            );
          })}
        </div>

        <p className="text-[12.5px] font-semibold mb-2.5" style={{ color: INK_2 }}>
          Send Feedback
        </p>
        <textarea
          value={feedback}
          onChange={(e) => setFeedback(e.target.value)}
          placeholder="Tell us how we can improve ER Coffee Lab..."
          rows={4}
          className="w-full bg-[#F4F5F9] rounded-xl px-4 py-3.5 text-[13px] outline-none placeholder:text-[#A6AABC] resize-none"
          style={{ color: NAVY }}
        />
        <button
          onClick={handleSubmitFeedback}
          className="w-full py-3.5 rounded-xl text-white font-semibold text-[13px] mt-3 active:scale-[0.99] transition-transform"
          style={{ backgroundColor: NAVY }}
        >
          Submit Feedback
        </button>
      </div>
    </div>
  );
};
