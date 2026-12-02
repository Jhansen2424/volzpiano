/**
 * Teachers shown on /our-teachers. Bios are in each teacher's own words and
 * the reviews are five-star Google reviews of that teacher, all sent by the
 * owner (Mike Volz, Dec 2, 2026). Keep bios verbatim; ask the owner before
 * editing one.
 *
 * Reviews are shown as quotes only, never as Review/AggregateRating markup:
 * Google ignores (and can penalize) a business marking up its own reviews.
 */
export type Teacher = {
  slug: string;
  name: string;
  /** 640×800 JPEG under /public/teachers. */
  photo: string;
  /** Cities the teacher drives to, as the owner listed them. */
  cities: string[];
  bio: string;
  review: {
    author: string;
    /** "parent" or "student", as the owner described the reviewer. */
    role: "parent" | "student";
    text: string;
    /** The reviewer's Google Maps review, as the owner sent it. */
    url: string;
  };
};

export const TEACHERS: Teacher[] = [
  {
    slug: "ava-collette",
    name: "Ava Collette",
    photo: "/teachers/ava-collette.jpg",
    cities: ["Bluffdale", "Herriman", "South Jordan", "Riverton", "West Jordan"],
    bio: "Hi! My name is Ava Collette. Music has been a part of my life for as long as I can remember, and I’ve been playing piano since I was seven years old. In high school, I started my own piano teaching business and quickly realized that one of my favorite parts of music was sharing it with others. I love helping students grow at their own pace, celebrate their progress, and build confidence every time they sit at the piano. I believe lessons should be supportive, engaging, and tailored to each student’s unique personality, talents and goals. Whether you’re learning your very first notes or taking on more advanced pieces, I’ll always encourage curiosity, creativity and a willingness to keep trying. I hope every student leaves each lesson feeling excited to come back and play again, and I can’t wait to be a part of it!",
    review: {
      author: "Ashlee Leatham",
      role: "parent",
      text: "Ava is AMAZING!!! We adore her! She does such a great job interacting with my kids and makes piano SO fun for them. She picks fun songs to keep them engaged and she even takes the time to write out the music for their favorite song to practice. It really gets the kids excited to play. Ava’s personality is super warm and fun. We absolutely love her! She also does a great job at boosting my kids confidence which gets them excited to keep going. They actually want to practice and count down the days to their piano lessons with her. If I had a teacher like her when I was young I would've actually stayed with piano. Ava is seriously the best teacher! I feel blessed to have her in my home teaching my kids. Oh and a huge bonus of Volz is the teacher comes to us! That has been amazing and so helpful! I love that my kids get to learn on our piano and be comfortable in our space while waiting for their turn. It makes things so nice! I can’t recommend Volz enough and if you’re lucky enough to get Ava as your teacher you’re going to LOVE the experience even more!",
      url: "https://www.google.com/maps/contrib/117405413101095073239/place/ChIJN3sKiXWaTYcRO8MW-bw9p5Y/@40.465315,-111.6858807,15z/data=!4m6!1m5!8m4!1e1!2s117405413101095073239!3m1!1e1?entry=ttu&g_ep=EgoyMDI2MTEyMy4wIKXMDSoASAFQAw%3D%3D",
    },
  },
  {
    slug: "mason-hare",
    name: "Mason Hare",
    photo: "/teachers/mason-hare.jpg",
    cities: [
      "North Salt Lake",
      "Woods Cross",
      "Bountiful",
      "West Bountiful",
      "Centerville",
      "Farmington",
      "Fruit Heights",
      "Kaysville",
      "Layton",
      "Syracuse",
      "Clearfield",
      "West Point",
      "Clinton",
      "South Weber",
      "Roy",
    ],
    bio: "Hi! My name is Mason Hare and I have been playing the piano since I was in 4th grade. I have always been very passionate about music, in every form. I played French Horn in classical orchestra for 10 years, trumpet in jazz bands for 7 years, I began composing in 8th grade, and I sing and perform covers at local businesses. I began teaching in high school and found that I love helping and watching students develop a similar love for music. Apart from music, I am also very passionate about the outdoors. I hiked the entire Appalachian Trail in 2021 and, since then, have had a hard time staying out of the woods. I am looking forward to learning what motivates you to be a better musician and watching your passion for music blossom!",
    review: {
      author: "Kyndall Russell",
      role: "parent",
      text: "Mason has been amazing! He’s very patient and makes my son’s lessons so fun!",
      url: "https://www.google.com/maps/contrib/102671128874185686732/place/ChIJN3sKiXWaTYcRO8MW-bw9p5Y/@34.7371374,-96.7502543,5z/data=!4m6!1m5!8m4!1e1!2s102671128874185686732!3m1!1e1?entry=ttu&g_ep=EgoyMDI2MTEyMy4wIKXMDSoASAFQAw%3D%3D",
    },
  },
  {
    slug: "eva-hayes-bell",
    name: "Eva Hayes Bell",
    photo: "/teachers/eva-hayes-bell.jpg",
    cities: ["Draper", "Sandy", "Midvale", "Cottonwood Heights"],
    bio: "Hello!! My name is Eva Hayes Bell and I have been playing the piano since I was 8 years old. I started teaching piano in high school and taught for over a year before moving to Utah and absolutely loved it! I truly love teaching the piano to aspiring minds wanting to learn music. I love all kinds of music and am happy to teach all kinds depending on your preference. Whether it’s classical, jazz, or modern, I am here to help you learn! I am currently enrolled in college studying music education and could not be happier. Excited to meet you!!",
    review: {
      author: "Magali Coburn",
      role: "student",
      text: "Eva is a wonderful piano teacher, nice and very patient. Loved the way she taught me piano.",
      url: "https://www.google.com/maps/contrib/102774475554267882750/place/ChIJN3sKiXWaTYcRO8MW-bw9p5Y/@40.465315,-153.863081,3z/data=!4m6!1m5!8m4!1e1!2s102774475554267882750!3m1!1e1?entry=ttu&g_ep=EgoyMDI2MTEyMy4wIKXMDSoASAFQAw%3D%3D",
    },
  },
];
