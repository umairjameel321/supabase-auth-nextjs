import Footer from "@/components/Footer";
import CompanyNavbar from "@/components/nav/CompanyNavbar";

export default function CompanyLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="company-layout">
      <CompanyNavbar />
      <main>{children}</main>
      <Footer />
    </div>
  );
}
