import type { DomainResponse } from "../types/domain.types";
import { getDomainInfo } from "../api/getScanning.service";
import HistorySection from "../components/HistorySection";
import DomainResult from "../components/ScanningResult";
import { useMutation } from "@tanstack/react-query";
import DomainForm from "../components/DomainForm";
import AppHeader from "../components/AppHeader";
import { queryClient } from "../main";


const DomainLookup = () => {
  const history =
    queryClient.getQueryData<DomainResponse[]>(["domainHistory"]) || [];

  const { mutate, isPending, isError, error } = useMutation<
    DomainResponse,
    Error,
    string
  >({
    mutationFn: getDomainInfo,
    onSuccess: (data) => {
      queryClient.setQueryData<DomainResponse[]>(
        ["domainHistory"],
        (old = []) => {
          const filtered = old.filter((item) => item.domain !== data.domain);
          return [data, ...filtered];
        },
      );
    },
  });

  const latestScan = history[0];
  const previousScans = history.slice(1);

  return (
    <div className="min-h-screen flex flex-col items-center justify-start bg-gray-100 p-6">
      <AppHeader />
      <DomainForm onSubmit={mutate} isLoading={isPending} />
      {isError && (
        <div className="mt-4 text-red-500 font-medium text-center">
          {error.message}
        </div>
      )}

      {latestScan && (
        <div className="w-full max-w-5xl mt-8 flex flex-col items-center">
          <DomainResult data={latestScan} />
        </div>
      )}

      {previousScans.length > 0 && (
        <HistorySection previousScans={previousScans} />
      )}

      {history.length === 0 && (
        <p className="text-gray-500 mt-5 text-center">No scans yet.</p>
      )}
    </div>
  );
};

export default DomainLookup;
