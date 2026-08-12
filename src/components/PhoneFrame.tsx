import React from "react";

type PhoneFrameProps = {
    children: React.ReactNode;
};

export const PhoneFrame: React.FC<PhoneFrameProps> = ({ children }) => {
    return (
        <div className="w-full h-dvh overflow-hidden" style={{ backgroundColor: "#F4F5F9" }}>
            <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Albert+Sans:wght@500;600;700;800&family=Source+Sans+3:wght@400;500;600;700&display=swap');
        * { font-family: 'Source Sans 3', sans-serif; box-sizing: border-box; }
        html, body, #root { height: 100%; overflow: hidden; }
        .font-serif { font-family: 'Albert Sans', sans-serif; }
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
        @keyframes fadeUp { from { opacity: 0; transform: translateY(10px);} to { opacity: 1; transform: translateY(0);} }
        @keyframes loadbar { from { width: 0%; } to { width: 100%; } }
        @keyframes popIn { 0% { transform: scale(0.5); opacity: 0; } 80% { transform: scale(1.08); } 100% { transform: scale(1); opacity: 1; } }
        @keyframes screenIn { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: translateY(0); } }
        .screen-anim { animation: screenIn 0.28s ease; }
      `}</style>

            {/* Tinggi dikunci penuh ke frame (bukan min-height) supaya semua turunan
          yang pakai h-full punya acuan tinggi yang pasti, dan overflow-hidden
          di sini mencegah seluruh halaman ikut ter-scroll (yang sebelumnya
          membuat BottomNav ikut hilang saat discroll). */}
            <div className="relative bg-white w-full h-full max-w-[430px] mx-auto flex flex-col overflow-hidden sm:shadow-[0_0_50px_rgba(24,31,75,0.08)]">
                {children}
            </div>
        </div>
    );
};