import { Outlet } from "react-router-dom";
import NavbarBoxLinks from "@/components/navbars/NavbarBoxLinks";
import FooterLimeWordmark from "@/components/sections/footer/FooterLimeWordmark";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="default" data-card="default" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarBoxLinks
          brand="Wigan Carpets & Flooring"
          navItems={[
            {
              name: "Services",
              href: "#services"
            },
            {
              name: "Gallery",
              href: "#gallery"
            },
            {
              name: "About Us",
              href: "#about"
            },
            {
              name: "FAQ",
              href: "#faq"
            }
          ]}
          primaryButton={{
            text: "Get a Free Quote",
            href: "#contact"
          }}
          introDelay={1.7}
        />
      </header>
      <main className="flex-grow" data-button="default" data-card="default" data-pattern="none">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" id="footer" data-section="footer">
        <FooterLimeWordmark
          description="Ready to transform your floors? Send us an inquiry today and let's get started on your home improvement project."
          primaryButton={{
            text: "Send Inquiry",
            href: "#contact"
          }}
          columns={[
            {
              title: "Navigation",
              links: [
                {
                  text: "Home",
                  href: "#hero"
                },
                {
                  text: "Flooring Gallery",
                  href: "#gallery"
                },
                {
                  text: "About Us",
                  href: "#about"
                },
                {
                  text: "Our Services",
                  href: "#services"
                },
                {
                  text: "Testimonials",
                  href: "#testimonial"
                },
                {
                  text: "FAQ",
                  href: "#faq"
                },
                {
                  text: "Contact Us",
                  href: "#contact"
                }
              ]
            },
            {
              title: "Services",
              links: [
                {
                  text: "Hardwood Flooring",
                  href: "#services"
                },
                {
                  text: "Luxury Vinyl",
                  href: "#services"
                },
                {
                  text: "Quality Carpets",
                  href: "#services"
                }
              ]
            }
          ]}
          wordmark="WIGAN CARPETS"
          city="Wigan"
          timeZone="Europe/London"
          copyright="©2026 Wigan Carpets and Flooring. All rights reserved."
        />
      </footer>
    </div>
  );
}
