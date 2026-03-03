"use client";
import Image from "next/image";
import { useState } from "react";
import empty from "../../../public/assets/images/illustration-empty.svg";
import calculator from "../../../public/assets/images/icon-calculator.svg";

export default function HomeCard() {
  const [amount, setAmount] = useState("");
  const [term, setTerm] = useState("");
  const [rate, setRate] = useState("");
  const [type, setType] = useState("repayment");
  const [results, setResults] = useState(null);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!amount || isNaN(amount) || Number(amount) <= 0) e.amount = "Required";
    if (!term || isNaN(term) || Number(term) <= 0) e.term = "Required";
    if (!rate || isNaN(rate) || Number(rate) <= 0) e.rate = "Required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const calculate = () => {
    if (!validate()) return;
    const P = parseFloat(amount);
    const n = parseFloat(term) * 12;
    const r = parseFloat(rate) / 100 / 12;
    let monthly, total;
    if (type === "repayment") {
      monthly = (P * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
      total = monthly * n;
    } else {
      monthly = P * r;
      total = monthly * n + P;
    }
    setResults({ monthly, total });
  };

  const clearAll = () => {
    setAmount("");
    setTerm("");
    setRate("");
    setType("repayment");
    setResults(null);
    setErrors({});
  };

  const fmt = (n) =>
    n.toLocaleString("en-GB", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });

  return (
    <div
      className="min-h-screen bg-[#d8e9f0] flex items-center justify-center sm:p-6" // no p on mobile
      style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
    >
      <div className="flex flex-col sm:flex-row w-full max-w-3xl sm:rounded-3xl overflow-hidden shadow-2xl">
        {" "}
        {/* stack on mobile */}
        {/* ── Left Panel ── */}
        <div className="bg-white flex-1 p-6 sm:p-9">
          <div className="flex justify-between items-center mb-7">
            <h1 className="text-xl font-bold text-[#133041]">
              Mortgage Calculator
            </h1>
            <button
              onClick={clearAll}
              className="text-sm text-[#6b8fa3] underline hover:text-[#133041] transition-colors"
            >
              Clear All
            </button>
          </div>

          {/* Mortgage Amount */}
          <div className="mb-5">
            <label className="block text-sm font-medium text-[#6b8fa3] mb-2">
              Mortgage Amount
            </label>
            <div
              className={`flex rounded-lg overflow-hidden border-2 transition-colors ${errors.amount ? "border-red-500" : "border-[#c8d9e2] focus-within:border-[#d8db2f]"}`}
            >
              <span
                className={`px-4 py-3 font-bold text-[#6b8fa3] transition-colors ${errors.amount ? "bg-red-500 text-white" : "bg-[#e8f3f8]"}`}
              >
                £
              </span>
              <input
                type="number"
                value={amount}
                onChange={(e) => {
                  setAmount(e.target.value);
                  setErrors({ ...errors, amount: "" });
                }}
                placeholder="300,000"
                className="flex-1 px-4 py-3 text-[#133041] font-bold outline-none bg-white text-sm"
              />
            </div>
            {errors.amount && (
              <p className="text-red-500 text-xs mt-1">{errors.amount}</p>
            )}
          </div>

          {/* Term + Rate Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-5">
            {" "}
            {/* single col on mobile */}
            <div>
              <label className="block text-sm font-medium text-[#6b8fa3] mb-2">
                Mortgage Term
              </label>
              <div
                className={`flex rounded-lg overflow-hidden border-2 transition-colors ${errors.term ? "border-red-500" : "border-[#c8d9e2] focus-within:border-[#d8db2f]"}`}
              >
                <input
                  type="number"
                  value={term}
                  onChange={(e) => {
                    setTerm(e.target.value);
                    setErrors({ ...errors, term: "" });
                  }}
                  placeholder="25"
                  className="flex-1 px-4 py-3 text-[#133041] font-bold outline-none bg-white text-sm min-w-0"
                />
                <span
                  className={`px-4 py-3 font-bold text-sm ${errors.term ? "bg-red-500 text-white" : "bg-[#e8f3f8] text-[#6b8fa3]"}`}
                >
                  years
                </span>
              </div>
              {errors.term && (
                <p className="text-red-500 text-xs mt-1">{errors.term}</p>
              )}
            </div>
            <div>
              <label className="block text-sm font-medium text-[#6b8fa3] mb-2">
                Interest Rate
              </label>
              <div
                className={`flex rounded-lg overflow-hidden border-2 transition-colors ${errors.rate ? "border-red-500" : "border-[#c8d9e2] focus-within:border-[#d8db2f]"}`}
              >
                <input
                  type="number"
                  value={rate}
                  onChange={(e) => {
                    setRate(e.target.value);
                    setErrors({ ...errors, rate: "" });
                  }}
                  placeholder="5.25"
                  step="0.01"
                  className="flex-1 px-4 py-3 text-[#133041] font-bold outline-none bg-white text-sm min-w-0"
                />
                <span
                  className={`px-4 py-3 font-bold text-sm ${errors.rate ? "bg-red-500 text-white" : "bg-[#e8f3f8] text-[#6b8fa3]"}`}
                >
                  %
                </span>
              </div>
              {errors.rate && (
                <p className="text-red-500 text-xs mt-1">{errors.rate}</p>
              )}
            </div>
          </div>

          {/* Mortgage Type */}
          <div className="mb-7">
            <label className="block text-sm font-medium text-[#6b8fa3] mb-3">
              Mortgage Type
            </label>
            <div className="flex flex-col gap-3">
              {[
                { value: "repayment", label: "Repayment" },
                { value: "interest", label: "Interest Only" },
              ].map((opt) => (
                <button
                  key={opt.value}
                  onClick={() => setType(opt.value)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg border-2 font-bold text-sm text-left transition-all ${
                    type === opt.value
                      ? "border-[#d8db2f] bg-[#fafbe6] text-[#133041]"
                      : "border-[#c8d9e2] text-[#133041] hover:border-[#d8db2f]"
                  }`}
                >
                  <span
                    className={`w-4 h-4 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${type === opt.value ? "border-[#d8db2f]" : "border-[#c8d9e2]"}`}
                  >
                    {type === opt.value && (
                      <span className="w-2 h-2 rounded-full bg-[#d8db2f] block" />
                    )}
                  </span>
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Calculate Button */}
          <button
            onClick={calculate}
            className="flex items-center justify-center gap-2 bg-[#d8db2f] hover:bg-[#c9cc22] text-[#133041] font-bold text-base px-8 py-4 rounded-full transition-colors w-full sm:w-auto"
          >
            <Image src={calculator} alt="" />
            Calculate Repayments
          </button>
        </div>
        {/* ── Right Panel ── */}
        <div className="bg-[#133041] sm:w-80 shrink-0 flex flex-col p-6 sm:p-10 sm:rounded-bl-[80px]">
          {" "}
          {/* full width on mobile, no rounded on mobile */}
          {!results ? (
            <div className="flex flex-col items-center justify-center flex-1 text-center gap-4 py-10 sm:py-0">
              {" "}
              {/* padding on mobile for breathing room */}
              <Image src={empty} className="mx-auto" alt="" />
              <h2 className="text-white text-xl font-bold">
                Results shown here
              </h2>
              <p className="text-[#7da5b8] text-sm leading-relaxed">
                Complete the form and click "calculate repayments" to see what
                your monthly repayments would be.
              </p>
            </div>
          ) : (
            <div className="flex flex-col justify-center flex-1 py-10 sm:py-0">
              <h2 className="text-white text-xl font-bold mb-3">
                Your results
              </h2>
              <p className="text-[#7da5b8] text-sm leading-relaxed mb-8">
                Your results are shown below based on the information you
                provided. To adjust the results, edit the form and click
                "calculate repayments" again.
              </p>
              <div className="bg-black/30 rounded-xl p-7 border-t-4 border-[#d8db2f]">
                <p className="text-[#7da5b8] text-sm mb-2">
                  Your monthly repayments
                </p>
                <p className="text-[#d8db2f] text-4xl font-extrabold mb-6 tracking-tight">
                  £{fmt(results.monthly)}
                </p>
                <div className="border-t border-white/10 pt-5">
                  <p className="text-[#7da5b8] text-sm mb-2">
                    Total you'll repay over the term
                  </p>
                  <p className="text-white text-xl font-bold">
                    £{fmt(results.total)}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
