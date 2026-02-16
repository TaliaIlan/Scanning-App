import { useState } from "react";
import { FaHistory, FaChevronDown } from "react-icons/fa";
import DomainResult from "../components/ScanningResult";

interface HistorySectionProps {
  previousScans: any[];
}

const HistorySection: React.FC<HistorySectionProps> = ({ previousScans }) => {
  const [isOpen, setIsOpen] = useState(false);

  if (previousScans.length === 0) return null;

  return (
    <div className="w-full max-w-5xl mt-10 flex flex-col items-center">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center justify-between w-full bg-white text-gray-800 font-semibold text-lg rounded-lg shadow-sm px-6 py-3 gap-3 hover:shadow-md transition-all focus:outline-none"
      >
        <div className="flex items-center gap-2">
          <FaHistory className="text-gray-600" />
          <span>History</span>
        </div>
        <FaChevronDown
          className={`transition-transform duration-300 ${
            isOpen ? "rotate-180" : "rotate-0"
          }`}
        />
      </button>

      {isOpen && (
        <div className="flex flex-col gap-6 items-center w-full mt-4">
          {previousScans.map((item, index) => (
            <DomainResult key={index} data={item} />
          ))}
        </div>
      )}
    </div>
  );
};

export default HistorySection;
