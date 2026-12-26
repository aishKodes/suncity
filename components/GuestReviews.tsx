import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { hotelFacts } from "@/content/hotel-facts";
import { guestPhotos } from "@/content/photography";
import { PhotoButton } from "./PhotoButton";

const source =
  "https://www.makemytrip.com/hotels/hi/the_suncity-details-bhubaneshwar.html";
const feedback = [
  {
    quote:
      "we enjoyed the stay while attending a wedding function in their well-decorated banquet hall.",
    context: "Wedding guest",
  },
  { quote: "we had a comfortable stay", context: "Overnight guest" },
  { quote: "Proper service. Good staff.", context: "Hotel guest · May 2026" },
];

export function GuestReviews({ full = false }: { full?: boolean }) {
  const Heading = full ? "h1" : "h2";
  return (
    <section
      className={"guest-voices section" + (full ? " guest-voices--full" : "")}
      id="reviews"
    >
      <div className="container">
        <p className="kicker">
          {full ? "Hotel The Suncity · Bhubaneswar" : "Guest reviews"}
        </p>
        <Heading>
          {full ? (
            <>
              Guest reviews &amp; <em>guest experiences</em>
            </>
          ) : (
            <>
              In our guests’ <em>words</em>
            </>
          )}
        </Heading>
        {full && (
          <div className="review-sources">
            <a
              aria-label="Write a Google review for Hotel The Suncity"
              href={hotelFacts.googleReview}
              target="_blank"
              rel="noreferrer"
            >
              <Image
                src="/images/reviews/google.png"
                width={38}
                height={38}
                alt=""
                unoptimized
              />
              <span>
                <strong>Google Reviews</strong>Write a review
              </span>
              <ArrowUpRight aria-hidden="true" />
            </a>
            <a
              aria-label="Read Hotel The Suncity reviews on Tripadvisor"
              href={hotelFacts.tripadvisor}
              target="_blank"
              rel="noreferrer"
            >
              <Image
                src="/images/reviews/tripadvisor.svg"
                width={43}
                height={43}
                alt=""
                unoptimized
              />
              <span>
                <strong>Tripadvisor</strong>Read hotel reviews
              </span>
              <ArrowUpRight aria-hidden="true" />
            </a>
          </div>
        )}
        {full && (
          <p className="review-ratings">
            December 2026 ratings ·{" "}
            <a href={hotelFacts.directionsUrl} target="_blank" rel="noreferrer">
              Google 4.1/5
            </a>{" "}
            <span aria-hidden="true">·</span>{" "}
            <a href={hotelFacts.tripadvisor} target="_blank" rel="noreferrer">
              Tripadvisor 4.1/5
            </a>
          </p>
        )}
        <div className="voice-list">
          {feedback.slice(0, full ? 3 : 1).map((item) => (
            <figure key={item.quote}>
              <blockquote cite={source}>“{item.quote}”</blockquote>
              <figcaption>
                {item.context} <span aria-hidden="true">·</span>{" "}
                <a target="_blank" rel="noreferrer" href={source}>
                  MakeMyTrip <ArrowUpRight aria-hidden="true" />
                </a>
              </figcaption>
            </figure>
          ))}
        </div>
        {full ? (
          <p className="voices-note">
            Selected excerpts from public guest reviews.{" "}
            <a href={source} target="_blank" rel="noreferrer">
              Read more experiences on MakeMyTrip
            </a>
            .
          </p>
        ) : (
          <Link className="text-link" href="/guest-reviews/">
            More reviews &amp; feedback <ArrowUpRight aria-hidden="true" />
          </Link>
        )}
      </div>
    </section>
  );
}

export function GuestAlbum({ full = false }: { full?: boolean }) {
  const selection = full ? guestPhotos : guestPhotos.slice(0, 3);
  return (
    <section
      id="guest-photos"
      className="guest-album section"
      aria-labelledby="guest-album-title"
    >
      <div className="container">
        <div className="guest-album__heading">
          <h2 id="guest-album-title">
            The guest <em>album</em>
          </h2>
          <Link
            className="text-link"
            href={
              full ? "/gallery/#photographs" : "/guest-reviews/#guest-photos"
            }
          >
            {full
              ? "Explore the hotel gallery"
              : `All ${guestPhotos.length} guest photos`}
            <ArrowUpRight aria-hidden="true" />
          </Link>
        </div>
        <div className="guest-album__grid">
          {selection.map((photo, index) => (
            <PhotoButton
              key={photo.id}
              photo={photo}
              items={guestPhotos}
              index={index}
              sizes={
                photo.width < photo.height
                  ? "(max-width: 700px) 27vw, 23vw"
                  : "(max-width: 700px) 90vw, 58vw"
              }
              title="The guest album"
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export function GuestFeedback() {
  return (
    <section className="feedback-invite section container">
      <div>
        <p className="kicker">Guest satisfaction</p>
        <h2>
          How was <em>your stay?</em>
        </h2>
      </div>
      <div>
        <p>
          Tell the manager what worked well or what we could improve. Include
          your stay dates so the team can follow up. If you’re still at the
          hotel, call the hotel for help now.
        </p>
        <div className="action-pair">
          <a
            className="button button--dark"
            href={
              "mailto:" +
              hotelFacts.emails[1].value +
              "?subject=Feedback%20on%20my%20stay"
            }
          >
            Email the manager <ArrowUpRight aria-hidden="true" />
          </a>
          <a className="text-link" href={hotelFacts.phoneHref}>
            Call the hotel <ArrowUpRight aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
