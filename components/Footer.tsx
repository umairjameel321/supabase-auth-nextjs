import { createClient } from "@/utils/supabase/server";
import React from "react";

const Footer = async () => {
  const supabase = createClient();
  // const {
  //   data: { user },
  // } = await (await supabase).auth.getUser();

  return (
    <footer className="pt-5 pb-4 bg-light border-top">
      <div className="container">
        <div className="row gy-4">
          {/* Company Info */}
          <div className="col-12 col-md-6 col-lg-4">
            <div className="footer-logo mb-3">
              <a href="/">
                <img src="/assets/img/logo.svg" className="img-fluid mb-2" alt="Logo" />
              </a>
            </div>
            <ul className="list-unstyled text-muted small">
              <li>
                <strong>Address:</strong> 2659 Autostrad St, London, UK
              </li>
              <li>
                <strong>Message:</strong>{" "}
                <a href="mailto:info@example.com" className="text-decoration-none">
                  info@example.com
                </a>
              </li>
              <li>
                <strong>Phone:</strong>{" "}
                <a href="tel:2151234567" className="text-decoration-none">
                  215-123-4567
                </a>
              </li>
              <li>
                <strong>Open:</strong> Mon - Fri / 9:00 AM - 6:00 PM
              </li>
            </ul>
          </div>

          {/* Services */}
          <div className="col-6 col-md-6 col-lg-2">
            <h5 className="text-dark fw-bold mb-3">Our Services</h5>
            <ul className="list-unstyled small text-muted">
              <li><a href="#">Accounting</a></li>
              <li><a href="#">Teachers</a></li>
              <li><a href="#">Customer Service</a></li>
              <li><a href="#">Digital Marketing</a></li>
              <li><a href="#">Web & Software Dev</a></li>
              <li><a href="#">Science & Analytics</a></li>
            </ul>
          </div>

          {/* Useful Links */}
          <div className="col-6 col-md-6 col-lg-2">
            <h5 className="text-dark fw-bold mb-3">Useful Links</h5>
            <ul className="list-unstyled small text-muted">
              <li><a href="#">Privacy Policy</a></li>
              <li><a href="#">Terms & Conditions</a></li>
              <li><a href="#">Jobs</a></li>
              <li><a href="#">Candidates</a></li>
              <li><a href="#">Blog</a></li>
              <li><a href="#">Contact</a></li>
            </ul>
          </div>

          {/* For Employers */}
          <div className="col-12 col-lg-4">
            <h5 className="text-dark fw-bold mb-3">For Employers</h5>
            <p className="text-muted small mb-3">Looking to hire? Post your jobs and find the best candidates.</p>
            <div className="d-flex gap-2">
              <a href="/company/companyRegister" className="btn btn-primary">
                <i className="bx bx-briefcase me-2"></i>
                Company Register
              </a>
              <a href="/company/companyLogin" className="btn btn-outline-primary">
                <i className="bx bx-log-in me-2"></i>
                Company Login
              </a>
            </div>



            <div className="mt-3">
              <small className="text-muted">Join 8,000+ employers already using RecruiterApp</small>
            </div>
          </div>
        </div>

        <div className="text-center pt-4 mt-4 border-top text-muted small">
          &copy; {new Date().getFullYear()} Your Company. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;