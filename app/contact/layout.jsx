export const metadata = {
  title: "Contact",
  description:
    "Contactez Mysoft pour discuter d’un projet, d’une solution ou d’une demande de démonstration.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contactez Mysoft",
    description:
      "Contactez Mysoft pour discuter d’un projet, d’une solution ou d’une demande de démonstration.",
    url: "https://www.mysoft-inc.com/contact",
    siteName: "Mysoft",
    locale: "fr_CD",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Contactez Mysoft",
    description:
      "Discutons de votre projet, d’une solution ou d’une demande de démonstration.",
  },
};

export default function ContactLayout({ children }) {
  return children;
}
