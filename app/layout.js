import "../styles/globals.css";
import Header from "../compnents/header";
import Footer from "../compnents/footer";

export const metadata = {
  title: "Fest2K25",
  description: "College Fest - Tech, Culture & Management Events",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-gray-900 text-white min-h-screen flex flex-col">
        <Header />
        <main className="flex-grow">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
