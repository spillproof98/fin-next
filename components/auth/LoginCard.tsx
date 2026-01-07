"use client";

import Image from "next/image";
import PhoneInput from "./PhoneInput";

export default function LoginCard({
  name,
  setName,
  phone,
  setPhone,
  error,
  onSubmit,
  loading,
}: {
  name: string;
  setName: (v: string) => void;
  phone: string;
  setPhone: (v: string) => void;
  error: string;
  onSubmit: () => void;
  loading: boolean;
}) {
  const disabled = loading || phone.length < 10 || !name.trim();

  return (
    <div className="bg-white w-[380px] rounded-3xl shadow-2xl p-8">

      <div className="flex justify-center mb-5">
        <Image
          src="/logo/fin-next-logo.svg"
          alt="fin-next"
          width={180}
          height={60}
        />
      </div>

      <h2 className="text-xl font-bold text-center mb-1">
        Welcome to fin-next
      </h2>

      <p className="text-sm text-gray-500 text-center mb-6">
        Login to continue to dashboard
      </p>

      {/* Username */}
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Your name"
        className="w-full border rounded-xl px-4 py-2.5 mb-3
        focus:outline-none focus:ring-2 focus:ring-purple-500"
      />

      {/* Phone */}
      <PhoneInput value={phone} onChange={setPhone} />

      {error && (
        <p className="text-sm text-red-500 mt-3 text-center">
          {error}
        </p>
      )}

      <button
        onClick={onSubmit}
        disabled={disabled}
        className="mt-5 w-full bg-gradient-to-r from-[#6E56CF] to-[#7C6AED]
        text-white py-3 rounded-xl font-semibold
        hover:opacity-90 transition disabled:opacity-50"
      >
        {loading ? "Logging in…" : "Continue"}
      </button>

      <p className="text-xs text-gray-400 text-center mt-5">
        Demo login • No real authentication
      </p>
    </div>
  );
}
