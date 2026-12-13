import type { Metadata } from "next";
import { site } from "@/data/site";

export const metadata: Metadata = { title: "Reviews", description: `Patient reviews for ${site.name}.` };

export default function Reviews() {
  return (
    <div className="on-bone min-h-screen bg-bone px-5 pb-24 pt-32 text-obsidian sm:px-10">
      <div className="mx-auto max-w-3xl">
        <h1 className="font-display text-5xl">Patient reviews</h1>
        <p className="mt-6">
          On Shafa.pk, patients rate {site.name} {site.shafa.rating} out of 5 from {site.shafa.count} reviews (as of {site.shafa.asOf}).
          Those reviews belong to Shafa.pk and are not copied here.
        </p>
        <a href={site.shafa.reviews} target="_blank" rel="noopener noreferrer" className="mt-4 inline-block underline">Read reviews on Shafa.pk</a>

        <h2 className="mt-12 font-display text-3xl">Google reviews</h2>
        <p className="mt-4">Rated {site.google.rating} out of 5 from {site.google.count} reviews on Google (as of {site.google.asOf}).</p>
        <div className="mt-4 flex flex-wrap gap-4">
          {site.googleReviewUrl ? (
            <a href={site.googleReviewUrl} target="_blank" rel="noopener noreferrer" className="bg-cardinal px-5 py-3 text-bone">Write a Google review</a>
          ) : (
            <a href={site.googleListingUrl} target="_blank" rel="noopener noreferrer" className="bg-cardinal px-5 py-3 text-bone">Open our Google listing to write a review</a>
          )}
          <a href={site.googleReviewsViewUrl || site.googleListingUrl} target="_blank" rel="noopener noreferrer" className="border border-obsidian px-5 py-3">View Google reviews</a>
        </div>
        <p className="mt-4 text-sm text-obsidian/70">Google reviews are written on Google while signed in. This website cannot post them for you.</p>

        <h2 className="mt-12 font-display text-3xl">Testimonials on this site</h2>
        <p className="mt-4 text-obsidian/70">No testimonials are published yet. They will appear only with the patient&apos;s written consent and doctor approval.</p>
      </div>
    </div>
  );
}
