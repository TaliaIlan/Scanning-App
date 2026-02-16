import { Route, Routes } from "react-router-dom";
import DomainLookup from "../pages/DomainLookup";

const Router = () => {
  return (
    <Routes>
      <Route key={"scanning"} path="/" element={<DomainLookup />} />
    </Routes>
  );
};
export default Router;
