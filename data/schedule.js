/* ==========================================================================
   LSO 2027 website: day-by-day program             (file: data/schedule.js)
   --------------------------------------------------------------------------
   PART 1: STANDARD TIME SLOTS
   Every day refers to these slots by their short name (s1, tea1, ...).
   Change a time here and it changes on every day that uses that slot.

   PART 2: THE DAYS
   Each session needs:
     slot:    one of the slot names from Part 1
              (or its own times instead:  start: "08:30", end: "09:00")
     title:   what the session is
     speaker: the speaker's name, exactly as written in data/speakers.js
              (for several speakers:  speakers: ["Name One", "Name Two"])
     type:    "lecture", "handson", "talk", "panel", "presentations",
              "break" or "other"  (sets the color and the small label)
   Optional:  room: "Lecture Hall 1",   details: "One line of extra text"

   To move one session on one day only, keep its slot and add a time:
     { slot: "s1", start: "09:30", title: "Lecture", type: "lecture" }

   To add a day, copy a whole day block { date: ... } and change the date.
   A day with  breakDay: true  is shown as a day without sessions.
   ========================================================================== */

window.LSO_SCHEDULE = {

  timeZoneNote: "",             // a line above the program, e.g. "All times are IST."; "" shows none
  timeFormat:   "24h",          // "24h" shows 14:00, "12h" shows 2:00 pm

  /* ---- PART 1: standard time slots -------------------------------------- */
  /* Six sessions of 65 min each, from 09:00 to 18:00: a 25-minute tea
     break after the first and the fifth session, 10-minute breaks between
     the other back-to-back sessions, and an 80-minute lunch. */
  slots: {
    s1:    { start: "09:00", end: "10:05" },
    tea1:  { start: "10:05", end: "10:30", title: "Tea break",   type: "break" },
    s2:    { start: "10:30", end: "11:35" },
    brk1:  { start: "11:35", end: "11:45", title: "Short break", type: "break" },
    s3:    { start: "11:45", end: "12:50" },
    lunch: { start: "12:50", end: "14:10", title: "Lunch",       type: "break" },
    s4:    { start: "14:10", end: "15:15" },
    brk2:  { start: "15:15", end: "15:25", title: "Short break", type: "break" },
    s5:    { start: "15:25", end: "16:30" },
    tea2:  { start: "16:30", end: "16:55", title: "Tea break",   type: "break" },
    s6:    { start: "16:55", end: "18:00" }
  },

  /* ---- PART 2: the days ---------------------------------------------------- */
  days: [

    { date: "2027-04-12",                       // Monday
      venue: "IIM Bangalore",
      sessions: [
        { start: "08:30", end: "09:00", title: "Registration", type: "other" },
        { slot: "s1",    title: "Opening Ceremony + LSO Challenge", type: "other" },
        { slot: "tea1" },
        { slot: "s2",    title: "Introduction to Integer Programming: LP vs. IP, Modeling and Applications", speaker: "", type: "lecture" },
        { slot: "brk1" },
        { slot: "s3",    title: "Hands-on: IP Modeling and Case Discussion", speaker: "", type: "handson" },
        { slot: "lunch" },
        { slot: "s4",    title: "Branch-and-Bound Algorithms", speaker: "", type: "lecture" },
        { slot: "brk2" },
        { slot: "s5",    title: "Strong vs Weak Formulations", speaker: "", type: "lecture" },
        { slot: "tea2" },
        { slot: "s6",    title: "Polyhedral Theory", speaker: "", type: "lecture" }
      ]
    },

    { date: "2027-04-13",                       // Tuesday
      venue: "IIM Bangalore",
      sessions: [
        { slot: "s1",    title: "Valid Inequalities and Cutting Planes", speaker: "", type: "lecture" },
        { slot: "tea1" },
        { slot: "s2",    title: "Branch-and-Cut Algorithms", speaker: "", type: "lecture" },
        { slot: "brk1" },
        { slot: "s3",    title: "Hands-on: Cutting Plane Methods", speaker: "", type: "handson" },
        { slot: "lunch" },
        { slot: "s4",    title: "Lagrangian Relaxation", speaker: "", type: "lecture" },
        { slot: "brk2" },
        { slot: "s5",    title: "Lagrangian Relaxation (contd.)", speaker: "", type: "lecture" },
        { slot: "tea2" },
        { slot: "s6",    title: "Hands-on: Lagrangian Relaxation", speaker: "", type: "handson" }
      ]
    },

    { date: "2027-04-14",                       // Wednesday
      venue: "IIM Bangalore",
      sessions: [
        { slot: "s1",    title: "Benders Decomposition", speaker: "", type: "lecture" },
        { slot: "tea1" },
        { slot: "s2",    title: "Benders Decomposition (contd.)", speaker: "", type: "lecture" },
        { slot: "brk1" },
        { slot: "s3",    title: "Hands-on: Benders Decomposition", speaker: "", type: "handson" },
        { slot: "lunch" },
        { slot: "s4",    title: "Column Generation", speaker: "", type: "lecture" },
        { slot: "brk2" },
        { slot: "s5",    title: "Hands-on: Column Generation", speaker: "", type: "handson" },
        { slot: "tea2" },
        { slot: "s6",    title: "Dantzig–Wolfe Decomposition", speaker: "", type: "lecture" }
      ]
    },

    { date: "2027-04-15",                       // Thursday: break
      breakDay: true,
      note: "Break day. There are no sessions on Thursday."
    },

    { date: "2027-04-16",                       // Friday
      venue: "IISc Bangalore",
      sessions: [
        { slot: "s1",    title: "Branch and Price", speaker: "", type: "lecture" },
        { slot: "tea1" },
        { slot: "s2",    title: "Hands-on: Branch and Price", speaker: "", type: "handson" },
        { slot: "brk1" },
        { slot: "s3",    title: "Introduction to Convex Optimization", speaker: "", type: "lecture" },
        { slot: "lunch" },
        { slot: "s4",    title: "Nonlinear Optimization", speaker: "", type: "lecture" },
        { slot: "brk2" },
        { slot: "s5",    title: "Mixed-Integer Nonlinear Programming (MINLP)", speaker: "", type: "lecture" },
        { slot: "tea2" },
        { slot: "s6",    title: "Hands-on: Nonlinear Optimization + MINLP", speaker: "", type: "handson" }
      ]
    },

    { date: "2027-04-17",                       // Saturday
      venue: "IISc Bangalore",
      sessions: [
        { slot: "s1",    title: "Introduction to Conic Optimization: SOCP and SDP", speaker: "", type: "lecture" },
        { slot: "tea1" },
        { slot: "s2",    title: "Robust Optimization and introduction to DRO", speaker: "", type: "lecture" },
        { slot: "brk1" },
        { slot: "s3",    title: "Hands-on: Robust Optimization", speaker: "", type: "handson" },
        { slot: "lunch" },
        { slot: "s4",    title: "Heuristics and Metaheuristics", speaker: "", type: "lecture" },
        { slot: "brk2" },
        { slot: "s5",    title: "Solving a large use-case", speaker: "", type: "lecture" },
        { slot: "tea2" },
        { slot: "s6",    title: "Solving a large use-case (contd.)", speaker: "", type: "lecture" }
      ]
    },

    { date: "2027-04-18",                       // Sunday
      venue: "IISc Bangalore",
      sessions: [
        { slot: "s1",    title: "Large Scale Routing", speaker: "", type: "lecture" },
        { slot: "tea1" },
        { slot: "s2",    title: "Bilevel Optimization", speaker: "", type: "lecture" },
        { slot: "brk1" },
        { slot: "s3",    title: "Large Scale Bin Packing", speaker: "", type: "lecture" },
        { slot: "lunch" },
        { slot: "s4",    title: "AI for Optimization: Learning-Augmented Optimization Algorithms", speaker: "", type: "lecture" },
        { slot: "brk2" },
        { slot: "s5",    title: "Hands-on: AI for Optimization", speaker: "", type: "handson" },
        { slot: "tea2" },
        { slot: "s6",    title: "Closing ceremony + challenge winner presentation", type: "other" }
      ]
    }

  ]
};
