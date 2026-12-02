import BigMarquee from "./_components/site/BigMarquee";
import CTA from "./_components/site/CTA";
import Footer from "./_components/site/Footer";
import Navbar from "./_components/site/Navbar";

export default function FrontendLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">{children}</main>
      {/* <CTA /> */}
      <BigMarquee />
      <Footer />
    </div>
  );
}
