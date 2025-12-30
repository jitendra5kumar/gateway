import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Login from './pages/Login';
import Signup from './pages/Signup';

import Dashboard from './pages/Dashboard';
import RechargeModule from './components/dashboard/RechargeModule';
import WithdrawModule from './components/dashboard/WithdrawModule';
import WalletModule from './components/dashboard/WalletModule';
import BankManagement from './components/dashboard/BankManagement';
import SettingsModule from './components/dashboard/SettingsModule';
import DashboardOverview from './components/dashboard/DashboardOverview';

import Checkout from './pages/Checkout';
import AdminDashboard from './pages/AdminDashboard';
import DeveloperSettings from './pages/DeveloperSettings';
import AdminOverview from './pages/AdminOverview'; // Assuming AdminOverview is a new page component
import AdminRechargeModule from './components/dashboard/AdminRechargeModule';
import HostedPayment from './pages/HostedPayment';

function App() {
  return (
    <Router>
      <AuthProvider>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/dashboard" element={<Dashboard />}>
            <Route index element={<DashboardOverview />} />
            <Route path="recharges" element={<RechargeModule />} />
            <Route path="withdrawals" element={<WithdrawModule />} />
            <Route path="wallet" element={<WalletModule />} />
            <Route path="banks" element={<BankManagement />} />
            <Route path="settings" element={<SettingsModule />} />
          </Route>
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/admin" element={<AdminDashboard />}>
            <Route index element={<Navigate to="overview" />} />
            <Route path="overview" element={<AdminOverview />} /> {/* Need to rename current AdminDashboard content to AdminOverview */}
            <Route path="recharges" element={<AdminRechargeModule />} />
          </Route>
          <Route path="/developer" element={<DeveloperSettings />} />
          <Route path="/pay/:orderId" element={<HostedPayment />} />
          <Route path="/" element={<Navigate to="/dashboard" />} />
        </Routes>
      </AuthProvider>
    </Router>
  );
}

export default App;
