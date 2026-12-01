import { ThemeProvider } from "next-themes";
import Script from "next/script";
import "../css/tailwind.css";

function MyApp({ Component, pageProps }) {
  return (
    <ThemeProvider attribute="class">
      <Component {...pageProps} />
      {/* AI voice assistant (LiveKit). Rendered only when the voice host is configured. */}
      {process.env.NEXT_PUBLIC_VOICE_HOST && (
        <Script
          src={`${process.env.NEXT_PUBLIC_VOICE_HOST}/widget.js`}
          data-tenant="techarima"
          strategy="afterInteractive"
        />
      )}
    </ThemeProvider>
  );
}

export default MyApp;
