//import Image from "next/image";
"use client";

import { useState } from "react";

export default function Home() {
  const [destination, setDestination] = useState("");
  const [budget, setBudget] = useState("");
  const [days, setDays] = useState("");
  const [trip, setTrip] = useState<any>(null);
  
 const generateTrip = async () => {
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
    const tripdata = JSON.parse(data.itinerary);
    setTrip(tripdata);

    console.log(tripdata);
   
};

  return (
    <main className="p-8">
      <h1 className="text-3xl font-bold mb-6">
        NEHA's Travel Planner
      </h1>

      <div className="flex flex-col gap-4 max-w-md">
        <input
          type="text"
          placeholder="Destination"
          value={destination}
          onChange={(e) => setDestination(e.target.value)}
          className="border p-2 rounded"
        />

        <input
          type="number"
          placeholder="Budget"
          value={budget}
          onChange={(e) => setBudget(e.target.value)}
          className="border p-2 rounded"
        />

        <input
          type="number"
          placeholder="Number of Days"
          value={days}
          onChange={(e) => setDays(e.target.value)}
          className="border p-2 rounded"
        />

        <button 
        onClick={generateTrip}
        className="bg-blue-500 text-white p-2 rounded"
        
        >
          Generate Trip
        </button>

        {trip && (
                <div className="mt-6 border rounded p-4">

                  <h2 className="text-2xl font-bold">
                    {trip.destination}
                  </h2>

                  <p className="mt-2">
                    {trip.summary}
                  </p>

                  <h3 className="text-xl font-bold mt-4">
                    Daily Itinerary
                  </h3>


                  {trip.days.map((day:any) => (
                    <div key={day.day} className="mt-4">

                      <h4 className="text-lg font-bold">
                        Day {day.day}: {day.theme}
                      </h4>


                      <h5 className="font-semibold mt-2">
                        Activities
                      </h5>

                      {day.activities.map((activity:any) => (
                        <div key={activity.name}>
                          <p>
                            <b>{activity.time}:</b> {activity.name}
                          </p>

                          <p>
                            {activity.description}
                          </p>

                          <p>
                            Cost: ${activity.estimatedCost}
                          </p>
                        </div>
                      ))}


                      <h5 className="font-semibold mt-2">
                        Restaurants
                      </h5>

                      {day.restaurants.map((restaurant:any) => (
                        <p key={restaurant.name}>
                          {restaurant.meal}: {restaurant.name} (${restaurant.estimatedCost})
                        </p>
                      ))}

                    </div>
                  ))}

                </div>
              )}
      </div>
    </main>
  );
}