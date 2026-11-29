import Link from "next/link";

export default function NotFound() {
  return (
    <section className="container-page py-28 text-center">
      <p className="eyebrow">404</p>
      <h1 className="mt-3 text-5xl">This path leads nowhere</h1>
      <p className="mx-auto mt-4 max-w-md text-teak-soft">The page you were looking for doesn&apos;t exist. Let&apos;s return you to the temple courtyard.</p>
      <Link href="/" className="btn-primary mt-8">Back to home</Link>
    </section>
  );
}
