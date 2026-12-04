/**
 * Teachers shown on /our-teachers. Bios are in each teacher's own words and
 * the reviews are five-star Google reviews of that teacher, all sent by the
 * owner (Mike Volz, Dec 2 and Dec 4, 2026; Jenna Lawson is on hold). Keep bios verbatim; ask the owner before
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
  /** Which county section the teacher is listed under on /our-teachers. */
  area: "salt-lake" | "davis" | "utah";
  /** Cities the teacher drives to, as the owner listed them. */
  cities: string[];
  /** Bio paragraphs, verbatim from the owner. */
  bio: string[];
  /** Short context line the owner asked to show under the bio. */
  bioNote?: string;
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
    area: "salt-lake",
    name: "Ava Collette",
    photo: "/teachers/ava-collette.jpg",
    cities: ["Bluffdale", "Herriman", "South Jordan", "Riverton", "West Jordan"],
    bio: ["Hi! My name is Ava Collette. Music has been a part of my life for as long as I can remember, and I’ve been playing piano since I was seven years old. In high school, I started my own piano teaching business and quickly realized that one of my favorite parts of music was sharing it with others. I love helping students grow at their own pace, celebrate their progress, and build confidence every time they sit at the piano. I believe lessons should be supportive, engaging, and tailored to each student’s unique personality, talents and goals. Whether you’re learning your very first notes or taking on more advanced pieces, I’ll always encourage curiosity, creativity and a willingness to keep trying. I hope every student leaves each lesson feeling excited to come back and play again, and I can’t wait to be a part of it!"],
    review: {
      author: "Ashlee Leatham",
      role: "parent",
      text: "Ava is AMAZING!!! We adore her! She does such a great job interacting with my kids and makes piano SO fun for them. She picks fun songs to keep them engaged and she even takes the time to write out the music for their favorite song to practice. It really gets the kids excited to play. Ava’s personality is super warm and fun. We absolutely love her! She also does a great job at boosting my kids confidence which gets them excited to keep going. They actually want to practice and count down the days to their piano lessons with her. If I had a teacher like her when I was young I would've actually stayed with piano. Ava is seriously the best teacher! I feel blessed to have her in my home teaching my kids. Oh and a huge bonus of Volz is the teacher comes to us! That has been amazing and so helpful! I love that my kids get to learn on our piano and be comfortable in our space while waiting for their turn. It makes things so nice! I can’t recommend Volz enough and if you’re lucky enough to get Ava as your teacher you’re going to LOVE the experience even more!",
      url: "https://www.google.com/maps/contrib/117405413101095073239/place/ChIJN3sKiXWaTYcRO8MW-bw9p5Y/@40.465315,-111.6858807,15z/data=!4m6!1m5!8m4!1e1!2s117405413101095073239!3m1!1e1?entry=ttu&g_ep=EgoyMDI2MTEyMy4wIKXMDSoASAFQAw%3D%3D",
    },
  },
  {
    slug: "mason-hare",
    area: "davis",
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
    bio: ["Hi! My name is Mason Hare and I have been playing the piano since I was in 4th grade. I have always been very passionate about music, in every form. I played French Horn in classical orchestra for 10 years, trumpet in jazz bands for 7 years, I began composing in 8th grade, and I sing and perform covers at local businesses. I began teaching in high school and found that I love helping and watching students develop a similar love for music. Apart from music, I am also very passionate about the outdoors. I hiked the entire Appalachian Trail in 2021 and, since then, have had a hard time staying out of the woods. I am looking forward to learning what motivates you to be a better musician and watching your passion for music blossom!"],
    review: {
      author: "Kyndall Russell",
      role: "parent",
      text: "Mason has been amazing! He’s very patient and makes my son’s lessons so fun!",
      url: "https://www.google.com/maps/contrib/102671128874185686732/place/ChIJN3sKiXWaTYcRO8MW-bw9p5Y/@34.7371374,-96.7502543,5z/data=!4m6!1m5!8m4!1e1!2s102671128874185686732!3m1!1e1?entry=ttu&g_ep=EgoyMDI2MTEyMy4wIKXMDSoASAFQAw%3D%3D",
    },
  },
  {
    slug: "eva-hayes-bell",
    area: "salt-lake",
    name: "Eva Hayes Bell",
    photo: "/teachers/eva-hayes-bell.jpg",
    cities: ["Draper", "Sandy", "Midvale", "Cottonwood Heights"],
    bio: ["Hello!! My name is Eva Hayes Bell and I have been playing the piano since I was 8 years old. I started teaching piano in high school and taught for over a year before moving to Utah and absolutely loved it! I truly love teaching the piano to aspiring minds wanting to learn music. I love all kinds of music and am happy to teach all kinds depending on your preference. Whether it’s classical, jazz, or modern, I am here to help you learn! I am currently enrolled in college studying music education and could not be happier. Excited to meet you!!"],
    review: {
      author: "Magali Coburn",
      role: "student",
      text: "Eva is a wonderful piano teacher, nice and very patient. Loved the way she taught me piano.",
      url: "https://www.google.com/maps/contrib/102774475554267882750/place/ChIJN3sKiXWaTYcRO8MW-bw9p5Y/@40.465315,-153.863081,3z/data=!4m6!1m5!8m4!1e1!2s102774475554267882750!3m1!1e1?entry=ttu&g_ep=EgoyMDI2MTEyMy4wIKXMDSoASAFQAw%3D%3D",
    },
  },
  {
    slug: "andrew-folsom",
    name: "Andrew Folsom",
    photo: "/teachers/andrew-folsom.jpg",
    area: "salt-lake",
    cities: ["Bluffdale", "Herriman", "South Jordan", "Riverton", "West Jordan"],
    bio: [
      "Hi! My name is Andrew Folsom, and my passion is music! I have been playing piano since I was four, and have taught piano for two and a half years. I am from Spanish Fork and study at BYU right now. Playing an instrument should be fun so I try to teach it that way! Whether you are interested in Classical, Jazz, Pop music, arranging or composing I will support you.",
    ],
    review: {
      author: "Carly Child",
      role: "parent",
      text: "Volz method has been a great way for my two kids to learn the piano. Andrew is their teacher and he is so patient and great to work with! I’ve been impressed with how quickly they catch on!",
      url: "https://www.google.com/maps/contrib/109438119543300715486/place/ChIJN3sKiXWaTYcRO8MW-bw9p5Y/@40.8825226,-111.9558976,10z/data=!4m6!1m5!8m4!1e1!2s109438119543300715486!3m1!1e1?entry=ttu&g_ep=EgoyMDI2MTIwMi4wIKXMDSoASAFQAw%3D%3D",
    },
  },
  {
    slug: "bella-christopherson",
    name: "Bella Christopherson",
    photo: "/teachers/bella-christopherson.jpg",
    area: "davis",
    cities: ["Fruit Heights", "Kaysville", "Layton", "Syracuse", "Clearfield", "West Point", "Clinton", "South Weber", "Hooper", "Riverdale", "South Ogden", "West Weber", "Marriott-Slaterville", "Ogden", "Harrisville", "Plain City", "Farr West", "North Ogden", "Pleasant View", "Taylor"],
    bio: [
      "Hi! I’m Bella Christopherson. I have been passionate about the piano since I started lessons at 7 years old. I began teaching in 9th grade and have since discovered a deep love for sharing the transformative influence that music offers. My goal is not simply to help my students develop their skills, but also to cultivate in them a genuine and lasting love for the piano.",
    ],
    review: {
      author: "Willy Lanier",
      role: "parent",
      text: "Bella is a fantastic piano teacher! She's super nice and flexible with her schedule. She lets our 15yo son pick out the songs he wants to focus on and also teaches him basic skills.",
      url: "https://www.google.com/maps/contrib/110291453554340069673/place/ChIJN3sKiXWaTYcRO8MW-bw9p5Y/@50.8928472,-130.8755685,5z/data=!4m6!1m5!8m4!1e1!2s110291453554340069673!3m1!1e1?entry=ttu&g_ep=EgoyMDI2MTIwMi4wIKXMDSoASAFQAw%3D%3D",
    },
  },
  {
    slug: "paul-kohler",
    name: "Paul Kohler",
    photo: "/teachers/paul-kohler.jpg",
    area: "salt-lake",
    cities: ["Sandy", "Midvale", "Draper", "Cottonwood Heights"],
    bio: [
      "Paul Joseph Kohler is a versatile pianist, collaborator, music director, and teacher known for his technical command, thoughtful musicianship, and encouraging approach to teaching. With more than three decades of piano teaching experience, he is passionate about helping students develop both musical skill and a lifelong love of music. Students and parents appreciate his patient, encouraging approach and his ability to tailor lessons to each student’s interests, goals, and learning style.",
      "Mr. Kohler has served as a staff pianist for the theater and dance departments at Utah Valley University and is pianist for the Wasatch Chorale, the SCERA Chamber Singers, and numerous instrumentalists and vocalists throughout the Utah Valley area. His extensive performance background allows him to guide students in styles ranging from classical and jazz to contemporary, sacred, and popular music.",
      "A significant part of his artistic development took place during his decade in Arizona. While in Tucson, Mr. Kohler served six years as Music Director for Church of the Painted Hills, UCC, where he played for hundreds of services and led a vibrant music program. He also performed frequently at the University of Arizona’s Holsclaw Hall and at regional venues, presenting solo recitals, chamber music, collaborative performances, and premieres of works by emerging composers.",
      "Mr. Kohler’s teaching combines high musical standards with patience, creativity, and genuine care for each student. He enjoys working with students of varied ages, personalities, and learning styles, and is known for explaining piano technique clearly and in detail. Students appreciate his supportive atmosphere and his ability to make lessons both engaging and appropriately challenging.",
      "His training reflects a wide-ranging musical background. In addition to formal classical study, he has studied jazz, improvisation, accompaniment, transposition, lead-sheet playing, and advanced score reading skills. He encourages students to study music they genuinely love while also building strong technical and musical foundations.",
      "Mr. Kohler studied with distinguished teachers including Michael Lobberegt, Sofia Rosoff (a direct protégé of Abby Whiteside), and Steinway Artists Hilary Demske and John Milbauer. He holds an undergraduate degree from Utah Valley University and a Master of Music in Piano Performance from the University of Arizona, where he studied under renowned piano teacher Paula Fan.",
      "As a teacher, Mr. Kohler is deeply committed to helping students discover both confidence and joy at the piano. He believes that every student can grow musically through patient, insightful, and encouraging instruction. Drawing on decades of teaching and performance experience, he strives to give students not only strong technical and musical skills, but also a deeper understanding of music, creativity, and personal expression.",
    ],
    review: {
      author: "Maddy Price",
      role: "parent",
      text: "Paul has been exceptional! […] I never know how lessons will go, but Paul is flexible and willing to meet each child where they are at.",
      url: "https://www.google.com/maps/contrib/106478414896606851931/place/ChIJN3sKiXWaTYcRO8MW-bw9p5Y/@40.5615309,-111.9107036,11z/data=!4m6!1m5!8m4!1e1!2s106478414896606851931!3m1!1e1?entry=ttu&g_ep=EgoyMDI2MTIwMi4wIKXMDSoASAFQAw%3D%3D",
    },
  },
  {
    slug: "bence-pinkal",
    name: "Bence Pinkal",
    photo: "/teachers/bence-pinkal.jpg",
    area: "salt-lake",
    cities: ["Salt Lake City", "Millcreek", "Taylorsville", "Murray", "Holladay"],
    bio: [
      "Hey! I’m Bence Pinkal and I have been playing the piano since I was 5 years old! I don’t have much teaching experience but I love helping people and I want to be able to inspire my students to love music. I am classically trained, but I love to mess around with Jazz, Soul, composition, and Improvisation. I dream of becoming a music producer when I’m older!",
    ],
    bioNote: "Bence wrote this bio when he joined Volz in 2024.",
    review: {
      author: "Crosby Nnah",
      role: "parent",
      text: "Bence has been amazing to work with! He is so patient with all three of my kids, my youngest is 5! They have learned so quickly from him. Definitely recommend him as a piano teacher to all ages and levels",
      url: "https://www.google.com/maps/contrib/105341856077321164851/place/ChIJN3sKiXWaTYcRO8MW-bw9p5Y/@40.465315,-111.6781559,17z/data=!4m6!1m5!8m4!1e1!2s105341856077321164851!3m1!1e1?entry=ttu&g_ep=EgoyMDI2MTIwMi4wIKXMDSoASAFQAw%3D%3D",
    },
  },
  {
    slug: "bonnie-brown",
    name: "Bonnie Brown",
    photo: "/teachers/bonnie-brown.jpg",
    area: "salt-lake",
    cities: ["Murray", "Taylorsville", "Millcreek", "Holladay", "Wildwood"],
    bio: [
      "With four decades of teaching experience, I bring a rich background in classical piano, encompassing performance, memorization, competitions, and composition. Holding a minor in music from BYU and a teaching degree in early childhood education, my approach places a strong emphasis on music theory. Beyond technicalities, my passion lies in fostering a genuine enjoyment of the piano. I aspire to guide students not only in skill development but to truly savor their musical journey, finding joy and fulfillment in every note. Join me for an enriching and enjoyable exploration of piano artistry.",
    ],
    review: {
      author: "Alina Anderson",
      role: "parent",
      text: "Bonnie has been an incredible teacher! Her patience and ability to adapt for my daughters interests and strengths has helped her improve immensely! We are grateful to have such a kind and talented teacher!",
      url: "https://www.google.com/maps/contrib/100468860160940703343/place/ChIJN3sKiXWaTYcRO8MW-bw9p5Y/@40.465315,-111.6781559,17z/data=!4m6!1m5!8m4!1e1!2s100468860160940703343!3m1!1e1?entry=ttu&g_ep=EgoyMDI2MTIwMi4wIKXMDSoASAFQAw%3D%3D",
    },
  },
  {
    slug: "neal-stucki",
    name: "Neal Stucki",
    photo: "/teachers/neal-stucki.jpg",
    area: "utah",
    cities: ["Provo", "Orem", "Springville", "Vineyard"],
    bio: [
      "Hello! My name is Neal Stucki, and my piano journey started at age 11—racing between my CD player and piano, trying to figure out my favorite movie soundtrack by ear. Not long after, my mom started me in lessons, and little did I know how much music would change my life. I’m forever grateful to the incredible teachers who nurtured my passion through over a decade of lessons, and many more years of performing, composing, arranging, and accompanying. I recently graduated with a degree in Commercial Music from Snow College, where I further developed my skills not only as a pianist, but also as a vocalist, songwriter, and artist. I am thrilled to share what I’ve learned with students exploring everything from Classical to Pop and beyond. Time and time again, music has been a source of joy and expression for me in ways words never could—and I’m honored to help students discover and harness that power for themselves on their own musical journey.",
    ],
    review: {
      author: "Stephanie Sorensen",
      role: "parent",
      text: "We have absolutely loved having Neal as our piano teacher for three of our children. He comes to our home, saving me so much time, and meets each of my kids’ needs and interests. He has a wonderful balance between letting them choose their own pieces while also holding them accountable to the skills of musicianship—posture, fingering, rhythm, musicality, etc. My kids are motivated to practice in a way I’ve never seen with previous methods and teachers, and it’s because they are actively involved in choosing the pieces and have a talented and encouraging mentor in the form of Neal. Anyone would be lucky to have Neal for a teacher!",
      url: "https://www.google.com/maps/contrib/107854867717253391708/place/ChIJN3sKiXWaTYcRO8MW-bw9p5Y/@40.3433199,-111.7979581,11z/data=!4m6!1m5!8m4!1e1!2s107854867717253391708!3m1!1e1?entry=ttu&g_ep=EgoyMDI2MTIwMi4wIKXMDSoASAFQAw%3D%3D",
    },
  },
];
