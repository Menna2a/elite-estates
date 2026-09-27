import { Outlet } from 'react-router-dom';
import Header from './Header.jsx';
import Footer from './Footer.jsx';
import BackToTop from './BackToTop.jsx';
import MobileCTA from './MobileCTA.jsx';
import ScrollToHash from './ScrollToHash.jsx';

export default function Layout() {
  return (
    <>
      <ScrollToHash />
      <Header />
      <Outlet />
      <Footer />
      <BackToTop />
      <MobileCTA />
    </>
  );
}
