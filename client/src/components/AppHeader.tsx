import { FaGlobe} from "react-icons/fa";

const AppHeader: React.FC = () => {
  return (
    <header className="w-full flex flex-col items-center py-8 bg-linear-to-r from-blue-500 to-purple-600 text-white shadow-md rounded-b-2xl">
      <div className="flex items-center gap-4">
        <FaGlobe className="text-4xl animate-spin-slow" />
        <h1 className="text-4xl font-extrabold tracking-tight">
          Domain Explorer
        </h1>
      </div>
      <p className="mt-2 text-lg font-medium text-white/90">
        Scan, analyze, and discover web domains
      </p>
    </header>
  );
};

export default AppHeader;