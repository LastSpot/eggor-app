import { Cooking } from "./Cooking";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function HeroSection() {
  return (
    <main>
      <div className="flex flex-col md:flex-row items-center justify-center">
        <Cooking />
        <div className="flex flex-col text-left p-4 text-5xl font-bold gap-1">
          <h1>Eggor is cooking...</h1>
          <h1>and your cashback is ready to crack!</h1>
          <div className="flex flex-col items-center justify-center gap-4 mt-6">
            <Button className="cursor-pointer rounded-md w-70" asChild>
              <Link href="/signup">Get Started</Link>
            </Button>
            <Button
              variant="outline"
              className="cursor-pointer rounded-md w-70"
              asChild
            >
              <Link href="/signin">I already have an account</Link>
            </Button>
          </div>
        </div>
      </div>
    </main>
  );
}
