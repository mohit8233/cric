import React from "react";
import { Users, Award, Clock, Heart } from "lucide-react";

const AboutSection = () => {
  const stats = [
    {
      icon: Users,
      title: "10,000+",
      subtitle: "Happy Players",
      color: "bg-green-100 text-green-600",
    },
    {
      icon: Award,
      title: "500+",
      subtitle: "Tournaments Hosted",
      color: "bg-blue-100 text-blue-600",
    },
    {
      icon: Clock,
      title: "24/7",
      subtitle: "Available",
      color: "bg-orange-100 text-orange-600",
    },
    {
      icon: Heart,
      title: "99%",
      subtitle: "Satisfaction Rate",
      color: "bg-red-100 text-red-600",
    },
  ];

  return (
    <section className="w-full py-16 px-4 bg-gradient-to-b from-white to-green-50" id="about">
      <div className="max-w-6xl mx-auto text-center">

      
        <h2 className="text-4xl md:text-5xl font-bold mb-4">
          About <span className="text-green-600">CRICKPLAYZ</span>
        </h2>

       
        <p className="text-gray-600 max-w-2xl mx-auto mb-12">
          India's premier box cricket destination, where passion meets professionalism
        </p>

     
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={index}
                className="bg-white rounded-2xl shadow-md hover:shadow-xl transition p-6 flex flex-col items-center"
              >
                <div className={`p-4 rounded-full ${item.color}`}>
                  <Icon size={28} />
                </div>

                <h3 className="text-2xl font-bold mt-4">{item.title}</h3>
                <p className="text-gray-500 mt-1">{item.subtitle}</p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default AboutSection;