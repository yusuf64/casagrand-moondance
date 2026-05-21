import { Suspense } from "react";
import "./globals.css";
import { Montserrat } from "next/font/google";
import Script from "next/script";
import { LeadFormProvider } from "./components/LeadFormContext";
import UTMTracker from "./components/UTMTracker";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
});

export const metadata = {
  title: "Casagrand Moondance | Premium Apartments Off Mysore Road, Bengaluru",
  description:
    "Explore Casagrand Moondance, a premium residential community at Off Mysore Road, 10mins from RR nagar, Bengaluru with luxury homes, world-class amenities, clubhouse, pricing, gallery and location details.",
  icons: {
    icon: "/image-removebg-preview.png",
    apple: "/image-removebg-preview.png",
  },
};

const GTM_ID = "GTM-58TBLPG3";

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={montserrat.variable}>
      <body className="font-sans antialiased">
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        <LeadFormProvider>
          <Suspense fallback={null}>
            <UTMTracker />
          </Suspense>
          {children}
        </LeadFormProvider>
        <Script
          id="google-tag-manager"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${GTM_ID}');`,
          }}
        />
      </body>
    </html>
  );
}
