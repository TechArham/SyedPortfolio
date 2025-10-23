import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "Syed Delwar Hussain | Experienced Projec",
  description:
    "Manager & Web Developer in USA | Specializing in Web & Software Development in New York City and Albany. Expertise in IT Coordination, Agile Project Management, and Digital Solutions",

  openGraph: {
    title: "Syed Delwar Hussain | Experienced Projec",
    description:
      "Manager & Web Developer in USA | Specializing in Web & Software Development in New York City and Albany. Expertise in IT Coordination, Agile Project Management, and Digital Solutions",
    url: "https://syeddhussain.com/",
    siteName: "Syeddhussain",
    images: [
      {
        url: "https://syeddhussain.com/og.png", // Must be an absolute URL
        width: 800,
        height: 600,
      },
      {
        url: "https://syeddhussain.com/og.png", // Must be an absolute URL
        width: 1800,
        height: 1600,
        alt: "My custom alt",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    handle: "@syeddhussain",
    site: "@syeddhussain",
    cardType: "summary_large_image",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
