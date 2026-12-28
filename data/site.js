/* ==========================================================================
   LSO 2027 website: general information            (file: data/site.js)
   --------------------------------------------------------------------------
   HOW TO EDIT
   - Change the text between the quotation marks "like this".
   - Keep the comma at the end of each line and after each closing } or ].
   - To hide something on the website, leave its text empty: "".
   - Save the file and refresh the browser to see the change.

   Speakers are edited in  data/speakers.js
   The day-by-day program in  data/schedule.js
   ========================================================================== */

window.LSO_SITE = {

  /* ---- The event -------------------------------------------------------- */
  shortName:  "LSO 2027",
  seriesName: "Large Scale Optimization",
  eventType:  "Summer School",          // shown after the series name
  year:       "2027",
  startDate:  "2027-04-12",             // first day, written as YYYY-MM-DD
  endDate:    "2027-04-18",             // last day
  city:       "Bengaluru",
  format:     "Lectures and hands-on computing sessions",
  speakerOrder: "first-name",           // "first-name" (A to Z) or "as-listed"
  summary:    "A week of lectures and hands-on sessions on solving very large optimization models.",

  /* The two host institutes, in the order they should appear.
     If a logo file is missing, the institute's name is shown instead. */
  hosts: [
    {
      short: "IIM Bangalore",
      name:  "Indian Institute of Management Bangalore",
      url:   "https://www.iimb.ac.in/",
      logo:  "images/logos/iimb-logo.svg"
    },
    {
      short: "IISc Bangalore",
      name:  "Indian Institute of Science",
      url:   "https://iisc.ac.in/",
      logo:  "images/logos/cistup-logo.png",
      logoOnDark: "images/logos/iisc-seal-white.png"
    }
  ],

  /* ---- About ------------------------------------------------------------- */
  about: [
    "LSO 2027 is the next edition of the Large Scale Optimization Summer School, a series that has run at IIM Indore, IIM Ahmedabad, IIT Kanpur, IIT Roorkee, IIT Bombay and IIT Delhi. This year it is hosted jointly by IIM Bangalore and IISc Bangalore.",
    "Optimization models from logistics, transportation, energy and operations are often too large to solve directly. The school teaches how to exploit their structure using relaxation, decomposition, cutting planes and column generation, through lectures by experts and hands-on computing sessions."
  ],

  /* Bullet points shown under the About text. icon: "trophy", "people" or ""
     for a plain dot. An empty list, [], leaves them out. */
  highlights: {
    intro: "This year's edition will also feature:",
    items: [
      { icon: "trophy", text: "A competition for participants of the summer school" },
      { icon: "people", text: "A networking and poster presentation session" }
    ]
  },

  audience: [
    "PhD and postgraduate students",
    "Faculty members",
    "Industry professionals and practitioners"
  ],

  /* ---- Online preparatory courses (its own section, after the program) -----
     intro:   one line shown under the heading ("" leaves it out).
     courses: in the order they run. A course that starts with "Hands-on:" gets
              a Hands-on label. With an empty list, [], only the intro line is
              shown. With no intro and no courses, the section and its menu
              link are hidden. */
  prepCourses: {
    intro: "Dates and details will be announced soon.",
    courses: [
      "Introduction to Linear Optimization and Modeling",
      "Hands-on: Solver Installation and Setup",
      "Linear Programming and the Simplex Method",
      "LP Duality, Reduced Costs, and Sensitivity Analysis",
      "Hands-on: Linear Programming",
      "Computational Complexity in Optimization"
    ]
  },

  /* ---- Registration ------------------------------------------------------ */
  registration: {
    status: "open",          // "soon" (not open yet), "open" or "closed"
    url:    "https://forms.gle/GDtmLHHdcZG5646fA",   // link to the application or registration form
    buttonText: {
      soon:   "Registration opens soon",
      open:   "Apply now",
      closed: "Registration closed"
    },
    intro: "Interested candidates can apply by filling out the [application form](https://forms.gle/GDtmLHHdcZG5646fA). Places are limited, so priority will be given to first-time LSO attendees and to participants who will benefit directly from the school in their current work.",
    keyDates: [
      { label: "Applications open",  date: "1 January 2027" },
      { label: "Applications close", date: "15 February 2027" },
      { label: "Selection results",  date: "Before 18 February 2027" },
      { label: "Summer school",      date: "12–18 April 2027" }
    ],
    fees: [
      { category: "Students",                               amount: "₹7,000" },
      { category: "Faculty",                                amount: "₹14,000" },
      { category: "Non-academic and industry participants", amount: "₹30,000" }
    ],
    feeNote:  "",            // e.g. "Fees include GST."
    includes: []             // e.g. ["Lectures and course material", "Lunch and refreshments"]
  },

  /* ---- Venue -------------------------------------------------------------- */
  venue: {
    intro: "",
    campuses: [
      {
        name:    "IIM Bangalore",
        fullName:"Indian Institute of Management Bangalore",
        address: "Bannerghatta Road, Bengaluru 560076",
        room:    "",                      // e.g. "Auditorium, Academic Block"
        photo:   "images/photos/iimb-1.jpg",
        mapUrl:  "https://www.google.com/maps/search/?api=1&query=IIM+Bangalore"
      },
      {
        name:    "IISc Bangalore",
        fullName:"Indian Institute of Science",
        address: "CV Raman Road, Bengaluru 560012",
        room:    "",
        photo:   "images/photos/IDS.jpg",
        photoPosition: "50% 0%",          // which part of the photo shows: left–right, then up–down
        mapUrl:  "https://www.google.com/maps/search/?api=1&query=CiSTUP%2C%20Indian%20Institute%20of%20Science%2C%20Bengaluru"   // opens CiSTUP, IISc
      }
    ],
    travel: [
      { mode: "By air",   text: "Bengaluru is served by Kempegowda International Airport (BLR)." },
      { mode: "By train", text: "The main railway stations are KSR Bengaluru City (SBC) and Yesvantpur Junction (YPR)." }
    ]
  },

  /* ---- Accommodation (its own section) ---------------------------------------
     Replace the text when details are known. Add options as
     { name: "IISc Guest House", details: "Shared rooms, Rs 500 per night", link: "https://..." } */
  accommodation: {
    intro: "Campus accommodation options will be available for an additional fee.",
    options: []
  },

  /* ---- Organizers ------------------------------------------------------------
     photo:      optional, e.g. "images/organizers/tarun-rambha.jpg" (square works best);
                 without it, the person's initials are shown.
     department: optional second line under the name, e.g. "Department of Civil Engineering".
     link:       optional personal or institute web page. */
  /* Organizers are shown in one row per affiliation, in the order the
     affiliations first appear here. Someone with affiliation "" goes in a
     last row without a heading. */
  organizers: [
    { name: "Reshma Chirayil Chandrasekharan", affiliation: "IIM Bangalore",  photo: "images/organizers/reshma.jpg",          link: "https://www.iimb.ac.in/user/225/reshma-chirayil-chandrasekharan" },
    { name: "Arjun Ramachandra",               affiliation: "IIM Bangalore",  photo: "images/organizers/arjun.jpg",           link: "https://www.iimb.ac.in/user/253/arjun-ramachandra" },
    { name: "Jitamitra Desai",                 affiliation: "IIM Bangalore",  photo: "images/organizers/jitamitra-desai.jpg", link: "https://www.iimb.ac.in/user/68/jitamitra-desai" },
    { name: "Ananth Krishnamurthy",            affiliation: "IIM Bangalore",  photo: "images/organizers/ananth.jpg",          link: "https://www.iimb.ac.in/user/180/ananth-krishnamurthy" },
    { name: "Minakshi Punam Mandal",           affiliation: "IIM Bangalore",  photo: "images/organizers/minakshi-mandal.jpg", link: "https://www.iimb.ac.in/user/269/minakshi-punam-mandal" },
    { name: "Abhay Sobhanan",                  affiliation: "IIM Bangalore",  photo: "images/organizers/abhay-sobhanan.jpg",  link: "https://www.iimb.ac.in/user/272/abhay-sobhanan" },
    { name: "Tarun Rambha",                    affiliation: "IISc Bangalore", photo: "images/organizers/tarun.jpg",           link: "https://cistup.iisc.ac.in/tarun/" },
    { name: "Prasant Misra",                   affiliation: "IISc Bangalore", photo: "images/organizers/prasant.jpg",         link: "https://sites.google.com/site/prasantmisra" },
    { name: "Rito Brata Nath",                 affiliation: "IISc Bangalore", department: "Postdoc", photo: "images/organizers/rito.jpg",    link: "https://ritonath.github.io/" },
    { name: "Shubham Keshri",                  affiliation: "IISc Bangalore", department: "Postdoc", photo: "images/organizers/shubham.jpg", link: "https://sites.google.com/view/shubham-keshri" }
  ],

  /* ---- Sponsors ---------------------------------------------------------------
     Add a logo inside the right group, or add a new group (for example
     { name: "Supported by", logos: [ ... ] }).
     openSlots = number of empty "your logo here" spaces to show (0 to hide). */
  sponsors: {
    groups: [
      {
        name: "Sponsors",
        logos: [
          { name: "IIM Bangalore", logo: "images/logos/iimb-logo.svg",  url: "https://www.iimb.ac.in/" },
          { name: "CiSTUP, IISc", logo: "images/logos/cistup-logo.png", url: "https://cistup.iisc.ac.in/" }
        ]
      }
    ],
    openSlots: 0,
    invite: "Interested in supporting LSO 2027? Write to the organizers."
  },

  /* ---- Contact ------------------------------------------------------------- */
  contact: {
    email: "",               // e.g. "lso2027@iisc.ac.in" (shown as a mail link)
    phone: "",
    note:  "For questions about the school, write to the organizers."
  },

  /* ---- Earlier editions (shown in the footer) ------------------------------ */
  pastEditions: [
    { year: "2026", host: "IIT Delhi",     url: "https://lso2026.iitd.ac.in/" },
    { year: "2026", host: "IIT Roorkee (Advanced School)", url: "https://www.iitr.ac.in/lso/" },
    { year: "2025", host: "IIT Bombay",    url: "https://www.ieor.iitb.ac.in/lso2025/" },
    { year: "2024", host: "IIT Roorkee",   url: "https://www.iitr.ac.in/lso/index_files/LSO_Brochure.pdf" },
    { year: "2023", host: "IIT Kanpur",    url: "https://iitk.ac.in/cce/courses/23-24/large-scale-optimization/index.php" },
    { year: "2022", host: "IIM Ahmedabad", url: "https://iima.ac.in/events/summer-school-large-scale-optimisation" },
    { year: "2019", host: "IIM Indore",    url: "https://www.iimidr.ac.in/?p=15822" }
  ]
};
