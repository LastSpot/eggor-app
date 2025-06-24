import { Navigation } from "./_components/temp-navi";
import { Footer } from "./_components/temp-footer";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "App",
  description: "App",
};

export default function HomeLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <main>
      <Navigation />
      {children}
      <Footer />
    </main>
  );
}
