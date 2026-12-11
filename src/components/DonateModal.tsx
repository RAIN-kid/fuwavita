"use client";

import { useState } from "react";
import { X, Smartphone, CreditCard, CheckCircle2, Heart } from "lucide-react";

interface DonateModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const presetAmounts = ["20,000", "50,000", "100,000", "250,000"];
const mobileNetworks = ["M-Pesa", "Mixx by Yas", "Airtel Money", "HaloPesa"];

export default function DonateModal({ isOpen, onClose }: DonateModalProps) {
  const [method, setMethod] = useState<"mobile" | "card">("mobile");
  const [currency, setCurrency] = useState<"TZS" | "USD">("TZS");
  const [amount, setAmount] = useState("50,000");
  const [network, setNetwork] = useState("M-Pesa");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [cardName, setCardName] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvv, setCvv] = useState("");
  const [donorName, setDonorName] = useState("");
  const [completed, setCompleted] = useState(false);

  if (!isOpen) return null;

  const handleResetAndClose = () => {
    setCompleted(false);
    onClose();
  };

  const handleDonateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setCompleted(true);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Donate to FUWAVITA"
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#102532]/70 backdrop-blur-xs p-4 overflow-y-auto"
    >
      <div className="bg-white text-[#102532] w-full max-w-md rounded-2xl overflow-hidden my-auto">
        {/* Top Blue Header */}
        <div className="bg-fuwa-blue text-white px-6 py-5 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-full bg-fuwa-gold text-[#102532] flex items-center justify-center">
              <Heart className="w-4 h-4 fill-current" />
            </div>
            <div>
              <h3 className="font-logo text-lg font-black leading-tight">
                Support FUWAVITA
              </h3>
              <p className="text-xs text-white/85">
                Empowering women & girls with disabilities
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleResetAndClose}
            aria-label="Close donation window"
            className="w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center text-white transition cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6">
          {completed ? (
            <div className="text-center py-4">
              <div className="w-14 h-14 rounded-full bg-fuwa-blue text-white flex items-center justify-center mx-auto mb-4">
                <CheckCircle2 className="w-8 h-8" />
              </div>

              <span className="inline-block bg-fuwa-gold/30 text-[#102532] text-xs font-bold px-3 py-1 rounded-full mb-2">
                Demo Receipt • Preview Mode
              </span>

              <h4 className="font-logo text-2xl font-black text-[#102532] mb-2">
                Asante, {donorName || "Friend"}!
              </h4>

              <p className="text-sm text-[#102532]/75 leading-relaxed mb-5">
                Your simulated donation of{" "}
                <strong className="text-fuwa-blue">
                  {currency} {amount}
                </strong>{" "}
                via{" "}
                <strong>
                  {method === "mobile" ? network : "Credit / Debit Card"}
                </strong>{" "}
                has been recorded.
              </p>

              <div className="bg-[#F4F8FA] rounded-xl p-4 text-left text-xs space-y-1.5 mb-6">
                <div className="flex justify-between">
                  <span className="text-[#102532]/60">Reference ID:</span>
                  <span className="font-bold text-[#102532]">FWV-2026-8492</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#102532]/60">Payment Method:</span>
                  <span className="font-bold text-[#102532]">
                    {method === "mobile" ? `Mobile Money (${network})` : "Card Payment"}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#102532]/60">Recipient:</span>
                  <span className="font-bold text-[#102532]">FUWAVITA Tanzania</span>
                </div>
              </div>

              <button
                type="button"
                onClick={handleResetAndClose}
                className="w-full bg-fuwa-blue hover:bg-fuwa-blue-dark text-white font-logo text-sm font-extrabold py-3.5 rounded-xl transition cursor-pointer"
              >
                Done
              </button>
            </div>
          ) : (
            <form onSubmit={handleDonateSubmit} className="space-y-4">
              {/* Currency & Amount Selection */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-xs font-bold text-[#102532]/80">
                    Choose amount
                  </label>
                  <div className="inline-flex bg-[#F4F8FA] rounded-lg p-0.5 text-xs font-bold">
                    {(["TZS", "USD"] as const).map((curr) => (
                      <button
                        key={curr}
                        type="button"
                        onClick={() => {
                          setCurrency(curr);
                          setAmount(curr === "TZS" ? "50,000" : "25");
                        }}
                        className={`px-2.5 py-1 rounded-md transition cursor-pointer ${
                          currency === curr
                            ? "bg-fuwa-blue text-white"
                            : "text-[#102532]/70"
                        }`}
                      >
                        {curr}
                      </button>
                    ))}
                  </div>
                </div>

                {currency === "TZS" && (
                  <div className="grid grid-cols-4 gap-2 mb-2.5">
                    {presetAmounts.map((preset) => (
                      <button
                        key={preset}
                        type="button"
                        onClick={() => setAmount(preset)}
                        className={`py-2 rounded-lg text-xs font-extrabold transition cursor-pointer ${
                          amount === preset
                            ? "bg-fuwa-gold text-[#102532]"
                            : "bg-[#F4F8FA] text-[#102532]/80 hover:bg-[#E7EFF4]"
                        }`}
                      >
                        {preset}
                      </button>
                    ))}
                  </div>
                )}

                <div className="relative">
                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-xs font-extrabold text-fuwa-blue">
                    {currency}
                  </span>
                  <input
                    type="text"
                    required
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    placeholder="Enter amount"
                    className="w-full bg-[#F4F8FA] rounded-xl pl-12 pr-4 py-3 text-sm font-extrabold text-[#102532] focus:outline-none focus:ring-2 focus:ring-fuwa-blue"
                  />
                </div>
              </div>

              {/* Payment Method Tabs */}
              <div>
                <label className="block text-xs font-bold text-[#102532]/80 mb-2">
                  Payment method
                </label>
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => setMethod("mobile")}
                    className={`flex items-center justify-center gap-2 py-3 px-3 rounded-xl text-xs font-extrabold transition cursor-pointer ${
                      method === "mobile"
                        ? "bg-fuwa-blue text-white"
                        : "bg-[#F4F8FA] text-[#102532]/75 hover:bg-[#E7EFF4]"
                    }`}
                  >
                    <Smartphone className="w-4 h-4" />
                    <span>Mobile Money</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setMethod("card")}
                    className={`flex items-center justify-center gap-2 py-3 px-3 rounded-xl text-xs font-extrabold transition cursor-pointer ${
                      method === "card"
                        ? "bg-fuwa-blue text-white"
                        : "bg-[#F4F8FA] text-[#102532]/75 hover:bg-[#E7EFF4]"
                    }`}
                  >
                    <CreditCard className="w-4 h-4" />
                    <span>Credit / Debit Card</span>
                  </button>
                </div>
              </div>

              {/* Conditional Fields: Mobile Money vs Card */}
              {method === "mobile" ? (
                <div className="space-y-3">
                  <div className="grid grid-cols-2 gap-2">
                    {mobileNetworks.map((net) => (
                      <button
                        key={net}
                        type="button"
                        onClick={() => setNetwork(net)}
                        className={`py-2 px-3 rounded-lg text-xs font-bold text-left transition cursor-pointer ${
                          network === net
                            ? "bg-fuwa-gold/30 text-[#102532] ring-2 ring-fuwa-gold"
                            : "bg-[#F4F8FA] text-[#102532]/75"
                        }`}
                      >
                        {net}
                      </button>
                    ))}
                  </div>

                  <input
                    type="tel"
                    required
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value)}
                    placeholder="Mobile number (e.g. 0754 000 000)"
                    className="w-full bg-[#F4F8FA] rounded-xl px-4 py-3 text-sm text-[#102532] focus:outline-none focus:ring-2 focus:ring-fuwa-blue"
                  />
                </div>
              ) : (
                <div className="space-y-3">
                  <input
                    type="text"
                    required
                    value={cardName}
                    onChange={(e) => setCardName(e.target.value)}
                    placeholder="Name on card"
                    className="w-full bg-[#F4F8FA] rounded-xl px-4 py-3 text-sm text-[#102532] focus:outline-none focus:ring-2 focus:ring-fuwa-blue"
                  />

                  <input
                    type="text"
                    required
                    value={cardNumber}
                    onChange={(e) => setCardNumber(e.target.value)}
                    placeholder="Card number (4532 •••• •••• 1234)"
                    className="w-full bg-[#F4F8FA] rounded-xl px-4 py-3 text-sm text-[#102532] focus:outline-none focus:ring-2 focus:ring-fuwa-blue"
                  />

                  <div className="grid grid-cols-2 gap-3">
                    <input
                      type="text"
                      required
                      value={expiry}
                      onChange={(e) => setExpiry(e.target.value)}
                      placeholder="MM / YY"
                      className="w-full bg-[#F4F8FA] rounded-xl px-4 py-3 text-sm text-[#102532] focus:outline-none focus:ring-2 focus:ring-fuwa-blue"
                    />
                    <input
                      type="text"
                      required
                      value={cvv}
                      onChange={(e) => setCvv(e.target.value)}
                      placeholder="CVV"
                      className="w-full bg-[#F4F8FA] rounded-xl px-4 py-3 text-sm text-[#102532] focus:outline-none focus:ring-2 focus:ring-fuwa-blue"
                    />
                  </div>
                </div>
              )}

              {/* Donor Name */}
              <input
                type="text"
                value={donorName}
                onChange={(e) => setDonorName(e.target.value)}
                placeholder="Your name (optional)"
                className="w-full bg-[#F4F8FA] rounded-xl px-4 py-3 text-sm text-[#102532] focus:outline-none focus:ring-2 focus:ring-fuwa-blue"
              />

              <button
                type="submit"
                className="w-full bg-fuwa-gold hover:bg-fuwa-gold-hover text-[#102532] font-logo text-sm font-extrabold py-3.5 rounded-xl transition cursor-pointer"
              >
                Complete Donation ({currency} {amount})
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}