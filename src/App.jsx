import { Routes, Route } from "react-router";
import Layout from "./components/layout/Layout";
import Dashboard from "./pages/Dashboard";
import Orders from "./pages/Orders";
import Emission from "./pages/Emission";
import CO2Avoided from "./pages/CO2Avoided";
import Reports from "./pages/Reports";
import Vendors from "./pages/Vendors";
import Settings from "./pages/Settings";
// import NotFound from "./pages/NotFound";
function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/orders" element={<Orders />} />
        <Route path="/emission" element={<Emission />} />
        <Route path="/co2-avoided" element={<CO2Avoided />} />
        <Route path="/reports" element={<Reports />} />
        <Route path="/vendors" element={<Vendors />} />
        <Route path="/settings" element={<Settings />} />
        {/* <Route path="*" element={<NotFound />} /> */}
      </Routes>
    </Layout>
  );
}

export default App;
