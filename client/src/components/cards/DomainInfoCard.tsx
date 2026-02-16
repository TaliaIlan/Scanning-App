import InfoCard from "./InfoCard";
import { FaGlobe } from "react-icons/fa";
import type { DomainResponse } from "../../types/domain.types";

interface DomainCardProps {
  data: DomainResponse;
}

const DomainInfoCard = ({ data }: DomainCardProps) => {
  return (
    <InfoCard title={"Domain Info"} icon={<FaGlobe />}>
      <p>
        <strong>Domain:</strong> {data.domain}
      </p>
      <p>
        <strong>Webpage Title:</strong> {data.webpage_title}
      </p>
      <p>
        <strong>Status Code:</strong> {data.status_code}
      </p>
      <p>
        <strong>Web Server:</strong> {data.webserver}
      </p>
    </InfoCard>
  );
};

export default DomainInfoCard;
