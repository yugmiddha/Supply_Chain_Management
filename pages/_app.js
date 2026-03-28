import { TrackingProvider } from "../context/TrackingContext";

export default function App({ Component, pageProps }) {
  return (
    <TrackingProvider>
      <Component {...pageProps} />
    </TrackingProvider>
  );
}
