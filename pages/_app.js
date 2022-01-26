import '../styles/globals.css';
import Header from './core/components/header';
import 'bootstrap/dist/css/bootstrap.min.css';
import Footer from './core/components/footer';

function MyApp({ Component, pageProps }) {
  return (
    <div>
      <Header />
      <Component {...pageProps} />
      <Footer />
    </div>
  );
}

export default MyApp;
