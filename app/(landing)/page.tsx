import Heading from "@/components/heading";
import MaxWidthWrapper from "@/components/max-width-wrapper";
import ShinnyButton from "@/components/shinny-button";
import { Check } from "lucide-react";

export default function Home() {
  return (
    <>
      <section className="relative py-24 sm:py-32 text-center bg-brand-25">
        <MaxWidthWrapper>
          <div className="relative mx-auto gap-10 flex flex-col items-center">
            <Heading>
              <span>Real-time SaaS insights,</span>
              <br />
              <span className="relative bg-gradient-to-r from-brand-700 to-brand-800 text-transparent bg-clip-text">
                Delivered to your Discord
              </span>
            </Heading>

            <p className="text-base/7 text-pretty text-gray-600 max-w-prose">
              Ping panda is the easiest way to monitor your SaaS. Get instant
              notifications for{" "}
              <span className="font-semibold text-gray-700">
                sales, new users or any other event{" "}
              </span>
              sent directly to your discord.
            </p>
            <ul className="space-y-2 text-base/7 text-gray-600 text-left flex flex-col items-start">
              {[
                "Real-time discord alerts for critical events",
                "Buy once, use forever",
                "Track sales, new users or any other event",
              ].map((item, index) => (
                <li key={index} className="flex gap-1.5 items-center ">
                  <Check className="size-5 shrink-0 text-brand-700" />
                  {item}
                </li>
              ))}
            </ul>
            <div className="w-full max-w-80">
              <ShinnyButton
                href="/sign-up"
                className="relative z-10 h-14 w-full text-base shadow-lg transition-shadow duration-300 hover:shadow-xl"
              >
                Start for free today
              </ShinnyButton>
            </div>
          </div>
        </MaxWidthWrapper>
      </section>
      <section></section>
      <section></section>
      <section></section>
    </>
  );
}
