import Link from "next/link";

export default function NotFound() {
  return (
    <section>
      <div className="shell flex min-h-[60vh] flex-col items-start justify-center py-20">
        <h1 className="title-xl">This page isn&apos;t here</h1>
        <p className="mt-6 max-w-[46ch] text-lg text-soft sm:text-xl">
          It may have moved, or the address may have a typo. My projects are all
          on the work page.
        </p>
        <Link href="/work" className="button button-dark mt-9">
          See my work
        </Link>
      </div>
    </section>
  );
}
