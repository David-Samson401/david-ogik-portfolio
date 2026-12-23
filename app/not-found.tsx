import Link from "next/link";

export default function NotFound() {
  return (
    <div className="page pt-8 sm:pt-14">
      <h1 className="title">This page isn&apos;t here</h1>
      <p className="mt-6 max-w-[34rem] text-lg text-ink-soft">
        The address may have a typo, or the page may have moved.
      </p>
      <Link href="/work" className="button mt-8">
        See my work
      </Link>
    </div>
  );
}
