import { Link } from "react-router-dom";
import { usePaymobCheckout } from "../hooks/usePaymobCheckout";
import {
  CheckoutStatusBanners,
  CheckoutForm,
  OrderSummarySidebar,
  OrderConfirmedSection,
  PaymobIframeSection,
  EmptyCartSection,
} from "../components/CheckoutComponents/CheckoutSections";

// Checkout page powered by Paymob (Unified Checkout / iFrame / Mobile Wallet)
export default function Checkout() {
  // All checkout logic, pricing math, and Paymob callbacks live in this hook
  const {
    cart,
    formData,
    isSubmitting,
    errorMessage,
    gatewayStatus,
    paymobSession,
    orderConfirmed,
    pricing,
    handleFieldChange,
    handleStartPaymobPayment,
    clearSession,
  } = usePaymobCheckout();

  return (
    <main className="min-h-screen bg-white pb-24">
      <div className="mx-auto max-w-7xl px-6 pt-10">
        {/* Breadcrumb navigation */}
        <nav className="flex items-center gap-2 text-xs text-gray-500">
          <Link to="/" className="hover:text-blue-600 transition">
            Home
          </Link>
          <span>/</span>
          <span className="text-gray-600">Checkout</span>
        </nav>

        {/* Page title and 3-step indicator */}
        <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
          Make it yours
        </h1>
        <div className="mt-4 flex items-center gap-2 text-xs font-semibold text-blue-600">
          <span>1 Your details</span>
          <span className="text-gray-300">—</span>
          <span>2 Paymob Gateway</span>
          <span className="text-gray-300">—</span>
          <span>3 Confirmation</span>
        </div>

        {/* Security notice, missing Integration ID warning, and validation/API errors */}
        <CheckoutStatusBanners
          gatewayStatus={gatewayStatus}
          paymentMethod={formData.paymentMethod}
          errorMessage={errorMessage}
        />

        {/* Render state: Confirmed -> Embedded iFrame -> Empty Cart -> Main Checkout Form */}
        {orderConfirmed ? (
          <OrderConfirmedSection order={orderConfirmed} />
        ) : paymobSession?.mode === "card" ? (
          <PaymobIframeSection
            session={paymobSession}
            total={pricing.total}
            onBack={clearSession}
          />
        ) : cart.length === 0 ? (
          <EmptyCartSection />
        ) : (
          <div className="mt-10 grid gap-12 lg:grid-cols-12">
            {/* Left column: Customer, shipping, and Paymob method selection */}
            <CheckoutForm
              formData={formData}
              onFieldChange={handleFieldChange}
              onSubmit={handleStartPaymobPayment}
            />

            {/* Right column: Sticky cart items & Paymob payment button */}
            <OrderSummarySidebar
              cart={cart}
              pricing={pricing}
              isSubmitting={isSubmitting}
              onPay={handleStartPaymobPayment}
            />
          </div>
        )}
      </div>
    </main>
  );
}
