import { useState } from "react";
import { FaSearch } from "react-icons/fa";

interface Props {
  onSubmit: (domain: string) => void;
  isLoading: boolean;
}

const DomainForm = ({ onSubmit, isLoading }: Props) => {
  const [domain, setDomain] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!domain.trim()) return;
    onSubmit(domain);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="mt-10 flex flex-col md:flex-row items-center justify-center gap-4 w-full"
    >
      <div className="relative w-80">
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
          <FaSearch />
        </span>
        <input
          type="text"
          placeholder="example.com"
          value={domain}
          onChange={(e) => setDomain(e.target.value)}
          className="
            w-full 
            pl-10 pr-4 py-3 
            rounded-2xl 
            border border-gray-300 
            focus:outline-none 
            focus:ring-2 focus:ring-blue-400 
            focus:border-transparent 
            shadow-md 
            transition-all duration-300 
            placeholder-gray-400
          "
        />
      </div>
      <button
        type="submit"
        disabled={isLoading}
        className={`
          bg-linear-to-br from-blue-500 to-purple-600
          text-white
          px-6 py-3
          rounded-2xl
          shadow-lg shadow-blue-500/30
          hover:from-blue-600 hover:to-purple-700
          disabled:opacity-50
          disabled:cursor-not-allowed
          transition-all duration-200
          active:scale-95
          font-semibold
        `}
      >
        {isLoading ? "Searching..." : "Search"}
      </button>
    </form>
  );
};

export default DomainForm;
