import React from "react";

interface InfoCardProps {
  title: string;
  icon: React.ReactNode;
  children: React.ReactNode;
}

const InfoCard: React.FC<InfoCardProps> = ({ title, icon, children }) => {
  return (
    <div className="w-80 h-full bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
      <div className="flex items-center gap-3 bg-linear-to-r from-blue-500 to-purple-600 text-white px-6 py-4 rounded-t-2xl">
        <span className="text-2xl">{icon}</span>
        <h2 className="text-xl font-bold">{title}</h2>
      </div>

      <div className="p-6 flex-1 flex flex-col gap-3">{children}</div>
    </div>
  );
};

export default InfoCard;