"use client";

import { useState } from "react";

export default function Home() {
  const [destination, setDestination] = useState("");
  const [budget, setBudget] = useState("");
  const [days, setDays] = useState("");
  const [trip, setTrip] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const generateTrip = async () => {
    if (!destination || !budget || !days) {
      setError("Please fill in all fields.");
      return;
    }

    setLoading(true);
    setError("");
    setTrip(null);

    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          destination,
          budget,
          days,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        console.error("API ERROR:", data.error);
        setError("Something went wrong generating your trip.");
        return;
      }

      const tripdata = JSON.parse(data.itinerary);

      if (!tripdata.days || !Array.isArray(tripdata.days)) {
        console.error("Invalid trip format:", tripdata);
        setError("The AI returned an unexpected trip format.");
        return;
      }

      setTrip(tripdata);
    } catch (error) {
      console.error(error);
      setError("Unable to generate your trip. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="relative min-h-screen overflow-hidden font-[Poppins,sans-serif] text-sky-950">

      {/* ===== Immersive sky ===== */}
      <style>{`
        .sky-backdrop {
          position: fixed;
          inset: 0;
          z-index: -2;
          background:
            radial-gradient(1200px 600px at 50% -10%, rgba(255,255,255,0.85), rgba(255,255,255,0) 60%),
            linear-gradient(180deg, #34b5ff 0%, #6bceff 45%, #fff4c4 78%, #fde1ad 100%);
        }
        .sun {
          position: absolute;
          top: 42px;
          right: 14%;
          width: 130px;
          height: 130px;
          border-radius: 50%;
          background: radial-gradient(circle at 50% 50%, #FFF3B0 0%, #FFE27A 55%, rgba(255,226,122,0) 72%);
          box-shadow: 0 0 90px 30px rgba(255,226,122,0.55);
        }
        .cloud {
          position: absolute;
          border-radius: 999px;
          background: rgba(255, 255, 255, 0.9);
          box-shadow: inset 0 -8px 0 rgba(180,220,250,0.35), 0 20px 40px rgba(90,160,220,0.15);
        }
        .cloud::before, .cloud::after {
          content: "";
          position: absolute;
          bottom: -12%;
          border-radius: 999px;
          background: inherit;
        }
        .cloud::before { left: -15%; width: 60%; height: 130%; }
        .cloud::after  { right: -18%; width: 70%; height: 115%; }
        .drift { animation: drift linear infinite; }
        @keyframes drift {
          from { transform: translateX(-12vw); }
          to   { transform: translateX(112vw); }
        }
        .airplane {
          position: absolute;
          font-size: 3.2rem;
          filter: drop-shadow(0 6px 8px rgba(60,140,210,0.35));
          animation: fly linear infinite;
        }
        @keyframes fly {
          from { transform: translate(-10vw, 0) rotate(-4deg); }
          to   { transform: translate(110vw, -3vh) rotate(-4deg); }
        }
        .contrail {
          position: absolute;
          height: 3px;
          border-radius: 999px;
          background: linear-gradient(90deg, rgba(255,255,255,0), rgba(255,255,255,0.95));
        }
        .glass {
          background: rgba(255,255,255,0.72);
          backdrop-filter: blur(14px) saturate(1.3);
          box-shadow: 0 24px 60px -22px rgba(40,110,180,0.45);
        }
        .rock { animation: rock 6s ease-in-out infinite; }
        @keyframes rock { 0%,100%{ transform: rotate(-2deg);} 50%{ transform: rotate(2deg);} }
      `}</style>

      {/* Background layers */}
      <div className="sky-backdrop" aria-hidden="true" />
      <div className="sun" aria-hidden="true" />
      {/* drifting clouds */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="cloud drift" style={{ top: "12%", width: 220, height: 70, animationDuration: "60s" }} />
        <div className="cloud drift" style={{ top: "26%", width: 150, height: 50, opacity: 0.85, animationDuration: "80s", animationDelay: "-30s" }} />
        <div className="cloud drift" style={{ top: "8%", width: 120, height: 42, opacity: 0.7, animationDuration: "70s", animationDelay: "-50s" }} />
        <div className="cloud drift" style={{ top: "55%", width: 180, height: 60, opacity: 0.6, animationDuration: "90s", animationDelay: "-15s" }} />
        {/* airplane + trail */}
        <div className="airplane drift" style={{ top: "18%", animationDuration: "70s", animationDelay: "-12s" }}>✈️</div>
        <div className="contrail drift" style={{ top: "19.5%", width: 260, animationDuration: "70s", animationDelay: "-12s" }} />
      </div>


      {/* HERO */}
      <section className="relative pt-20 text-center sm:pt-28">

        <div className="relative mx-auto max-w-3xl px-6">

          <div className="rock mb-6 inline-flex items-center gap-2 rounded-full border border-white/70 bg-white/50 px-4 py-2 text-sm font-semibold text-sky-700 shadow-sm backdrop-blur">
            Tis Fate?
          </div>

          <h1 className="text-5xl font-extrabold leading-tight tracking-tight text-sky-900 drop-shadow-sm sm:text-7xl">
            Adventure 
            <span className="block bg-clip-text text-transparent" style={{ backgroundImage: "linear-gradient(90deg,#2563eb)" }}>
              Awaits
            </span>
          </h1>
          <h2>but first.. check the rates</h2>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-sky-800/70">
            Tell us your destination, budget,
            and days of stay
          </p>

        </div>
      </section>


      {/* INPUT CARD */}
      <section className="relative mx-auto mt-10 max-w-4xl px-6">

        <div className="glass rounded-[2rem] border border-white/70 p-6 sm:p-8">

          <div className="grid gap-5 sm:grid-cols-3">

            {/* Destination */}
            <div className="sm:col-span-3">
              <label className="mb-2 block text-sm font-bold uppercase tracking-wider text-sky-800/70">
                Where are you going?
              </label>

              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-xl">🌍</span>

                <input
                  type="text"
                  placeholder="e.g. Paris, Tokyo, New York"
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  className="w-full rounded-2xl border border-sky-200 bg-white/80 py-3.5 pl-12 pr-4 text-sky-950 shadow-sm outline-none transition placeholder:text-sky-400 focus:border-sky-400 focus:ring-4 focus:ring-sky-300/40"
                />
              </div>
            </div>


            {/* Budget */}
            <div>
              <label className="mb-2 block text-sm font-bold uppercase tracking-wider text-sky-800/70">
                Budget
              </label>

              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 font-semibold text-sky-500">$</span>

                <input
                  type="number"
                  placeholder="1500"
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                  className="w-full rounded-2xl border border-sky-200 bg-white/80 py-3.5 pl-9 pr-4 text-sky-950 shadow-sm outline-none transition placeholder:text-sky-400 focus:border-sky-400 focus:ring-4 focus:ring-sky-300/40"
                />
              </div>
            </div>


            {/* Days */}
            <div>
              <label className="mb-2 block text-sm font-bold uppercase tracking-wider text-sky-800/70">
                Trip length
              </label>

              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-lg">🗓️</span>

                <input
                  type="number"
                  placeholder="5"
                  value={days}
                  onChange={(e) => setDays(e.target.value)}
                  className="w-full rounded-2xl border border-sky-200 bg-white/80 py-3.5 pl-11 pr-4 text-sky-950 shadow-sm outline-none transition placeholder:text-sky-400 focus:border-sky-400 focus:ring-4 focus:ring-sky-300/40"
                />
              </div>
            </div>


            {/* Generate */}
            <div className="flex items-end">
              <button
                onClick={generateTrip}
                disabled={loading}
                className="w-full rounded-2xl bg-gradient-to-r from-green-600 to-green-600 px-5 py-3.5 font-bold text-white shadow-lg shadow-sky-600/30 transition hover:-translate-y-0.5 hover:shadow-xl hover:shadow-sky-600/40 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
              >
                {loading ? " Planning..." : " Plan My Trip!"}
              </button>
            </div>

          </div>


          {/* Error */}
          {error && (
            <div className="mt-5 rounded-2xl border border-red-300 bg-red-100/70 p-4 text-sm font-semibold text-red-600">
              {error}
            </div>
          )}

        </div>

      </section>


      {/* TRIP RESULTS */}
      {trip && (
        <section className="relative mx-auto max-w-5xl px-6 pt-14 pb-20">

          {/* Trip Header */}
          <div className="mb-10 overflow-hidden rounded-[2rem] border border-white/70 bg-white/70 p-8 shadow-xl shadow-sky-200/50 backdrop-blur">

            <div className="flex flex-wrap items-start justify-between gap-6">

              <div>
                <p className="mb-2 inline-flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-sky-600">
                  🛬 Your Destination
                </p>

                <h2 className="text-4xl font-extrabold text-sky-900 sm:text-5xl">
                  {trip.destination}
                </h2>

                <p className="mt-3 max-w-2xl leading-7 text-sky-800/70">
                  {trip.summary}
                </p>
              </div>

              <div className="flex gap-3">

                <div className="rounded-2xl border border-sky-200 bg-white/80 px-5 py-4 text-center shadow-sm">
                  <p className="text-xs font-bold uppercase tracking-wide text-sky-500">
                    Budget
                  </p>
                  <p className="mt-1 text-xl font-extrabold text-sky-900">
                    ${trip.budget}
                  </p>
                </div>

                <div className="rounded-2xl border border-sky-200 bg-white/80 px-5 py-4 text-center shadow-sm">
                  <p className="text-xs font-bold uppercase tracking-wide text-sky-500">
                    Days
                  </p>
                  <p className="mt-1 text-xl font-extrabold text-sky-900">
                    {trip.days.length}
                  </p>
                </div>

              </div>

            </div>

          </div>


          {}
          <div className="space-y-8">

            {trip.days.map((day: any) => (

              <div
                key={day.day}
                className="overflow-hidden rounded-[2rem] border border-white/70 bg-white/60 shadow-xl shadow-sky-100/60 backdrop-blur"
              >

                {/* Day Header */}
                <div className="border-b border-sky-100 bg-gradient-to-r from-white/80 to-sky-50/80 p-6">

                  <div className="flex items-center gap-4">

                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-amber-300 to-orange-400 text-lg font-extrabold text-white shadow-md shadow-amber-300/50">
                      {day.day}
                    </div>

                    <div>
                      <p className="text-sm font-bold uppercase tracking-widest text-sky-600">
                        Day {day.day} · {day.theme}
                      </p>

                      <h3 className="text-2xl font-extrabold text-sky-900">
                        {day.theme}
                      </h3>
                    </div>

                  </div>

                </div>


                {/* Activities + Restaurants */}
                <div className="grid gap-8 p-6 lg:grid-cols-2">

                  {/* Activities */}
                  <div>

                    <div className="mb-5 flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-sky-100 text-lg">
                        🏖️
                      </div>

                      <h4 className="text-lg font-bold text-sky-900">
                        Things to Do
                      </h4>
                    </div>


                    <div className="space-y-4">

                      {day.activities?.map((activity: any, index: number) => (

                        <div
                          key={index}
                          className="group rounded-2xl border border-sky-100 bg-white/80 p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-sky-300 hover:shadow-lg hover:shadow-sky-200/50"
                        >

                          <div className="flex items-start justify-between gap-4">

                            <div>
                              <p className="inline-flex items-center gap-1 text-sm font-bold text-sky-600">
                                ⏰ {activity.time}
                              </p>

                              <h5 className="mt-1 text-lg font-bold text-sky-900">
                                {activity.name}
                              </h5>
                            </div>

                            <span className="shrink-0 rounded-full bg-amber-100 px-3 py-1 text-sm font-bold text-amber-700">
                              ${activity.estimatedCost}
                            </span>

                          </div>

                          <p className="mt-3 text-sm leading-6 text-sky-800/70">
                            {activity.description}
                          </p>

                        </div>

                      ))}

                    </div>

                  </div>


                  {/* Restaurants */}
                  <div>

                    <div className="mb-5 flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-orange-100 text-lg">
                        🍽️
                      </div>

                      <h4 className="text-lg font-bold text-sky-900">
                        Where to Eat
                      </h4>
                    </div>


                    <div className="space-y-4">

                      {day.restaurants?.map(
                        (restaurant: any, index: number) => (

                          <div
                            key={index}
                            className="group rounded-2xl border border-sky-100 bg-white/80 p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-orange-300 hover:shadow-lg hover:shadow-orange-100"
                          >

                            <div className="flex items-center justify-between gap-4">

                              <div>
                                <p className="text-sm font-bold text-orange-500">
                                  {restaurant.meal}
                                </p>

                                <h5 className="mt-1 text-lg font-bold text-sky-900">
                                  {restaurant.name}
                                </h5>
                              </div>

                              <span className="shrink-0 rounded-full bg-amber-100 px-3 py-1 text-sm font-bold text-amber-700">
                                ${restaurant.estimatedCost}
                              </span>

                            </div>

                          </div>

                        )
                      )}

                    </div>

                  </div>

                </div>

              </div>

            ))}

          </div>


          
                                
                              
                  {/* Footer */}
          <div className="mt-12 text-center text-l font-semibold text-sky-700/70">
            Vacation mode: financially{" "}
            <span className="relative inline-block">
              <span className="line-through">
                irresponsible
              </span>

              <span className="absolute -top-6 left-1/2 -translate-x-1/2 rotate-[-8deg] text-xl font-bold text-red-500">
                responsible
              </span>
            </span>
          </div>

        </section>
      )}

    </main>
  );
}