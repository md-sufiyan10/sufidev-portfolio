import "@/app/globals.css";

export const metadata = {
  title: "SufiDev | Java Backend & Full-Stack Developer",
  description:
    "Mohd Sufiyan builds reliable backend systems and modern web experiences with Java, Spring Boot, React, and Next.js.",
  applicationName: "SufiDev Portfolio",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
