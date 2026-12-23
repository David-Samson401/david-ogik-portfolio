import Link from "next/link";

export default function NotFound() {
  return (
    <section className="bg-mango">
      <div className="shell flex min-h-[60vh] flex-col items-start justify-center py-20">
        <h1 className="display text-4xl sm:text-6xl">This page isn&apos;t here</h1>
        <p className="mt-5 max-w-[46ch] text-xl">
          It may have moved, or the address may have a typo. My projects are all
          on the work page.
        </p>
        <Link href="/work" className="button mt-8 bg-ink text-white hover:underline">
          See my work
        </Link>
      </div>
    </section>
  );
}
