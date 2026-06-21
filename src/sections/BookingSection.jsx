import React, { useState } from "react";

const BookingSection = () => {
  const [selectedSport, setSelectedSport] = useState("Cricket");
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedPlayers, setSelectedPlayers] = useState("");
  const [selectedSlot, setSelectedSlot] = useState("");

  const sports = [
    {
      name: "Cricket",
      icon: "🏏",
      price: 1200,
      desc: "Traditional box cricket with professional equipment.",
    },
    {
      name: "Football",
      icon: "⚽",
      price: 1000,
      desc: "5-a-side & 7-a-side football matches.",
    },
   
  ];

  const slots = [
    "06:00 - 07:00",
    "07:00 - 08:00",
    "08:00 - 09:00",
    "09:00 - 10:00",
    "10:00 - 11:00",
    "11:00 - 12:00",
    "12:00 - 13:00",
    "13:00 - 14:00",
    "14:00 - 15:00",
    "15:00 - 16:00",
    "16:00 - 17:00",
    "17:00 - 18:00",
    "18:00 - 19:00",
    "19:00 - 20:00",
    "20:00 - 21:00",
    "21:00 - 22:00",
  ];

  const currentSport = sports.find(
    (sport) => sport.name === selectedSport
  );

  return (
    <section className="bg-[#f4f8f6] py-16 px-4" id="book">
      <div className="max-w-7xl mx-auto">
   
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-bold">
            Book Your <span className="text-green-600">Game</span>
          </h2>

          <p className="text-gray-600 mt-4">
            Choose your sport and reserve your slot.
          </p>
        </div>

       
        <div className="grid lg:grid-cols-3 gap-8">
          
         
          <div className="lg:col-span-2 bg-white rounded-2xl shadow-lg overflow-hidden">
            
            <div className="bg-gradient-to-r from-green-50 to-blue-50 p-5 border-b">
              <h3 className="text-xl font-bold">
                Choose Sport & Time
              </h3>
            </div>

            <div className="p-6">

             
              <h4 className="font-semibold mb-4">
                Select Your Sport
              </h4>

              <div className="grid md:grid-cols-3 gap-4 mb-8">
                {sports.map((sport) => (
                  <div
                    key={sport.name}
                    onClick={() =>
                      setSelectedSport(sport.name)
                    }
                    className={`cursor-pointer rounded-xl border-2 p-4 transition-all
                    ${
                      selectedSport === sport.name
                        ? "border-green-500 bg-green-50"
                        : "border-gray-200 hover:border-green-300"
                    }`}
                  >
                    <h5 className="font-bold text-lg">
                      {sport.icon} {sport.name}
                    </h5>

                    <p className="text-sm text-gray-600 mt-2">
                      {sport.desc}
                    </p>
                  </div>
                ))}
              </div>

              
              <div className="grid md:grid-cols-2 gap-4 mb-8">
                <div>
                  <label className="block mb-2 font-medium">
                    Select Date
                  </label>

                  <input
                    type="date"
                    value={selectedDate}
                    onChange={(e) =>
                      setSelectedDate(e.target.value)
                    }
                    className="w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-green-500"
                  />
                </div>

                <div>
                  <label className="block mb-2 font-medium">
                    Number of Players
                  </label>

                  <select
                    value={selectedPlayers}
                    onChange={(e) =>
                      setSelectedPlayers(e.target.value)
                    }
                    className="w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-green-500"
                  >
                    <option value="">
                      Select Players
                    </option>
                    <option value="6">6 Players</option>
                    <option value="8">8 Players</option>
                    <option value="10">10 Players</option>
                    <option value="12">12 Players</option>
                  </select>
                </div>
              </div>

             
              <h4 className="font-semibold mb-4">
                Available Time Slots
              </h4>

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                {slots.map((slot) => (
                  <button
                    key={slot}
                    onClick={() =>
                      setSelectedSlot(slot)
                    }
                    className={`border rounded-xl p-4 transition-all
                    ${
                      selectedSlot === slot
                        ? "bg-green-600 text-white border-green-600"
                        : "hover:border-green-500 hover:bg-green-50"
                    }`}
                  >
                    <p className="font-semibold text-sm">
                      {slot}
                    </p>

                    <p className="text-xs mt-1">
                      Available
                    </p>
                  </button>
                ))}
              </div>

              <div className="mt-8 flex justify-end">
                <button className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-xl font-semibold">
                  Continue →
                </button>
              </div>
            </div>
          </div>

          
          <div className="bg-white rounded-2xl shadow-lg h-fit sticky top-24">
            <div className="bg-green-50 p-5 border-b">
              <h3 className="text-xl font-bold">
                Booking Summary
              </h3>
            </div>

            <div className="p-6 space-y-4">
              <div className="flex justify-between">
                <span>Sport</span>
                <span className="font-semibold">
                  {selectedSport}
                </span>
              </div>

              <div className="flex justify-between">
                <span>Date</span>
                <span>
                  {selectedDate || "Not Selected"}
                </span>
              </div>

              <div className="flex justify-between">
                <span>Time</span>
                <span>
                  {selectedSlot || "Not Selected"}
                </span>
              </div>

              <div className="flex justify-between">
                <span>Players</span>
                <span>
                  {selectedPlayers || "Not Selected"}
                </span>
              </div>

              <hr />

              <div className="flex justify-between text-lg font-bold">
                <span>Total Amount</span>
                <span className="text-green-600">
                  ₹{currentSport?.price}
                </span>
              </div>

              <div className="bg-green-50 border border-green-200 rounded-xl p-4 mt-6">
                <h4 className="font-semibold text-green-700 mb-2">
                  Cricket Tips
                </h4>

                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Arrive 15 minutes early</li>
                  <li>• Carry valid ID proof</li>
                  <li>• Sports shoes recommended</li>
                  <li>• Free cancellation before 2 hrs</li>
                </ul>
              </div>

              <button className="w-full mt-4 bg-green-600 hover:bg-green-700 text-white py-3 rounded-xl font-semibold">
                Confirm Booking
              </button>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default BookingSection;