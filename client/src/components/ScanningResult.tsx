import type { DomainResponse } from "../types/domain.types";
import { FaGlobe, FaNetworkWired } from "react-icons/fa";
import InfoCard from "./cards/InfoCard";
import DomainInfoCard from "./cards/DomainInfoCard";
import TechnologiesCard from "./cards/TechnologiesCard";

interface Props {
  data: DomainResponse;
}

const DomainResult: React.FC<Props> = ({ data }) => {
  return (
    <div className="mt-6 flex gap-6 overflow-x-auto">
      <DomainInfoCard data={data}/>

      {data.related_ips.length > 0 && (
        <InfoCard title="Related IPs" icon={<FaNetworkWired />}>
          <ul className="list-disc list-inside ml-4">
            {data.related_ips.map((ip, idx) => (
              <li key={idx}>{ip}</li>
            ))}
          </ul>
        </InfoCard>
      )}

      {data.cnames.length > 0 && (
        <InfoCard title="CNAMEs" icon={<FaGlobe />}>
          <ul className="list-disc list-inside ml-4">
            {data.cnames.map((cname, idx) => (
              <li key={idx}>{cname}</li>
            ))}
          </ul>
        </InfoCard>
      )}

      <TechnologiesCard technologies={data.technologies} />
    </div>
  );
};

export default DomainResult;
