/* ==========================================================================
   LSO 2027 website: speakers                    (file: data/speakers.js)
   --------------------------------------------------------------------------
   The list below is last year's speakers (LSO 2025, IIT Bombay) with the
   affiliations listed on that website. Edit it into this year's list.

   The website sorts speakers alphabetically by first name automatically
   (set speakerOrder in data/site.js to "as-listed" to keep this file's order).

   TO ADD A SPEAKER
   1. Put their photo in the folder  images/speakers/
      (a square photo of at least 400 x 400 pixels works best; JPG or PNG).
   2. Copy a block (from { to },), paste it into the list and fill it in.
   3. Save and refresh the browser.
   Without a photo, the speaker's initials are shown.

   TO REMOVE A SPEAKER
   Delete their block, or write  hidden: true  inside it to hide it.

   The name must match the name used in data/schedule.js, so that the
   speaker's sessions are linked to their card automatically.

   All fields:
   {
     name:        "Firstname Lastname",
     affiliation: "Institute or company",
     photo:       "images/speakers/firstname-lastname.jpg",
     link:        "https://their-homepage.example.org",
     topic:       "What they will teach, e.g. Column generation",
     bio:         "One or two sentences about the speaker.",
     hidden:      false
   },
   Optional: photoPosition: "50% 20%" moves the crop if a face is cut off.
   ========================================================================== */

window.LSO_SPEAKERS = [

  { name: "Ankur Sinha",                      affiliation: "IIM Ahmedabad",              photo: "" },
  { name: "Ashutosh Mahajan",                 affiliation: "IIT Bombay",                 photo: "" },
  { name: "Divya Padmanabhan",                affiliation: "IIT Goa",                    photo: "" },
  { name: "Faiz Hamid",                       affiliation: "IIT Kanpur",                 photo: "" },
  { name: "Guneshwar Anand",                  affiliation: "IIM Visakhapatnam",          photo: "" },
  { name: "Manu Gupta",                       affiliation: "IIT Roorkee",                photo: "" },
  { name: "Narayan Rangaraj",                 affiliation: "IIT Bombay",                 photo: "" },
  { name: "Reshma Chirayil Chandrasekharan",  affiliation: "IIM Bangalore",              photo: "" },
  { name: "Sachin Jayaswal",                  affiliation: "IIM Ahmedabad",              photo: "" },
  { name: "Saurabh Chandra",                  affiliation: "IIM Indore",                 photo: "" },
  { name: "Shubham Keshri",                   affiliation: "IIT Kanpur",                 photo: "" },
  { name: "Shuvabrata Chakraborty",           affiliation: "IIM Raipur",                 photo: "" },
  { name: "Sriram Sankaranarayanan",          affiliation: "Indian School of Business",  photo: "" },
  { name: "Vishnu Narayanan",                 affiliation: "IIT Bombay",                 photo: "" },
  { name: "Yogesh Agarwal",                   affiliation: "IIM Lucknow (retired)",      photo: "" }

];
