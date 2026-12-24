import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { hotelFacts } from "@/content/hotel-facts";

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
        <p className="kicker">Guest reviews</p>
        <Heading>
          In our guests’ <em>words</em>
        </Heading>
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
          hotel, call reception for help now.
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
          <a className="text-link" href={hotelFacts.reception.href}>
            Call reception <ArrowUpRight aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
