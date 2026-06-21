import React from "react";
import {
  Wifi,
  Car,
  Coffee,
  Shield,
  Video,
  Users,
  Zap,
  Clock,
} from "lucide-react";

const Facilities = () => {
  const amenities = [
    { icon: Wifi, title: "Free WiFi" },
    { icon: Car, title: "Parking" },
    { icon: Coffee, title: "Cafeteria" },
    { icon: Shield, title: "Security" },
    { icon: Video, title: "Live Streaming" },
    { icon: Users, title: "Lounge Area" },
    { icon: Zap, title: "Power Backup" },
    { icon: Clock, title: "24/7 Access" },
  ];

  return (
    <section
      id="facilities"
      className="py-12 sm:py-16 lg:py-20 bg-slate-50"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
       
        <div className="text-center mb-12 lg:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold">
            World-Class
            <span className="text-green-600">Facilities</span>
          </h2>

          <p className="text-gray-600 mt-3 max-w-2xl mx-auto text-sm sm:text-base">
            Everything you need for the perfect cricket experience.
          </p>
        </div>

        
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center mb-16">
          
          <div>
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSRaE9ylhqk8p2Z0UQuMD0OPc5pwIUir2zQRTxDlq-F&s"
              alt="Ground"
              className="w-full h-64 sm:h-80 lg:h-96 object-cover rounded-2xl shadow-lg"
            />
          </div>

          <div>
            <h3 className="text-2xl sm:text-3xl font-bold mb-6">
              Premium Playing Field
            </h3>

            <div className="grid sm:grid-cols-2 gap-4">
              <div className="flex items-center gap-3">
                <span className="text-green-600">✓</span>
                <span>All Weather Turf</span>
              </div>

              <div className="flex items-center gap-3">
                <span className="text-green-600">✓</span>
                <span>LED Floodlights</span>
              </div>

              <div className="flex items-center gap-3">
                <span className="text-green-600">✓</span>
                <span>Professional Boundaries</span>
              </div>
            </div>
          </div>
        </div>

        
        <div className="mb-16">
          <div className="text-center mb-10">
            <h3 className="text-2xl sm:text-3xl font-bold">
              Equipment Gallery
            </h3>

            <p className="text-gray-600 mt-2">
              Professional cricket equipment available.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            
            <div className="bg-white rounded-2xl overflow-hidden shadow-md">
              <img
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR3FtGRWvLWAKD1s7U-0UsnNs5X7FJxa9eB-A&s"
                alt="Bat"
                className="w-full h-56 object-cover"
              />

              <div className="p-5">
                <h4 className="font-bold text-lg">
                  Cricket Bat
                </h4>

                <p className="text-gray-600 text-sm mt-2">
                  Premium grade cricket bats for professional gameplay.
                </p>
              </div>
            </div>

            <div className="bg-white rounded-2xl overflow-hidden shadow-md">
              <img
                src="https://img.magnific.com/free-vector/stadium-cricket_1284-6362.jpg?semt=ais_hybrid&w=740&q=80"
                alt="Ball"
                className="w-full h-56 object-cover"
              />

              <div className="p-5">
                <h4 className="font-bold text-lg">
                  Cricket Ball
                </h4>

                <p className="text-gray-600 text-sm mt-2">
                  High quality leather balls for matches and practice.
                </p>
              </div>
            </div>

          </div>
        </div>

        {/* Amenities */}
        <div>
          <div className="text-center mb-10">
            <h3 className="text-2xl sm:text-3xl font-bold">
              Additional Amenities
            </h3>

            <p className="text-gray-600 mt-2">
              Everything designed for your comfort.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
            {amenities.map((item, index) => {
              const Icon = item.icon;

              return (
                <div
                  key={index}
                  className="bg-white p-5 rounded-xl shadow hover:shadow-lg transition"
                >
                  <Icon className="w-8 h-8 text-green-600 mb-3" />

                  <h4 className="font-semibold text-sm sm:text-base">
                    {item.title}
                  </h4>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
};

export default Facilities;