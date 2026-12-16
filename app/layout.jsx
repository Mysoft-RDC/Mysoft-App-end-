import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ConvexClientProvider from "@/components/ConvexClientProvider";
import CookieConsent from "@/components/CookieConsent";
export const metadata = {
  metadataBase: new URL("https://www.mysoft-inc.com"),

  title: {
    default: "Mysoft — Solutions technologiques",
    template: "%s | Mysoft",
  },

  
  icons: { 
    icon: "/LOGO FINGER.png",
    shortcut: "/LOGO FINGER.png",
    apple:"/LOGO FINGER.png",
  },
  
  verification:{  google : "vSK0dufzwwxTStjj8LWb75Epb0US64eZ3BUTzb22iG0" ,
                  other : "F4A7431F8CB956F8EEF4F419017ECCA6" ,},
  
  description:
    "Mysoft est une startup technologique basée à Kinshasa, en RDC, qui conçoit des solutions et services numériques.",

  keywords: [
    "Mysoft",
    "startup technologique",
    "RDC",
    "Kinshasa",
    "solutions numériques",
    "développement web",
    "développement mobile",
    "SaaS",
    "intelligence artificielle",
    "transformation numérique",
  ],

  authors: [{ name: "Mysoft" }],
  creator: "Mysoft",
  publisher: "Mysoft",

  openGraph: {
    title: "Mysoft — Solutions technologiques",
    description:
      "Nous concevons des solutions technologiques pour accélérer la transformation numérique.",
    url: "https://www.mysoft-inc.com",
    siteName: "Mysoft",
    locale: "fr_CD",
    type: "website",
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body>
         <ConvexClientProvider >
         <Navbar />

         <main className="min-h-screen pt-20">
           {children}
         </main>

          <Footer />
          <CookieConsent />
         </ConvexClientProvider >
      </body>
    </html>
  );
}
