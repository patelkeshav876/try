import React, { Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import Nav from './components/Nav';
import ThemeEditor from './components/ThemeEditor';

// Lazy load all page components
const Landing = React.lazy(() => import('./pages/Landing'));
const Login = React.lazy(() => import('./pages/Login'));
const Register = React.lazy(() => import('./pages/Register'));
const AdminDashboard = React.lazy(() => import('./pages/AdminDashboard'));
const UserDashboard = React.lazy(() => import('./pages/UserDashboard'));
const Inward = React.lazy(() => import('./pages/Inward'));
const Outward = React.lazy(() => import('./pages/Outward'));
const Orders = React.lazy(() => import('./pages/Orders'));
const Packaging = React.lazy(() => import('./pages/Packaging'));
const Reports = React.lazy(() => import('./pages/Reports'));
const Users = React.lazy(() => import('./pages/Users'));
const Dashboard = React.lazy(() => import('./pages/Dashboard'));
const Items = React.lazy(() => import('./pages/Items'));
const Vendors = React.lazy(() => import('./pages/Vendors'));
const VendorsNew = React.lazy(() => import('./pages/VendorsNew'));
const OrganizationSetup = React.lazy(() => import('./pages/OrganizationSetup'));
const InwardEntryScanner = React.lazy(() => import('./InwardEntryScanner'));
const UserAccountPanel = React.lazy(() => import('./components/UserAccountPanel'));
const WelcomeDashboard = React.lazy(() => import('./pages/WelcomeDashboard'));



export default function App() {
  return (
    <div className="min-h-screen bg-gray-50">
       
      <Nav />
      <Suspense fallback={<div className="flex items-center justify-center min-h-screen"><div className="text-xl">Loading...</div></div>}>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/dashboard" element={<UserDashboard />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/inward" element={<Inward />} />
          <Route path="/outward" element={<Outward />} />
          <Route path="/orders" element={<Orders />} />
          <Route path="/vendors" element={<Vendors />} />
          <Route path="/vendors/new" element={<VendorsNew />} />
          <Route path="/packaging" element={<Packaging />} />
          <Route path="/reports" element={<Reports />} />
          <Route path="/users" element={<Users />} />
          
          <Route path="/items" element={<Items />} />
          <Route path="/account" element={<UserAccountPanel />} />
          
          <Route path="/organization-setup" element={<OrganizationSetup />} />
          
        </Routes>
      </Suspense>
      <ThemeEditor />
    </div>
  );
}
