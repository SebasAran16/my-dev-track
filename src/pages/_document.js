import { Html, Head, Main, NextScript } from "next/document";

// Flags JS support before first paint so scroll-reveal styles only hide
// content when the script that reveals it is going to run.
const JS_FLAG = "document.documentElement.classList.add('js')";

export default function Document() {
  return (
    <Html>
      <Head>
        <script dangerouslySetInnerHTML={{ __html: JS_FLAG }} />
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <link rel="icon" type="image/png" href="/favicon.png" />
        <link rel="apple-touch-icon" href="/favicon-192.png" />
        <meta name="theme-color" content="#0a0a0a" />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
