export interface DomainResponse {
  domain: string;
  related_ips: string[];
  webpage_title: string;
  status_code: number;
  webserver: string;
  cnames: string[];
  technologies: string[];
}
