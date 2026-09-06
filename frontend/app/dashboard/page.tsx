"use client";

import { useEffect, useState } from "react";

export default function DashboardPage() {

  const [profile, setProfile] = useState<any>(null);

  const [tracks, setTracks] = useState<any[]>([]);

  useEffect(() => {

    const token = localStorage.getItem(
      "spotify_access_token"
    );

    // GET USER PROFILE
    fetch("https://api.spotify.com/v1/me", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then((res) => res.json())
      .then((data) => {

        console.log("PROFILE:", data);

        setProfile(data);
      });

    // GET TOP TRACKS
    fetch(
      "https://api.spotify.com/v1/me/top/tracks?limit=10",
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    )
      .then((res) => res.json())
      .then((data) => {

        console.log("TRACKS:", data);

        setTracks(data.items || []);
      });

  }, []);

  if (!profile) {
    return (
      <div className="bg-black min-h-screen text-white flex items-center justify-center">
        <h1 className="text-3xl">
          Loading...
        </h1>
      </div>
    );
  }

  return (
    <div className="bg-black min-h-screen text-white p-10">

      {/* USER INFO */}
      <div className="flex items-center gap-6">

        <img
          src={profile.images?.[0]?.url}
          alt="avatar"
          className="w-32 h-32 rounded-full"
        />

        <div>
          <h1 className="text-5xl font-bold">
            Welcome {profile.display_name}
          </h1>

          <p className="mt-3 text-gray-400">
            Email: {profile.email}
          </p>

          <p className="text-gray-400">
            Country: {profile.country}
          </p>
        </div>

      </div>

      {/* TOP TRACKS */}
      <div className="mt-16">

        <h2 className="text-3xl font-bold mb-8">
          Your Top Tracks
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          {tracks.map((track) => (

            <div
              key={track.id}
              className="bg-zinc-900 p-4 rounded-xl flex items-center gap-4 hover:bg-zinc-800 transition"
            >

              <img
                src={track.album.images[0].url}
                alt="album"
                className="w-20 h-20 rounded-lg"
              />

              <div>

                <p className="font-bold text-lg">
                  {track.name}
                </p>

                <p className="text-gray-400">
                  {track.artists
                    .map((artist: any) => artist.name)
                    .join(", ")}
                </p>

                <p className="text-sm text-gray-500 mt-1">
                  {track.album.name}
                </p>

              </div>

            </div>

          ))}

        </div>

      </div>

    </div>
  );
}