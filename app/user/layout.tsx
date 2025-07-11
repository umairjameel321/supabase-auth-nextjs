import Footer from "@/components/Footer";
import UserNavbar from "@/components/nav/CompanyNavbar";

export default function CompanyLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="company-layout">
      <UserNavbar />
      <main>{children}</main>
      <Footer />
    </div>
  );
}
