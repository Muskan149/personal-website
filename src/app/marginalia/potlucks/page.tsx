import Link from "next/link";

const title = "you need to organize at least 3 potlucks";

export const metadata = {
  title: `${title} — Muskan Mahajan`,
};

const paragraphs = [
  "potlucks build friendship. potlucks create memories. potlucks are great.",
  "potlucks also put you and your friends thru unexpected tests. here are the fieldnotes from my past 2 potlucks, and my case for why we all need to host at least thrice.",
  "your first potluck is going to be chaotic. if ur anything like me u might be an hour late to ur own event. you might also feel uncomfortable at the idea of expecting your guests to bring food and feel scuffed asking for help (even for smth as simple as bringing ice). u dont wanna be too much, after all. but as the potluck begins and progresses, you realize that most people are keen to show up for their community and show up for you. recognizing this is huge for building trust.",
  "for your second potluck, your logistics game is stronger. you send out the RSVP invite 10 days in advance compared to the 3 days from last time. since u trust people more, you dont feel the need to micromanage. this frees up time and energy to plan icebreaking games or look up potential TikTok trends to try with the crew. decor? when you're paying $2k city apartment rent, the rooftop becomes the decor.",
  "it's not all roses though. the second potluck will come with its own set of curveballs – albeit less anxiety-inducing ones. this includes half the attendee list bringing brownies bcoz u didnt set any expectations on the sweets vs appetizers vs entree ratio in the potluck signup. or forgetting a dip at home because u left for the venue in a rush. or new realizations like the person bringing the booze should ideally bring a pack of reddy's ice too. well, the third potluck gives you the chance to smooth all of that out.",
  "by the third potluck your faith in the whole ritual has been pretty firmly cemented. so, if you are someone introverted like myself, the third potluck might be your opportunity to step outside your \"inner\" friend circle and welcome more people into your celebration space. at least that's my goal :) until the next one.",
];

export default function PotlucksPost() {
  return (
    <main className="mx-auto flex w-full max-w-5xl flex-col gap-6 px-6 py-16 sm:px-10 md:py-24">
      <Link
        href="/marginalia"
        className="self-start text-base text-brown underline decoration-brown underline-offset-4"
      >
        ← back
      </Link>
      <article className="flex max-w-2xl flex-col gap-5">
        <h1 className="font-literata text-3xl font-semibold text-brown">{title}</h1>
        {paragraphs.map((paragraph) => (
          <p key={paragraph} className="text-base leading-7 text-brown">
            {paragraph}
          </p>
        ))}
      </article>
    </main>
  );
}
