'use client';
import React from "react";
import { Linkedin, Instagram } from "lucide-react";
import { useRouter, usePathname } from "next/navigation";

const footerLinks = {
  Services: [
    { label: "Fullstack Development", href: "/#services" },
    { label: "AI Development", href: "/#services" },
    { label: "Web Design", href: "/#services" },
    { label: "E-Commerce", href: "/#services" },
    { label: "SEO", href: "/#services" },
    { label: "Digital Marketing", href: "/#services" }
  ],
  Company: [
    { label: "About Us", href: "/#about" },

  ],
  Support: [
    { label: "Contact Us", href: "/#contact" },
    { label: "FAQ", href: "/FAQ" },
    { label: "Privacy Policy", href: "/Privacy" }
  ],
};

export default function Footer() {
  const router = useRouter();
  const pathname = usePathname();

  const handleNavClick = (e, href) => {
    if (href === "#") return;
    e.preventDefault();
    if (href.includes("#")) {
      const [path, hash] = href.split("#");
      const targetPath = path === "" ? "/" : path;
      const scrollToSection = () => {
        const el = document.getElementById(hash);
        if (el) el.scrollIntoView({ behavior: "smooth" });
      };
      if (pathname === targetPath || (pathname === "/" && targetPath === "/")) {
        scrollToSection();
      } else {
        router.push(targetPath);
        setTimeout(scrollToSection, 300);
      }
    } else {
      router.push(href);
    }
  };

  return (
    <footer className="relative pt-20 pb-8 border-t border-gray-200 bg-gray-50">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-300 to-transparent" />
      
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="mb-5">
              <img
                src="https://media.base44.com/images/public/69b9518b77360ad4841bb2ac/d81fb4e17_Gemini_Generated_Image_z2tgonz2tgonz2tg-removebg-preview.png"
                alt="Dev's Space Pvt LLp"
                className="h-16 w-auto"
              />
            </div>
            <p className="text-muted-foreground leading-relaxed max-w-sm text-sm">
              Building the future of digital experiences. We transform ideas into powerful, scalable, and beautiful software solutions.
            </p>
            <div className="flex gap-3 mt-6">
              <a
                href="https://www.linkedin.com/company/devspace"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl bg-white border border-gray-200 flex items-center justify-center text-gray-600 hover:text-teal-600 hover:bg-teal-50 hover:border-teal-300 transition-all duration-200"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href="https://www.instagram.com/devspace"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl bg-white border border-gray-200 flex items-center justify-center text-gray-600 hover:text-teal-600 hover:bg-teal-50 hover:border-teal-300 transition-all duration-200"
              >
                <Instagram className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="font-semibold font-space mb-5 text-sm">{title}</h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      onClick={(e) => handleNavClick(e, link.href)}
                      className="text-sm text-gray-600 hover:text-gray-900 transition-colors duration-200"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-gray-200 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            © 2026Dev's Space PVT.LTD.. All rights reserved.
          </p>
          <p className="text-sm text-muted-foreground">
            Designed & Developed with ❤️ byDev's Space PVT.LTD.
          </p>
        </div>
      </div>
    </footer>
  );
}