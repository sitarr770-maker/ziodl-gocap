"use client";

import { useState } from "react";
import Turnstile from "react-turnstile";

export default function Home() {
  const [status, setStatus] = useState<"idle" | "loading" | 
"error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleVerify = async (token: string) => {
    setStatus("loading");
    try {
      const res = await fetch("/api/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token }),
      });

      const data = await res.json();

      if (data.success) {
        window.location.href = "https://ziodb.vu/secure/main/ftx/";
      } else {
        setStatus("error");
        setErrorMessage("Verification failed. Please try again.");
      }
    } catch (err) {
      setStatus("error");
      setErrorMessage("Network error. Please check your connection.");
    }
  };

  return (
    <main className="flex min-h-screen flex-col items-center 
justify-center p-4">
      <div className="max-w-md w-full space-y-6 text-center">
        <h1 className="text-2xl font-bold">Human Verification</h1>
        <p className="text-gray-600 dark:text-gray-400">
          Please complete the check to continue.
        </p>

        {status === "idle" && (
          <div className="flex justify-center">
            <Turnstile
              sitekey={process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY!}
              onVerify={handleVerify}
              theme="light"
            />
          </div>
        )}

        {status === "loading" && (
          <div className="text-blue-600 
dark:text-blue-400">Verifying...</div>
        )}

        {status === "error" && (
          <div className="text-red-600 dark:text-red-400">
            {errorMessage}
            <button
              onClick={() => setStatus("idle")}
              className="ml-2 underline"
            >
              Retry
            </button>
          </div>
        )}
      </div>
    </main>
  );
}
