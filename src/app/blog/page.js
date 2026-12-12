import SiteFooter from "@/components/layout/site-footer";
import SiteHeader from "@/components/layout/site-header";
import BlogContent from "@/components/blog/blog-content";

export const metadata = {
  title: "Blog & Project Insights | SufiDev",
  description: "Sample article previews, tutorials and project insights on Java, Spring Boot, React, Next.js and full-stack web development by Mohd Sufiyan.",
};

export default function BlogPage() {
  return <>
    <a className="skip-link" href="#blog-main">Skip to content</a>
    <SiteHeader compactAtTablet />
    <div id="blog-main"><BlogContent /></div>
    <SiteFooter />
  </>;
}
