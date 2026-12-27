// EDIT words here. A photo appears automatically once a file with that exact name is in the "images" folder.
// To add more, copy one line and change the file name and caption.
const p = (file, caption) => ({ photo: "images/" + file, caption });
const SITE = {
  name: "Sagnik Basak",
  tagline: "Yoga and art teacher, Oum Yoga Peeth, Siliguri",
  intro: "I have 15 years of experience in yoga. I teach yoga and art at our own Oum Yoga Peeth and organise yoga competitions there.",
  profilePhoto: "images/profile.jpeg",
  email: "sagnik3000@gmail.com",
  phone: "",
  highlights: [["15", "years in yoga"], ["2nd", "place, Uttarbanga Yoga Mahotsav 2023"], ["2×", "Annapurna climbs"]],

  slides: [p("yoga-5.jpeg", "Teaching at Oum Yoga Peeth"), p("yoga-6.jpeg", "With my yoga family"), p("yogaday-2026.jpeg", "With my students")],
  studies: [
    ["Ongoing", "M.Sc.", "S-VYASA"],
    ["2025", "Diploma in Yoga (PGDY)", "Jadavpur University"],
    ["2024", "Yoga Instructor Course", "Swami Vivekananda Yoga Anusandhana Samsthana (S-VYASA)"],
    ["2023", "2nd place", "Uttarbanga Yoga Mahotsav"],
    ["2022–23", "Yoga Visharad", "Sarbabharatiya Sangeet-O-Sanskriti Parishad"]
  ],
  academics: [
    ["Appearing", "M.Sc.", "S-VYASA"],
    ["2025", "P.G. Diploma in Yoga (P.G.D.Y)", "Jadavpur University, 61.35%"],
    ["2024", "Yoga Instructor Course (Y.I.C)", "S-VYASA"],
    ["2024", "Graduation", "University of North Bengal, 67.28%"],
    ["2020", "Higher Secondary", "W.B.C.H.S.E, 87%"],
    ["2018", "Madhyamik", "W.B.B.S.E, 74.28%"]
  ],
  certificates: [
    p("cert-pgdy.jpg", "Diploma in Yoga, Jadavpur University"),
    p("cert-yic.jpg", "Yoga Instructor Course, S-VYASA"),
    p("cert-visharad.jpg", "Yoga Visharad"),
    p("cert-mahotsav.jpg", "2nd place, Uttarbanga Yoga Mahotsav 2023"),
    p("cert-sports1.jpg", "Participation, Yoga Sports Society"),
    p("cert-sports2.jpg", "Participation, Yoga Sports Society")
  ],
  competitions: [p("yoga-7-2026.jpeg", "Competition at Oum Yoga Peeth"), p("yoga-certificate-distribution-2.jpeg", "Certificate distribution"), p("yoga-certificate-distribution-1.jpeg", "Prize giving")],
  art: [p("art-2.jpg", "Shilpa (Fine Art) Visharad, 2020–21"), p("art6.jpg", "My artwork"), p("art5.jpg", "Art class")],
  treks: [p("mountain-trecking-1st-price.jpeg", "Mountain Trekking 1st Price")]
  // p("trek2.jpg", ""), p("trek-cert1.jpg", "Trekking certificate"), p("trek-prize1.jpg", "Trekking prize")
};
