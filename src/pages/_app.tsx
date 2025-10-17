import type { AppProps } from 'next/app'
import '../styles/global.darkfuturistic.css'
import FuturisticEffects from '../../components/FuturisticEffects'

export default function App({ Component, pageProps }: AppProps) {
  return (
    <>
      <div className="bg-parallax" aria-hidden="true"></div>
      <Component {...pageProps} />
      <FuturisticEffects />
    </>
  )
}
