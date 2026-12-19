export const legislativeBodies = [
  {
    id: "county-council",
    label: "Montgomery County Council",
    group: "Montgomery County",
  },
  {
    id: "planning-board",
    label: "Montgomery County Planning Board",
    group: "Montgomery County",
  },
  {
    id: "hearing-examiner",
    label: "Hearing Examiner",
    group: "Montgomery County",
  },
  {
    id: "state-delegation",
    label: "Maryland State Delegation",
    group: "Maryland (State)",
  },
] as const;

export type LegislativeBodyId = (typeof legislativeBodies)[number]["id"];

export type Issue = {
  id: string;
  bodyId: LegislativeBodyId;
  title: string;
  position: string;
  status: string;
  summary: string;
  testimonyPdf?: string;
  youtubeUrl?: string;
  youtubeLabel?: string;
  homeBodyLabel?: string;
  homeSummary?: string;
  featuredOnHome?: boolean;
};

export const issues: Issue[] = [
  {
    id: "lma-h-164",
    bodyId: "hearing-examiner",
    title: "LMA H-164 – Olney Golf Park rezoning",
    position: "Oppose moving ahead before the Olney Master Plan is updated",
    status:
      "Pending. Pulte Home Company, LLC has asked to rezone 3414 Emory Church Road, Olney, from the Residential Estate (RE-2) zone to the Commercial Residential Neighborhood Floating Zone (CRNF). The Planning Board recommended approval, 4–1, on September 24, 2026. The Hearing Examiner held public hearings on November 2, 5, and 6, 2026. A recommendation is still pending, after which the County Council is expected to decide, likely in early 2027.",
    summary:
      "A rezoning of this scale in Olney should follow an update of the Olney Master Plan, which has guided this community since 2005. Neighbors deserve a current plan for Georgia Avenue, traffic, parks, and the character of the surrounding neighborhoods before the land is rezoned for a large townhouse development. I am not asking anyone to prejudge the evidence in the pending case; I am asking that the planning come first, so the decision can be measured against a plan the community has had a chance to revisit.",
  },
  {
    id: "bill-41-26",
    bodyId: "county-council",
    title:
      "Bill 41-26 – Landlord-Tenant Relations – Licensing Procedures and Fees – Accessory Dwelling Unit",
    position: "Oppose",
    status:
      "The County Council passed the bill, 10–1, on November 10, 2026. County Executive Marc Elrich vetoed it on November 23, 2026. A veto-override vote is scheduled for December 1, 2026. Lead sponsors: Council President Natali Fani-González and Councilmember Andrew Friedson.",
    summary:
      "I support accessory dwelling units — backyard cottages and in-law apartments — as one way to add housing in the communities where people already live and work. I oppose this bill’s licensing approach because it would drop the longstanding requirement that an owner live on the property, which I believe changes how these units are used and makes it easier for investors to buy a house, rent both dwellings, and take that home off the market for working families. We can expand ADUs, including with fee relief for units rented at affordable rates, and still keep an owner-occupancy rule, with a fair process for homeowners who have to be away for a time.",
  },
  {
    id: "bill-37-26",
    bodyId: "county-council",
    title: "Bill 37-26 – Disruptive Behavior – Public Facilities – Amendments",
    position: "Support",
    status:
      "Introduced July 21, 2026, by the Council President at the request of the County Executive. A public hearing was held September 22, 2026. No final Council vote is posted as of November 29, 2026. The bill is set to expire on December 7, 2026, if it is not enacted.",
    summary:
      "County libraries and other public buildings should be safe and welcoming for the people who work there and for everyone who uses them. I support giving the County a carefully limited tool to address serious disruptions for longer than the current 90-day maximum when that is truly needed. That authority should be used with a clear process and with care for people who rely on these places for help, so a longer order is a last resort, not the first one.",
    featuredOnHome: true,
    homeBodyLabel: "Montgomery County Council",
    homeSummary:
      "Bill 37-26 – Disruptive Behavior – Public Facilities – Amendments. Support. County libraries and other public buildings should be safe and welcoming for everyone, and I support giving the County a carefully limited, last-resort tool—with a clear process—to address serious disruptions beyond the current 90-day maximum.",
  },
  {
    id: "bill-48-26",
    bodyId: "county-council",
    title: "Bill 48-26 – Property Tax Credit – Public School Employees",
    position: "Support",
    status:
      "Introduced September 15, 2026, by Councilmember Kate Stewart. The Council tabled the bill on November 17, 2026. It is set to expire on December 7, 2026, if it is not taken up again.",
    summary:
      "The people who teach our children and staff our schools should be able to live in the county they serve. I support a targeted property tax credit, in line with the credit already available to certain first responders, for full-time Montgomery County Public Schools employees who own and occupy their homes here. It is one practical way to make staying in this community a little more possible for the people our students see every day.",
  },
  {
    id: "resolution-20-1049",
    bodyId: "county-council",
    title: "Resolution 20-1049 – North Branch Trail special appropriation (P871541)",
    position: "Support",
    status:
      "Adopted by the County Council on February 24, 2026. The resolution amended the FY25–30 Capital Improvements Program and approved a $2.9 million special appropriation to the FY26 capital budget for the Maryland-National Capital Park and Planning Commission, Department of Parks, North Branch Trail project ($900,000 in County general-obligation bonds and $2 million in federal aid). Lead sponsor: the County Council.",
    summary:
      "This appropriation kept a long-planned trail connection moving at Lake Frank and through Rock Creek Regional Park, including links toward Muncaster Mill Road and the Intercounty Connector Trail. Parks and trails are part of how neighbors get outside and get around. I support finishing this project and using federal aid to do it, rather than letting the opportunity lapse.",
  },
  {
    id: "lpprp-2027",
    bodyId: "planning-board",
    title:
      "Draft 2027 Land Preservation, Parks, and Recreation Plan (LPPRP), Item 5 (Includes Testimony)",
    position: 'Support the "Maintain" goal, with three asks',
    status:
      "Public hearing held by the Montgomery County Planning Board on December 17, 2026. Written testimony submitted December 15, 2026.",
    summary:
      'Residents want to maintain our existing parks—60 percent of respondents in the 2026 Park Experience Survey picked park maintenance and overall condition as the County\'s top focus for the next five years. I support the draft plan\'s "Maintain" goal, and I asked the Planning Board to address the roughly $50 million annual deferred maintenance gap identified by the County Council\'s Infrastructure Funding Workgroup, prioritize communities with fewer playground and trail options like Damascus, and tie the plan directly to the FY28 capital budget.',
    testimonyPdf: "/testimony/LPPRP-testimony-Thomas-Canavan-2026-12-17.pdf",
    featuredOnHome: true,
    homeBodyLabel: "Montgomery County Planning Board",
    homeSummary:
      'Draft 2027 Land Preservation, Parks, and Recreation Plan (LPPRP). Support the "Maintain" goal, with three asks. I asked the Board to address the roughly $50 million annual deferred maintenance gap, prioritize communities with fewer playground and trail options like Damascus, and tie the plan to the FY28 capital budget. Filed December 15, 2026.',
  },
  {
    id: "mc-1-27",
    bodyId: "state-delegation",
    title: "MC 1-27 – Board of Education – Elected Members – Compensation (Includes Testimony)",
    position: "Support",
    status:
      "Heard by the Montgomery County House and Senate Delegation on December 17, 2026; pending Delegation vote. Requested by Delegate Charkoudian. Written testimony submitted December 15, 2026.",
    summary:
      "Overseeing one of the largest school systems in the country is a year-round responsibility, yet elected Board members are currently paid $25,000 a year ($29,000 for the president), making it hard for working parents to afford to serve. MC 1-27 ties Board compensation to a clear, existing public benchmark—the salary of a General Assembly member at the start of a new term, with $10,000 more for the Board president—taking politics out of setting the number and opening the door for more working families to serve.",
    testimonyPdf: "/testimony/MC1-27-testimony-Thomas-Canavan.pdf",
  },
  {
    id: "mc-2-27",
    bodyId: "state-delegation",
    title: "MC 2-27 - Office of the Inspector General – Access to Public Records (Includes Testimony)",
    position: "Support",
    status:
      "November 29, 2026, with the Montgomery County House and Senate Delegation (hearing November 30, 2026)",
    summary:
      "The County established an inspector general so that someone independent of the agencies under review can examine waste, fraud, and abuse and report to the public. That only works if the office can obtain the records it is already authorized to inspect. I support a clear rule so access does not depend on the consent of the agency being examined, and so protected information does not become public simply because the office has seen it.",
    testimonyPdf: "/testimony/MC2-27-testimony-Thomas-Canavan.pdf",
  },
  {
    id: "mc-4-27",
    bodyId: "state-delegation",
    title: "MC 4-27 – Board of Education – Election of Members (Includes Testimony)",
    position: "Support",
    status:
      "Heard by the Montgomery County House and Senate Delegation on December 17, 2026; pending Delegation vote. Requested by Delegate Wu. Written testimony submitted December 15, 2026.",
    summary:
      "Under current law, roughly four in five votes in a district Board of Education race come from outside that district, meaning voters elsewhere in the county can decide who represents an Upcounty community like Olney. MC 4-27 lets only voters within each district choose their district representative, while keeping the two at-large seats elected countywide—just like the County Council—so families have the decisive say in who speaks for their schools without losing a countywide perspective.",
    testimonyPdf: "/testimony/MC4-27-testimony-Thomas-Canavan.pdf",
  },
  {
    id: "mc-6-27",
    bodyId: "state-delegation",
    title: "MC 6-27 – Montgomery County – Voting Methods (Includes Testimony)",
    position: "Support",
    status:
      "Heard by the Montgomery County House and Senate Delegation on December 17, 2026; pending Delegation vote. Requested by Delegate-Elect Tichy. Oral testimony delivered December 17, 2026.",
    summary:
      "MC 6-27 gives the County Council the option to adopt ranked-choice or approval voting for county elections, paired with a required public education campaign before any new method is used. Voters who have used ranked-choice voting—including in Takoma Park since 2007 and in New York City, where 96 percent of 991 Democratic primary voters surveyed in a 2025 SurveyUSA exit poll called their ballot simple to complete—say it is easy to use. In crowded primaries where winners regularly take around 40 percent, ranked-choice voting lets voters' next choices count while leaving any adoption and cost decisions with the County Council.",
    testimonyPdf: "/testimony/MC6-27-testimony-Thomas-Canavan.pdf",
    youtubeUrl: "https://www.youtube.com/watch?v=9toHjtZ8YyU&t=5104s",
    youtubeLabel: "Watch my testimony (1:25:04)",
    featuredOnHome: true,
    homeBodyLabel: "Maryland (State Delegation)",
    homeSummary:
      "Montgomery County – Voting Methods (MC 6-27). Support. Giving the County Council the option to adopt ranked-choice or approval voting—paired with required voter education—lets voters' next choices count in crowded primaries while leaving adoption and cost decisions with the Council. Oral testimony delivered December 17, 2026.",
  },
  {
    id: "mc-8-27",
    bodyId: "state-delegation",
    title: "MC 8-27 - Board of Education – Inventory and Sale of Real Property (Includes Testimony)",
    position: "Support, with amendment",
    status:
      "November 29, 2026, with the Montgomery County House and Senate Delegation (hearing November 30, 2026)",
    summary:
      "Inventorying unused school property and putting the proceeds into a school construction fund is a sensible way to take care of what we already own. Before any surplus site goes to a private buyer, I asked that the County or the Housing Opportunities Commission have a first chance to buy it at appraised fair market value, or take a long-term ground lease, for housing for teachers, police officers, firefighters, and other public servants. I also asked that we protect future school sites in growing communities like Olney and Damascus, rather than sell land we may need for a school later just because it is empty today.",
    testimonyPdf: "/testimony/MC8-27-testimony-Thomas-Canavan-ga3b.pdf",
  },
  {
    id: "mc-9-27",
    bodyId: "state-delegation",
    title: "MC 9-27 - Crosswalk Monitoring Systems (Includes Testimony)",
    position: "Support",
    status:
      "November 29, 2026, with the Montgomery County House and Senate Delegation (hearing November 30, 2026)",
    summary:
      "Roadway safety is one of the issues I hear about most often from neighbors in Olney and the mid-county, including traffic, crashes, and the safety of people on foot. I support giving the County a carefully limited tool to enforce the rule against failing to yield in a school-zone crosswalk. My support depends on keeping the guardrails in the draft: a $40 cap on the civil penalty, no points on a driving record, no contractor pay based on the number of tickets, public notice and a hearing, and a five-year sunset unless the General Assembly extends it.",
    testimonyPdf: "/testimony/MC9-27-testimony-Thomas-Canavan.pdf",
  },
  {
    id: "mc-10-27",
    bodyId: "state-delegation",
    title: "MC 10-27 – Montgomery County – Sheriff – Assistant Sheriffs (Includes Testimony)",
    position: "Support",
    status:
      "Heard by the Montgomery County House and Senate Delegation on December 17, 2026; pending Delegation vote. Requested by Delegate Vogel. Written testimony submitted December 15, 2026.",
    summary:
      "This is a modest, practical update that allows—without requiring—the Sheriff to appoint a third full-time assistant sheriff and designate a chief assistant sheriff as a clear second-in-command. That adds management capacity and makes the chain of command clearer for both staff and the public, while leaving any staffing or budget decisions with the Sheriff and the county budget process.",
    testimonyPdf: "/testimony/MC10-27-testimony-Thomas-Canavan.pdf",
  },
];

export const homeTestimony = issues.filter((issue) => issue.featuredOnHome);

export function bodyLabel(bodyId: LegislativeBodyId): string {
  return legislativeBodies.find((body) => body.id === bodyId)?.label ?? bodyId;
}

export function issueCode(title: string): string {
  if (title.includes("LPPRP")) return "Draft 2027 LPPRP";
  const match = title.match(
    /^(Bill \d+-\d+|MC \d+-\d+|LMA [A-Z]-\d+|Resolution [\d-]+)/,
  );
  return match?.[1] ?? title.split(/\s[–-]\s/)[0]?.trim() ?? title;
}
