import '../styles/globals.css'
import Header from './core/components/header';
import 'bootstrap/dist/css/bootstrap.min.css';

function MyApp({ Component, pageProps }) {
  return (
    <div>
      <Header/>
      <Component {...pageProps} />
    </div>
  )
}

export default MyApp
