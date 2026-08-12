import React from "react";
import { ShoppingBag } from "lucide-react";
import type { Screen } from "./types";
import { AppProviders } from "./context/AppProviders";
import { useAppState } from "./context/AppStateContext";
import { useCart } from "./context/CartContext";
import { PhoneFrame } from "./components/PhoneFrame";
import { BottomNav } from "./components/BottomNav";
import { Toast } from "./components/Toast";
import { NAVY, GOLD } from "./theme/tokens";

// Screen Components
import { Splash } from "./screens/Splash";
import { Onboarding } from "./screens/Onboarding";
import { Login } from "./screens/Login";
import { Register } from "./screens/Register";
import { Home } from "./screens/Home";
import { Menu } from "./screens/Menu";
import { Search } from "./screens/Search";
import { ProductDetail } from "./screens/ProductDetail";
import { Cart } from "./screens/Cart";
import { Checkout } from "./screens/Checkout";
import { OrderSuccess } from "./screens/OrderSuccess";
import { OrderTracking } from "./screens/OrderTracking";
import { Orders } from "./screens/Orders";
import { OrderDetail } from "./screens/OrderDetail";
import { Rewards } from "./screens/Rewards";
import { StoreLocation } from "./screens/StoreLocation";
import { Profile } from "./screens/profile/Profile";
import { PersonalInformation } from "./screens/profile/PersonalInformation";
import { SavedAddresses } from "./screens/profile/SavedAddresses";
import { PaymentMethods } from "./screens/profile/PaymentMethods";
import { Notifications } from "./screens/profile/Notifications";
import { HelpSupport } from "./screens/profile/HelpSupport";

const MainShell: React.FC = () => {
    const { screen, nav } = useAppState();
    const { cartCount } = useCart();

    const showBottomNavScreens: Screen[] = ["home", "menu", "orders", "rewards", "profile"];
    const showBottomNav = showBottomNavScreens.includes(screen);

    const hideFloatingCartScreens: Screen[] = [
        "cart",
        "checkout",
        "success",
        "tracking",
        "splash",
        "onboarding",
        "login",
        "register",
        "menu", // Menu already has its own sticky cart bar
    ];
    const showFloatingCart = cartCount > 0 && !hideFloatingCartScreens.includes(screen);

    const renderScreen = () => {
        switch (screen) {
            case "splash":
                return <Splash />;
            case "onboarding":
                return <Onboarding />;
            case "login":
                return <Login />;
            case "register":
                return <Register />;
            case "home":
                return <Home />;
            case "menu":
                return <Menu />;
            case "search":
                return <Search />;
            case "product":
                return <ProductDetail />;
            case "cart":
                return <Cart />;
            case "checkout":
                return <Checkout />;
            case "success":
                return <OrderSuccess />;
            case "tracking":
                return <OrderTracking />;
            case "orders":
                return <Orders />;
            case "orderDetail":
                return <OrderDetail />;
            case "rewards":
                return <Rewards />;
            case "store":
                return <StoreLocation />;
            case "personalInfo":
                return <PersonalInformation />;
            case "savedAddresses":
                return <SavedAddresses />;
            case "paymentMethods":
                return <PaymentMethods />;
            case "notifications":
                return <Notifications />;
            case "helpSupport":
                return <HelpSupport />;
            default:
                return <Profile />;
        }
    };

    return (
        <PhoneFrame>
            {/* Global Toast */}
            <Toast />

            {/* Active Screen Area */}
            <div className="flex-1 relative overflow-hidden">
                <div key={screen} className="screen-anim h-full w-full">
                    {renderScreen()}
                </div>
            </div>

            {/* Floating Cart Button */}
            {showFloatingCart && (
                <button
                    onClick={() => nav("cart")}
                    className="absolute right-5 z-40 w-12 h-12 rounded-full flex items-center justify-center shadow-xl active:scale-95 transition-transform"
                    style={{
                        backgroundColor: NAVY,
                        bottom: showBottomNav ? 90 : 24,
                    }}
                >
                    <ShoppingBag size={18} color="#fff" />
                    <span
                        className="absolute -top-1 -right-1 w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold text-white shadow"
                        style={{ backgroundColor: GOLD }}
                    >
                        {cartCount}
                    </span>
                </button>
            )}

            {/* Global Bottom Nav Bar */}
            {showBottomNav && <BottomNav />}
        </PhoneFrame>
    );
};

export default function App() {
    return (
        <AppProviders>
            <MainShell />
        </AppProviders>
    );
}