import { Navigation } from "./_components/Navigation";
import { Footer } from "./_components/Footer";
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
