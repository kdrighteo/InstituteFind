import { Outlet, useNavigation, useLocation } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AnimatePresence } from 'framer-motion';
import Layout from './components/layout/Layout';
import PageTransition from './components/navigation/PageTransition';
import ScrollToTop from './components/navigation/ScrollToTop';

function App() {
  const navigation = useNavigation();
  const location = useLocation();
  
  return (
    <div className="min-h-screen">
      <ScrollToTop smooth={true}>
        <Layout>
          <AnimatePresence mode="wait" initial={false}>
            <PageTransition key={location.pathname}>
              <div 
                className={`transition-opacity duration-200 ${
                  navigation.state === 'loading' ? 'opacity-70' : 'opacity-100'
                }`}
              >
                <Outlet />
              </div>
            </PageTransition>
          </AnimatePresence>
        </Layout>
      </ScrollToTop>
      
      <Toaster 
        position="bottom-right"
        toastOptions={{
          duration: 4000,
          style: {
            background: '#1f2937',
            color: '#f9fafb',
          },
        }}
      />
    </div>
  );
}

export default App;
