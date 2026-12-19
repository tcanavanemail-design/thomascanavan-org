export type CalendarEvent = {
  id: string;
  title: string;
  start: string;
  end: string;
  location?: string;
  description?: string;
  infoUrl?: string;
};

export const calendarEvents: CalendarEvent[] = [
  {
    id: "eccab-meeting-2027-01-06",
    title: "East County Citizens Advisory Board (ECCAB) Meeting",
    start: "2027-01-07T00:00:00Z",
    end: "2027-01-07T02:00:00Z",
    location:
      "Eastern Montgomery Regional Services Center, 3300 Briggs Chaney Road, Silver Spring, MD 20904",
    description:
      "Monthly East County Citizens Advisory Board meeting. Open to the public with resident comment.",
  },
  {
    id: "our-moment-montgomery-district-7-2027-01-10",
    title:
      'County Executive Community Workshop — Council District 7 ("Our Moment Montgomery")',
    start: "2027-01-10T20:00:00Z",
    end: "2027-01-10T23:00:00Z",
    location: "Sherwood High School, 300 Olney Sandy Spring Road, Sandy Spring, MD",
    description:
      "District 7 community listening session hosted by the Office of the County Executive. Walk-ins welcome; registration opens soon.",
    infoUrl:
      "https://www.montgomerycountymd.gov/office-county-executive/our-moment-montgomery/community-engagement",
  },
  {
    id: "cwrpab-staff-recognition-night",
    title: "CWRPAB Staff Recognition Night",
    start: "2027-01-11T23:00:00Z",
    end: "2027-01-12T01:30:00Z",
  },
  {
    id: "goca-executive-board-2027-01-12",
    title: "Greater Olney Civic Association Executive Board Meeting",
    start: "2027-01-13T00:00:00Z",
    end: "2027-01-13T02:00:00Z",
  },
  {
    id: "mcdot-safe-routes-einstein-2027-01-13",
    title: "MCDOT Safe Routes to School Public Meeting (Albert Einstein HS Walkshed)",
    start: "2027-01-14T00:00:00Z",
    end: "2027-01-14T01:30:00Z",
    location:
      "Albert Einstein High School Cafeteria, 11135 Newport Mill Road, Kensington, MD",
    description:
      "Montgomery County Department of Transportation public meeting on pedestrian and sidewalk safety improvements. Written comments due Feb 12, 2027 at 6:00 PM.",
    infoUrl:
      "https://www.montgomerycountymd.gov/news/montgomery-county-host-person-public-meeting-safe-routes-school-safety-improvement-project-wednesday-jan-13-kensington",
  },
  {
    id: "damascus-main-street-kickoff",
    title: "Damascus Main Street Limited Master Plan Amendment Kick-Off Meeting",
    start: "2027-01-27T23:30:00Z",
    end: "2027-01-28T01:00:00Z",
    location: "Damascus High School, 25921 Ridge Road, Damascus, MD",
    description:
      "Montgomery Planning kick-off meeting for the Damascus Main Street Limited Master Plan Amendment. Open to the public.",
    infoUrl:
      "https://montgomeryplanning.org/2026/12/montgomery-county-planning-board-and-planning-department-announce-january-2027-calendar-of-events/",
  },
  {
    id: "womens-legislative-briefing-2027-01-30",
    title: "47th Annual Women's Legislative Briefing",
    start: "2027-01-30T16:30:00Z",
    end: "2027-01-30T22:00:00Z",
    location: "Universities at Shady Grove, 9630 Gudelsky Drive, Rockville, MD 20850",
    description:
      "Hosted by the Montgomery County Commission for Women. Registration opens at 11:30 AM; program begins at 12:30 PM. Tickets required (early bird $45 through Jan 22; $55 after).",
    infoUrl:
      "https://www.montgomerycountymd.gov/commission-women/2027-womens-legislative-briefing",
  },
  {
    id: "delegation-local-bill-hearing-2026-12-17",
    title: "Montgomery County Delegation Local-Bill Hearing",
    start: "2026-12-18T00:00:00Z",
    end: "2026-12-18T01:30:00Z",
  },
  {
    id: "cwrpab-meeting-2026-12-14",
    title: "CWRPAB Meeting",
    start: "2026-12-14T23:30:00Z",
    end: "2026-12-15T01:30:00Z",
  },
  {
    id: "mcdcc-holiday-party",
    title: "MCDCC Holiday Party",
    start: "2026-12-13T19:00:00Z",
    end: "2026-12-13T21:00:00Z",
  },
  {
    id: "committee-for-montgomery-legislative-breakfast",
    title: "Committee for Montgomery Legislative Breakfast",
    start: "2026-12-11T12:00:00Z",
    end: "2026-12-11T14:00:00Z",
  },
  {
    id: "goca-meeting-2026-12-08",
    title: "GOCA Meeting",
    start: "2026-12-09T00:00:00Z",
    end: "2026-12-09T02:00:00Z",
  },
  {
    id: "county-inauguration",
    title: "Montgomery County Executive and County Council Inauguration",
    start: "2026-12-07T16:00:00Z",
    end: "2026-12-07T18:00:00Z",
  },
  {
    id: "day-of-service",
    title: "Montgomery County Day of Service",
    start: "2026-12-05T16:00:00Z",
    end: "2026-12-05T18:00:00Z",
  },
  {
    id: "d14-holiday-party",
    title: "D14 Holiday Party",
    start: "2026-12-02T23:00:00Z",
    end: "2026-12-03T00:00:00Z",
  },
  {
    id: "moco-delegation-hearing-2026-11-30",
    title: "MoCo State Delegation Hearing",
    start: "2026-12-01T00:00:00Z",
    end: "2026-12-01T02:00:00Z",
  },
  {
    id: "garden-of-lights",
    title: "Garden of Lights at Brookside Gardens",
    start: "2026-11-24T22:30:00Z",
    end: "2026-11-25T00:30:00Z",
  },
  {
    id: "goca-officers-meeting-2026-11-23",
    title: "GOCA Officers Meeting",
    start: "2026-11-23T23:00:00Z",
    end: "2026-11-24T01:00:00Z",
  },
  {
    id: "history-happy-hour",
    title: "History Happy Hour - Sandy Spring Museum",
    start: "2026-11-19T23:30:00Z",
    end: "2026-11-20T01:00:00Z",
  },
  {
    id: "precinct-official-orientation",
    title: "Precinct Official Orientation",
    start: "2026-11-17T23:30:00Z",
    end: "2026-11-18T00:30:00Z",
  },
  {
    id: "moco-delegation-hearing-2026-11-16",
    title: "MoCo State Delegation Hearing",
    start: "2026-11-17T00:00:00Z",
    end: "2026-11-17T02:00:00Z",
  },
  {
    id: "goca-meeting-2026-11-10",
    title: "GOCA Meeting",
    start: "2026-11-11T00:00:00Z",
    end: "2026-11-11T02:00:00Z",
  },
  {
    id: "cwrpab-meeting-2026-11-09",
    title: "Countywide Rec and Park Advisory Board Meeting",
    start: "2026-11-09T23:30:00Z",
    end: "2026-11-10T01:30:00Z",
  },
  {
    id: "gettysburg",
    title: "Visit Gettysburg Battleground",
    start: "2026-11-07T18:00:00Z",
    end: "2026-11-07T21:00:00Z",
  },
  {
    id: "general-election-poll-coverage",
    title: "General Election Poll Coverage",
    start: "2026-11-03T21:00:00Z",
    end: "2026-11-04T01:00:00Z",
  },
  {
    id: "olney-civic-center-planning",
    title: "Olney Civic Center Planning Meeting",
    start: "2026-10-29T23:00:00Z",
    end: "2026-10-30T00:00:00Z",
  },
  {
    id: "doorknocking-2026-10-28",
    title: "Doorknocking",
    start: "2026-10-28T20:00:00Z",
    end: "2026-10-28T22:30:00Z",
  },
  {
    id: "early-poll-coverage",
    title: "Early Poll Coverage",
    start: "2026-10-26T17:00:00Z",
    end: "2026-10-26T20:00:00Z",
    location: "Midcounty Community Center",
  },
  {
    id: "goca-officers-committee-2026-10-22",
    title: "Greater Olney Civic Association - Officers Committee Meeting",
    start: "2026-10-22T23:00:00Z",
    end: "2026-10-23T01:00:00Z",
  },
  {
    id: "poll-coverage-volunteer-meeting",
    title: "Poll Coverage Volunteer Meeting",
    start: "2026-10-19T22:30:00Z",
    end: "2026-10-19T23:30:00Z",
  },
  {
    id: "olney-community-run-and-walk",
    title: "Olney Community Run and Walk - Sandy Spring Museum",
    start: "2026-10-18T15:00:00Z",
    end: "2026-10-18T16:00:00Z",
  },
  {
    id: "goca-executive-board-2026-10-13",
    title: "Greater Olney Civic Association - Executive Board Meeting",
    start: "2026-10-13T22:30:00Z",
    end: "2026-10-14T01:00:00Z",
  },
  {
    id: "mncppc-h2o-summit",
    title: "M-NCPPC H2O Summit",
    start: "2026-10-13T15:00:00Z",
    end: "2026-10-13T20:00:00Z",
  },
  {
    id: "recreation-parks-advisory-2026-10-12",
    title: "Countywide Recreation and Parks Advisory Meeting",
    start: "2026-10-12T22:30:00Z",
    end: "2026-10-12T23:30:00Z",
  },
  {
    id: "door-knocking-omar-lazo",
    title: "Door knocking - Omar Lazo - BOE Candidate",
    start: "2026-10-07T20:00:00Z",
    end: "2026-10-07T23:00:00Z",
  },
  {
    id: "goca-officers-meeting-2026-09-29",
    title: "Greater Olney Civic Association - Officers Meeting",
    start: "2026-09-29T23:00:00Z",
    end: "2026-09-30T01:00:00Z",
  },
  {
    id: "fara-landscape",
    title: "The New FARA Landscape: Risks, Rules, and Real-World Guidance",
    start: "2026-09-24T16:00:00Z",
    end: "2026-09-24T17:00:00Z",
  },
];
