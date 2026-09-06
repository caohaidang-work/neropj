"use client";

export default function LoginPage() {
  const clientId =
    process.env.NEXT_PUBLIC_SPOTIFY_CLIENT_ID;

  const redirectUri =
    process.env.NEXT_PUBLIC_REDIRECT_URI;

  const scope = [
    "user-read-email",
    "user-top-read",
    "user-read-private",
  ].join(" ");

  const handleLogin = () => {
    const authUrl =
      "https://accounts.spotify.com/authorize?" +
      new URLSearchParams({
        client_id: clientId!,
        response_type: "code",
        redirect_uri: redirectUri!,
        scope,
      });

    window.location.href = authUrl;
  };

  return (
    <main className="min-h-screen bg-black text-white flex items-center justify-center">
      <button
        onClick={handleLogin}
        className="bg-green-500 px-6 py-3 rounded-full text-lg font-semibold hover:scale-105 transition"
      >
        Login with Spotify
      </button>
    </main>
  );
}