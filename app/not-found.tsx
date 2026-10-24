import Link from "next/link";

export default function NotFound() {
  return (
    <main
      id="main-content"
      className="booking-cta"
      style={{ paddingTop: "12rem", minHeight: "70svh" }}
    >
      <div className="container-text">
        <p className="eyebrow" style={{ justifyContent: "center" }}>
          <span />
          404
        </p>
        <h1 className="display-heading">
          We couldn&apos;t find
          <br />
          <em>that page.</em>
        </h1>
        <p>
          The address may have changed, but the hotel is right here. Continue
          home to explore stays, celebrations and Bhubaneswar.
        </p>
        <Link href="/" className="button button--dark">
          Return home
        </Link>
      </div>
    </main>
  );
}
