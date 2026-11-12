import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AkiraProvider } from './context/AkiraContext';

// Public Layout & Pages
import PublicLayout from './components/common/PublicLayout';
import HomePage from './pages/public/HomePage';
const FeaturesPage = lazy(() => import('./pages/public/FeaturesPage'));
const PricingPage = lazy(() => import('./pages/public/PricingPage'));
const AboutPage = lazy(() => import('./pages/public/AboutPage'));
const ContactPage = lazy(() => import('./pages/public/ContactPage'));
const FaqPage = lazy(() => import('./pages/public/FaqPage'));
const BlogPage = lazy(() => import('./pages/public/BlogPage'));
const BlogPostPage = lazy(() => import('./pages/public/BlogPostPage'));
const LoginPage = lazy(() => import('./pages/public/AuthPages').then((m) => ({ default: m.LoginPage })));
const RegisterPage = lazy(() => import('./pages/public/AuthPages').then((m) => ({ default: m.RegisterPage })));
const ForgotPasswordPage = lazy(() => import('./pages/public/AuthPages').then((m) => ({ default: m.ForgotPasswordPage })));
const ResetPasswordPage = lazy(() => import('./pages/public/AuthPages').then((m) => ({ default: m.ResetPasswordPage })));
const TermsPage = lazy(() => import('./pages/public/LegalPages').then((m) => ({ default: m.TermsPage })));
const PrivacyPage = lazy(() => import('./pages/public/LegalPages').then((m) => ({ default: m.PrivacyPage })));
const CookiesPage = lazy(() => import('./pages/public/LegalPages').then((m) => ({ default: m.CookiesPage })));
const AcceptableUsePage = lazy(() => import('./pages/public/LegalPages').then((m) => ({ default: m.AcceptableUsePage })));
const RefundPolicyPage = lazy(() => import('./pages/public/LegalPages').then((m) => ({ default: m.RefundPolicyPage })));

// Dashboard Layout & Pages
const DashboardLayout = lazy(() => import('./components/dashboard/DashboardLayout'));
const OverviewPage = lazy(() => import('./pages/dashboard/OverviewPage'));
const OrdersPage = lazy(() => import('./pages/dashboard/OrdersPage'));
const ProductsPage = lazy(() => import('./pages/dashboard/ProductsPage'));
const CustomersPage = lazy(() => import('./pages/dashboard/CustomersPage'));
const StorefrontManagePage = lazy(() => import('./pages/dashboard/StorefrontManagePage'));
const AntiRetourPage = lazy(() => import('./pages/dashboard/AntiRetourPage'));
const WhatsAppPage = lazy(() => import('./pages/dashboard/WhatsAppPage'));
const CouriersLogisticsPage = lazy(() => import('./pages/dashboard/CouriersLogisticsPage'));
const ShipmentsPage = lazy(() => import('./pages/dashboard/LogisticsPages').then((m) => ({ default: m.ShipmentsPage })));
const ShippingLabelsPage = lazy(() => import('./pages/dashboard/LogisticsPages').then((m) => ({ default: m.ShippingLabelsPage })));
const TrackingPage = lazy(() => import('./pages/dashboard/LogisticsPages').then((m) => ({ default: m.TrackingPage })));
const CampaignsPage = lazy(() => import('./pages/dashboard/LogisticsPages').then((m) => ({ default: m.CampaignsPage })));
const FinancePage = lazy(() => import('./pages/dashboard/FinancePage'));
const TeamPage = lazy(() => import('./pages/dashboard/TeamPage'));
const SettingsPages = lazy(() => import('./pages/dashboard/SettingsPages'));

// 5 Mandatory Core Features (Sections 26 to 30)
const AbandonedRecoveryPage = lazy(() => import('./pages/dashboard/AbandonedRecoveryPage'));
const WilayaIntelligencePage = lazy(() => import('./pages/dashboard/WilayaIntelligencePage'));
const InventoryPage = lazy(() => import('./pages/dashboard/InventoryPage'));
const BillingSubscriptionPage = lazy(() => import('./pages/dashboard/BillingSubscriptionPage'));
const AiAssistantPage = lazy(() => import('./pages/dashboard/AiAssistantPage'));
const ReturnsCenterPage = lazy(() => import('./pages/dashboard/ReturnsCenterPage'));
const ConfirmationQueuePage = lazy(() => import('./pages/dashboard/ConfirmationQueuePage'));

// Platform Owner Control Center Layout & Pages (Section 32 & 34)
const AdminLayout = lazy(() => import('./components/admin/AdminLayout'));
const AdminOverviewPage = lazy(() => import('./pages/admin/AdminOverviewPage'));
const AdminMerchantsPage = lazy(() => import('./pages/admin/AdminMerchantsPage'));
const AdminIntegrationsPage = lazy(() => import('./pages/admin/AdminIntegrationsPage'));
const AdminAiCostsPage = lazy(() => import('./pages/admin/AdminAiCostsPage'));
const AdminAuditPage = lazy(() => import('./pages/admin/AdminAuditPage'));

// Customer-Facing Storefront Engine
const StoreLayout = lazy(() => import('./pages/storefront/StoreLayout'));
const StorefrontHome = lazy(() => import('./pages/storefront/StorefrontHome'));
const StorefrontCheckout = lazy(() => import('./pages/storefront/StorefrontCheckout'));
const StorefrontSuccess = lazy(() => import('./pages/storefront/StorefrontSuccess'));

export default function App() {
  return (
    <AkiraProvider>
      <BrowserRouter>
        <Suspense fallback={<div className="route-wait" aria-busy="true" />}>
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
          <Route path="/reset-password" element={<ResetPasswordPage />} />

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
        </Suspense>
      </BrowserRouter>
    </AkiraProvider>
  );
}

