import React from "react";
import { FaServer, FaLock, FaCloud, FaReact } from "react-icons/fa";
import { SiAmazon, SiContentful, SiGithubpages } from "react-icons/si";
import InfoCard from "./InfoCard";

interface TechnologiesCardProps {
  technologies: string[];
}

// Categorized technology icons
const techIcons: Record<string, React.JSX.Element> = {
  "Amazon S3": <SiAmazon className="text-orange-500" />,
  "Amazon Web Services": <SiAmazon className="text-orange-500" />,
  Cloudflare: <FaCloud className="text-blue-400" />,

  "GitHub Pages": <SiGithubpages className="text-gray-700" />,
  Contentful: <SiContentful className="text-purple-500" />,

  React: <FaReact className="text-cyan-500" />,

  HSTS: <FaLock className="text-red-500" />,
  "Cloudflare Bot Management": <FaLock className="text-gray-500" />,

  default: <FaServer className="text-gray-400" />,
};

const TechnologiesCard: React.FC<TechnologiesCardProps> = ({
  technologies,
}) => {
  if (technologies.length === 0) return null;

  return (
    <InfoCard title="Technologies" icon={<FaServer />}>
      <div className="flex flex-wrap gap-4">
        {technologies.map((tech, idx) => (
          <div
            key={idx}
            className="flex items-center gap-2 bg-gray-100 px-3 py-1 rounded-full shadow-sm"
          >
            {techIcons[tech] || techIcons.default}
            <span>{tech}</span>
          </div>
        ))}
      </div>
    </InfoCard>
  );
};

export default TechnologiesCard;
