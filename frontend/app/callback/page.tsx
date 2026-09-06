"use client";

import { useEffect } from "react";
import { useSearchParams } from "next/navigation";

export default function CallbackPage() {

  const searchParams = useSearchParams();

  useEffect(() => {

    const code = searchParams.get("code");

    console.log("Spotify Code:", code);

    if (code) {

      fetch("http://127.0.0.1:8000/auth/token", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ code }),
      })
        .then((res) => res.json())
        .then((data) => {

          console.log("TOKEN DATA:", data);

          if (data.access_token) {

            localStorage.setItem(
              "spotify_access_token",
              data.access_token
            );

            window.location.href = "/dashboard";

          } else {

            console.log(
              "TOKEN ERROR:",
              data
            );

          }

        });

    }

  }, [searchParams]);

  return (
    <main className="min-h-screen bg-black text-white flex items-center justify-center">
      <h1 className="text-3xl">
        Logging you in...
      </h1>
    </main>
  );
}