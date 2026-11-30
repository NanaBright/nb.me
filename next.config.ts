import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // These pages were merged into the homepage; keep old links working.
  async redirects() {
    return [
      { source: "/about", destination: "/#experience", permanent: true },
      { source: "/skills", destination: "/#skills", permanent: true },
      { source: "/contact", destination: "/#contact", permanent: true },
      { source: "/resume", destination: "/cv", permanent: true },
      { source: "/BrightYanchirah.html", destination: "/cv", permanent: true },
      // Old CV links (shared before the CV was replaced) go to the current one.
      { source: "/Bright_Yanchirah_Senior_Full_Stack_Engineer_CV.pdf", destination: "/Bright_Yanchirah_Software_Engineer_CV.pdf", permanent: false },
      { source: "/Bright_Yanchirah_Senior_Full_Stack_Engineer_CV.docx", destination: "/Bright_Yanchirah_Software_Engineer_CV.pdf", permanent: false },
      { source: "/Bright%20Yanchirah%20-%20Full%20Stack%20Developer%20CV.pdf", destination: "/Bright_Yanchirah_Software_Engineer_CV.pdf", permanent: false },
    ];
  },
};

export default nextConfig;
