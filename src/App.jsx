import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AkiraProvider } from './context/AkiraContext';

// Public Layout & Pages
import PublicLayout from './components/common/PublicLayout';
import HomePage from './pages/public/HomePage';
import FeaturesPage from './pages/public/FeaturesPage';
import PricingPage from './pages/public/PricingPage';
import AboutPage from './pages/public/AboutPage';
import ContactPage from './pages/public/ContactPage';
import FaqPage from './pages/public/FaqPage';
import BlogPage from './pages/public/BlogPage';
import BlogPostPage from './pages/public/BlogPostPage';
import { LoginPage, RegisterPage, ForgotPasswordPage } from './pages/public/AuthPages';
import { TermsPage, PrivacyPage, CookiesPage, AcceptableUsePage, RefundPolicyPage } from './pages/public/LegalPages';

// Dashboard Layout & Pages
import DashboardLayout from './components/dashboard/DashboardLayout';
import OverviewPage from './pages/dashboard/OverviewPage';
import OrdersPage from './pages/dashboard/OrdersPage';
import ProductsPage from './pages/dashboard/ProductsPage';
import CustomersPage from './pages/dashboard/CustomersPage';
import StorefrontManagePage from './pages/dashboard/StorefrontManagePage';
import AntiRetourPage from './pages/dashboard/AntiRetourPage';
import WhatsAppPage from './pages/dashboard/WhatsAppPage';
import CouriersLogisticsPage from './pages/dashboard/CouriersLogisticsPage';
import { ShipmentsPage, ShippingLabelsPage, TrackingPage, CampaignsPage } from './pages/dashboard/LogisticsPages';
import FinancePage from './pages/dashboard/FinancePage';
import TeamPage from './pages/dashboard/TeamPage';
import SettingsPages from './pages/dashboard/SettingsPages';

// 5 Mandatory Core Features (Sections 26 to 30)
import AbandonedRecoveryPage from './pages/dashboard/AbandonedRecoveryPage'; // Feature 1
import WilayaIntelligencePage from './pages/dashboard/WilayaIntelligencePage'; // Feature 2
import InventoryPage from './pages/dashboard/InventoryPage'; // Feature 3
import BillingSubscriptionPage from './pages/dashboard/BillingSubscriptionPage'; // Feature 4
import AiAssistantPage from './pages/dashboard/AiAssistantPage'; // Feature 5
import ReturnsCenterPage from './pages/dashboard/ReturnsCenterPage';
import ConfirmationQueuePage from './pages/dashboard/ConfirmationQueuePage';

// Platform Owner Control Center Layout & Pages (Section 32 & 34)
import AdminLayout from './components/admin/AdminLayout';
import AdminOverviewPage from './pages/admin/AdminOverviewPage';
import AdminMerchantsPage from './pages/admin/AdminMerchantsPage';
import AdminIntegrationsPage from './pages/admin/AdminIntegrationsPage';
import AdminAiCostsPage from './pages/admin/AdminAiCostsPage';
import AdminAuditPage from './pages/admin/AdminAuditPage';

// Customer-Facing Storefront Engine
import StoreLayout from './pages/storefront/StoreLayout';
import StorefrontHome from './pages/storefront/StorefrontHome';
import StorefrontCheckout from './pages/storefront/StorefrontCheckout';
import StorefrontSuccess from './pages/storefront/StorefrontSuccess';

export default function App() {
  return (
    <AkiraProvider>
      <BrowserRouter>
        <Routes>
          
          {/* ========================================================
              A. PUBLIC AKIRA WEBSITE & MARKETING PAGES (Section 25)
          ======================================================== */}
          <Route element={<PublicLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/features" element={<FeaturesPage />} />
            <Route path="/pricing" element={<PricingPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/faq" element={<FaqPage />} />
            <Route path="/blog" element={<BlogPage />} />
            <Route path="/blog/:slug" element={<BlogPostPage />} />
            
            {/* Legal Pages with Section 25.8 Legal Disclaimer */}
            <Route path="/terms" element={<TermsPage />} />
            <Route path="/privacy" element={<PrivacyPage />} />
            <Route path="/cookies" element={<CookiesPage />} />
            <Route path="/acceptable-use" element={<AcceptableUsePage />} />
            <Route path="/refund-policy" element={<RefundPolicyPage />} />
          </Route>

          {/* Authentication Pages */}
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/forgot-password" element={<ForgotPasswordPage />} />

          {/* ========================================================
              B. AUTHENTICATED AKIRA APPLICATION (Section 31)
          ======================================================== */}
          <Route path="/dashboard" element={<DashboardLayout />}>
            <Route index element={<OverviewPage />} />
            <Route path="orders" element={<OrdersPage />} />
            <Route path="confirmation" element={<ConfirmationQueuePage />} />
            <Route path="returns" element={<ReturnsCenterPage />} />
            <Route path="products" element={<ProductsPage />} />
            <Route path="customers" element={<CustomersPage />} />
            <Route path="storefront" element={<StorefrontManagePage />} />
            
            {/* Intelligence Section */}
            <Route path="antiretour" element={<AntiRetourPage />} />
            <Route path="ai" element={<AiAssistantPage />} /> {/* Feature 5 */}
            <Route path="analytics/locations" element={<WilayaIntelligencePage />} /> {/* Feature 2 */}
            <Route path="analytics" element={<WilayaIntelligencePage />} />

            {/* Automation Section */}
            <Route path="whatsapp" element={<WhatsAppPage />} />
            <Route path="marketing/recovery" element={<AbandonedRecoveryPage />} /> {/* Feature 1 */}
            <Route path="campaigns" element={<CampaignsPage />} />

            {/* Logistics Section */}
            <Route path="inventory" element={<InventoryPage />} /> {/* Feature 3 */}
            <Route path="shipments" element={<ShipmentsPage />} />
            <Route path="couriers" element={<CouriersLogisticsPage />} />
            <Route path="labels" element={<ShippingLabelsPage />} />
            <Route path="tracking" element={<TrackingPage />} />

            {/* Business Section */}
            <Route path="finance" element={<FinancePage />} />
            <Route path="billing" element={<BillingSubscriptionPage />} /> {/* Feature 4 */}
            <Route path="subscription" element={<BillingSubscriptionPage />} />
            <Route path="team" element={<TeamPage />} />

            {/* Settings Section */}
            <Route path="settings" element={<SettingsPages />} />
            <Route path="settings/:section" element={<SettingsPages />} />
          </Route>

          {/* ========================================================
              C. PLATFORM OWNER CONTROL CENTER (Section 32 & 34)
          ======================================================== */}
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<AdminOverviewPage />} />
            <Route path="merchants" element={<AdminMerchantsPage />} />
            <Route path="revenue" element={<AdminOverviewPage />} />
            <Route path="subscriptions" element={<AdminOverviewPage />} />
            <Route path="integrations" element={<AdminIntegrationsPage />} />
            <Route path="ai" element={<AdminAiCostsPage />} />
            <Route path="audit" element={<AdminAuditPage />} />
          </Route>

          {/* ========================================================
              D. CUSTOMER-FACING STOREFRONT ENGINE (Section 35)
          ======================================================== */}
          <Route path="/store/:storeSlug" element={<StoreLayout />}>
            <Route index element={<StorefrontHome />} />
            <Route path="checkout" element={<StorefrontCheckout />} />
            <Route path="order-success/:orderId" element={<StorefrontSuccess />} />
          </Route>

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />

        </Routes>
      </BrowserRouter>
    </AkiraProvider>
  );
}

