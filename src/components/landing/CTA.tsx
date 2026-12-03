import { ArrowRight, Sparkles } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";

export function CTA() {
  return (
    <section className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[28px] border border-border bg-card px-6 py-16 text-center shadow-premium sm:px-12 sm:py-20">
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-accent via-card to-secondary" />
          </div>
          <div className="relative">
            <span className="inline-flex items-center gap-2 rounded-full bg-muted px-4 py-1.5 text-xs font-semibold text-foreground">
              <Sparkles className="h-3.5 w-3.5 text-accent" /> Start free today
            </span>
            <h2 className="mx-auto mt-6 max-w-2xl text-3xl font-extrabold leading-tight text-foreground sm:text-4xl">
              Ready to simplify legal and government services?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base text-muted-foreground">
              Join thousands of citizens navigating their rights and services with clarity.
            </p>
            <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
              <Button
                asChild
                size="lg"
                className="h-12 bg-accent px-7 text-base font-semibold text-accent-foreground hover:bg-accent/90"
              >
                <Link to="/signup">
                  Get Started <ArrowRight className="h-5 w-5" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="h-12 border-secondary bg-card px-7 text-base font-semibold text-secondary hover:bg-secondary/5 hover:text-secondary"
              >
                <a href="#all-services">Explore Services</a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
