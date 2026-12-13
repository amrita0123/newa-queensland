import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { CommunityProvider, useCommunity } from './context/CommunityContext';
import { AboutPage } from './pages/AboutPage';
import { AccountPage } from './pages/AccountPage';
import { ClassesPage } from './pages/ClassesPage';
import { ContactPage } from './pages/ContactPage';
import { EventsPage } from './pages/EventsPage';
import { FeedbackPage } from './pages/FeedbackPage';
import { GalleryPage } from './pages/GalleryPage';
import { HomePage } from './pages/HomePage';
import { LegalPage } from './pages/LegalPage';
import { MembershipPage } from './pages/MembershipPage';
import { SupportPage } from './pages/SupportPage';

function AppShell() {
  const { route } = useCommunity();

  const renderPage = () => {
    switch (route) {
      case '/about':
        return <AboutPage />;
      case '/events':
        return <EventsPage />;
      case '/classes':
        return <ClassesPage />;
      case '/gallery':
        return <GalleryPage />;
      case '/membership':
        return <MembershipPage />;
      case '/support':
        return <SupportPage />;
      case '/feedback':
        return <FeedbackPage />;
      case '/contact':
        return <ContactPage />;
      case '/sign-in':
      case '/account':
        return <AccountPage />;
      case '/privacy':
        return <LegalPage type="privacy" />;
      case '/terms':
        return <LegalPage type="terms" />;
      case '/':
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F6F2] text-[#16181D]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:bg-[#16181D] focus:text-white focus:rounded-md"
      >
        Skip to main content
      </a>
      <Navbar />
      <main id="main-content" className="flex-1">
        {renderPage()}
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <CommunityProvider>
      <AppShell />
    </CommunityProvider>
  );
}
