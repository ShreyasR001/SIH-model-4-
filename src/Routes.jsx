import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "components/ScrollToTop";
import ErrorBoundary from "components/ErrorBoundary";
import NotFound from "pages/NotFound";
import AyushTermSearch from './pages/ayush-term-search';
import PatientManagement from './pages/patient-management';
import PatientRegistration from './pages/patient-registration';
import Dashboard from './pages/dashboard';
import DiagnosisEntry from './pages/diagnosis-entry';
import MappingHistory from './pages/mapping-history';

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
      <ScrollToTop />
      <RouterRoutes>
        {/* Define your route here */}
        <Route path="/" element={<AyushTermSearch />} />
        <Route path="/ayush-term-search" element={<AyushTermSearch />} />
        <Route path="/patient-management" element={<PatientManagement />} />
        <Route path="/patient-registration" element={<PatientRegistration />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/diagnosis-entry" element={<DiagnosisEntry />} />
        <Route path="/mapping-history" element={<MappingHistory />} />
        <Route path="*" element={<NotFound />} />
      </RouterRoutes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;
