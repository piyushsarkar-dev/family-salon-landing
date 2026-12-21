import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Family Salon Landing",
  description:
    "Family Salon Landing Page built with Next.js 14, Tailwind CSS, and TypeScript",
};

const page = () => {
  return (
    <section className="grid h-[90dvh] place-items-center">
      Welcome to the Family Salon
    </section>
  );
};

export default page;
