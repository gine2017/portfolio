import { useState } from "react";
import Head from "next/head";
import Image from "next/image";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBookBookmark,
  faLightbulb,
  faPenToSquare,
} from "@fortawesome/free-solid-svg-icons";
import Navbar from "@/components/navbar";
import MobileNav from "@/components/mobile-nav";
import Slider from "@/components/slider";
import MobileSlider from "@/components/mobile-slider";
import Title from "@/components/title";
import Stats from "@/components/stats";
import AutoScrollNavigator from "@/components/auto-scoll-navigator";
import Footer from "@/components/footer";
import CaseStudyFooter from "@/components/case-study-footer";
import useWindowSize from "@/hooks/useWindowSize";
import {
  zoomImage,
  darkerGrotesqueTitle,
  interBody,
  interBold,
  createImageArray,
  solutionInActionStyles,
} from "@/utils";

/* ================================================================== */
/*  IMAGES: the only thing left to fill in.                            */
/*  Import each file, then swap `null` for the import.                 */
/* ================================================================== */
import njtransittrain from "../../../assets/capstone/nj-transit/nj-transit-train.jpg";

const IMG = {
  // Solution in Action
  searchToTicket: null, // suggested routes + checkout
  navigation: null, // new nav bar / landing page
  infoWhereRidersLook: null, // Status page with Stations & Stops, or Access Link card
  // Research
  cardSortMatrix: null, // card sort report p.5 (similarity matrix by cluster)
  treeTestElevator: null, // tree test report p.12 (T8) or p.3 (key metrics)
  // Ideate / Design
  siteMap: null, // proposed site map
  midFiFlow: null, // suggested routes + checkout screens
};
const MID_FI_SCREENS = []; // Outcome gallery
const PAPER_PROTOTYPE = []; // Paper prototype slider
const FIGMA_PROTOTYPE_URL = ""; // link renders once set

/* ------------------------------------------------------------------ */
/*  Color system: one NJ Transit color per phase                       */
/* ------------------------------------------------------------------ */
const THEME = {
  blue: {
    hex: "#04529C",
    text: "text-nj-transit-blue",
    border: "border-nj-transit-blue",
    soft: "bg-nj-transit-blue/10",
  },
  magenta: {
    hex: "#BC228C",
    text: "text-nj-transit-magenta",
    border: "border-nj-transit-magenta",
    soft: "bg-nj-transit-magenta/10",
  },
  orange: {
    hex: "#F4823C",
    text: "text-nj-transit-orange",
    border: "border-nj-transit-orange",
    soft: "bg-nj-transit-orange/10",
  },
};

const PROCESS = [
  {
    name: "Research",
    id: "research",
    color: "blue",
    icon: faBookBookmark,
    steps: "Usability Testing · Card Sort · Tree Test",
  },
  {
    name: "Ideate",
    id: "ideate",
    color: "magenta",
    icon: faLightbulb,
    steps: "Site Map · Paper Prototype",
  },
  {
    name: "Design",
    id: "design",
    color: "orange",
    icon: faPenToSquare,
    steps: "Mid-Fidelity Prototype",
  },
];

const wrap = "flex flex-col gap-y-8 md:mx-auto md:w-3/4";
const body = `text-2xl leading-relaxed ${interBody.className}`;
const statsWrap = "flex flex-col gap-y-2 md:flex-row md:gap-x-0 md:mx-auto";

/* ------------------------------------------------------------------ */
/*  Data                                                               */
/* ------------------------------------------------------------------ */
// `suffix` defaults to "%" in <Stats>; "" for counts and fractions
const OVERVIEW_STATS = [
  {
    number: 75,
    text: "of testers couldn’t find ticketing on the current site",
  },
  { number: 50, text: "success rate on the current navigation" },
  { number: 75, text: "of tasks completed on our first paper prototype" },
  {
    number: 100,
    text: "of riders found Access Link in our prototype, up from 40%",
  },
];
const USABILITY_STATS = [
  { number: "0/8", suffix: "", text: "felt comfortable with the site" },
  { number: "7/8", suffix: "", text: "struggled to plan a bus trip" },
  { number: "6/8", suffix: "", text: "couldn’t find ticketing" },
];
const CARD_SORT_STATS = [
  { number: 16, suffix: "", text: "participants" },
  { number: 36, suffix: "", text: "cards" },
  { number: 44, text: "agreement once synonyms were merged, up from 19%" },
];
const TREE_TEST_STATS = [
  { number: 15, suffix: "", text: "participants" },
  { number: 8, suffix: "", text: "tasks" },
  { number: 50, text: "overall success" },
  { number: 21, text: "direct success" },
];
const PAPER_STATS = [
  { number: "6/8", suffix: "", text: "tasks completed" },
  { number: "5/5", suffix: "", text: "found Access Link, up from 40%" },
  { number: "0/5", suffix: "", text: "found bus stops with shelters" },
];

const TREE_TASKS = [
  { id: "T8", topic: "Elevator status", success: 93, direct: 67 },
  { id: "T2", topic: "Student ticket discounts", success: 80, direct: 33 },
  { id: "T4", topic: "Lost & found", success: 80, direct: 47 },
  { id: "T1", topic: "Paratransit (Access Link)", success: 40, direct: 13 },
  { id: "T5", topic: "Environmental regulations", success: 33, direct: 0 },
  { id: "T3", topic: "Bike policy", success: 27, direct: 7 },
  { id: "T6", topic: "Bus shelter information", success: 27, direct: 0 },
  { id: "T7", topic: "Service near a location", success: 20, direct: 0 },
];

const CARD_GROUPS = [
  {
    group: "Plan & track a trip",
    cards: "Schedules, Maps, Trip Planner, Station Info, MyBus",
    cohesion: 47,
  },
  {
    group: "Tickets & fares",
    cards: "Web Ticketing, Ticket Info, Deals and Discounts",
    cohesion: 51,
  },
  {
    group: "Status & alerts",
    cards: "Alerts, Status, Elevator Status, Sign up for Alerts",
    cohesion: 45,
  },
  {
    group: "Riding guides & policies",
    cards: "How To Ride, User Guides, Safety, Accessibility",
    cohesion: 43,
  },
  {
    group: "Contact & support",
    cards: "Contact, Customer Service, Lost and Found, FAQs",
    cohesion: 46,
  },
  {
    group: "About the agency",
    cards: "About Us, Our Agency, Press Releases, Resources",
    cohesion: 58,
  },
  {
    group: "“Services”",
    cards: "Services, Service near a location",
    cohesion: 44,
  },
];

const THROUGH_LINE = [
  {
    signal: "Trip Planner grouped with schedules, maps and stations",
    test: "Took 40–60% of first clicks on tasks it couldn’t answer",
    decision: "One Trip Planning tab for everything a commute needs",
  },
  {
    signal: "Access Link had no stable home (31%)",
    test: "40% success; most riders looked under Services",
    decision: "Plain-language card on three pages",
  },
  {
    signal: "“Services” only grouped with itself",
    test: "Overlapping labels led to dead ends",
    decision: "Remove the Services tab",
  },
  {
    signal: "Status + Elevator Status grouped (75%)",
    test: "Elevator Status: 93% via two branches",
    decision: "Place key items where each group of riders looks",
  },
];

const EIGHT_CHANGES = [
  [
    "Removed Services",
    "Split the catch-all and moved each item where it belongs.",
  ],
  ["Moved station info", "Stations and Stops now live under Status."],
  [
    "Added regional links",
    "One click to transit that connects with NJ Transit.",
  ],
  ["Added a Ticketing tab", "One home for buying tickets and fares."],
  ["Added an FAQs tab", "User guides and safety info for new riders."],
  [
    "Added a Trip Planning tab",
    "Everything a commute needs, plus one route finder.",
  ],
  ["Expanded Status", "The hub for live updates, by mode and line."],
  [
    "Cross-linked Access Link",
    "On Trip Planning, Customer Services and Accessibility.",
  ],
];

const MIDFI_TASKS = [
  [
    "Plan a trip",
    "Plan a trip from Manhattan to Trenton, NJ.",
    "Core search-to-ticket flow",
  ],
  [
    "Find Access Link",
    "Find a pick-up service for a grandmother with a disability.",
    "Cross-linking + plain labels",
  ],
  ["Student tickets", "Find student ticketing options.", "Ticketing tab"],
  [
    "Press releases",
    "As a journalist, find recent press releases.",
    "Edge case: About Us",
  ],
];

/* ------------------------------------------------------------------ */
/*  Building blocks                                                    */
/* ------------------------------------------------------------------ */
function Hl({ children, color = "blue" }) {
  return (
    <span className={`${THEME[color].text} ${interBold.className}`}>
      {children}
    </span>
  );
}

function SubTitle({ children, color = "blue" }) {
  return (
    <h3
      className={`${THEME[color].text} text-4xl ${darkerGrotesqueTitle.className}`}
    >
      {children}
    </h3>
  );
}

function Figure({ src, alt, number, caption, credit = "Created by me" }) {
  const [zoomed, setZoomed] = useState(false);
  return (
    <figure className="flex flex-col gap-y-3">
      {src ? (
        <div className="cursor-pointer" onClick={() => setZoomed((z) => !z)}>
          <Image
            src={src}
            alt={alt}
            className="w-full h-auto border-2 rounded-xl border-slate-200"
            style={zoomed ? zoomImage(true, true) : {}}
          />
        </div>
      ) : (
        <div className="w-full aspect-video bg-gray-100 rounded-xl" />
      )}
      <figcaption className={`${interBody.className} text-lg text-gray-600`}>
        <span className={interBold.className}>Figure {number}.</span> {caption}{" "}
        <span className="italic">({credit})</span>
      </figcaption>
    </figure>
  );
}

function TableCaption({ number, children, credit = "Created by me" }) {
  return (
    <p className={`${interBody.className} text-lg text-gray-600`}>
      <span className={interBold.className}>Table {number}.</span> {children}{" "}
      <span className="italic">({credit})</span>
    </p>
  );
}

function DataTable({ headers, rows, color = "blue" }) {
  return (
    <div className="overflow-x-auto">
      <table className={`${interBody.className} w-full text-lg text-left`}>
        <thead>
          <tr className={`border-b-2 ${THEME[color].border}`}>
            {headers.map((h) => (
              <th key={h} className={`${interBold.className} py-3 pr-4`}>
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((cells, i) => (
            <tr key={i} className="border-b border-slate-200 align-top">
              {cells.map((c, j) => (
                <td key={j} className="py-3 pr-4">
                  {c}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Takeaway({ color = "blue", children }) {
  const t = THEME[color];
  return (
    <div className={`border-l-4 ${t.border} ${t.soft} p-6 rounded-r-lg`}>
      <p className={`${interBold.className} ${t.text} text-xl mb-2`}>
        What this changed
      </p>
      <div className={body}>{children}</div>
    </div>
  );
}

function ProcessIcons() {
  return (
    <div className="flex flex-col gap-y-4 md:flex-row justify-evenly">
      {PROCESS.map(({ name, id, color, icon, steps }) => (
        <a key={id} href={`#${id}`} className="flex flex-col items-center">
          <FontAwesomeIcon icon={icon} size="4x" color={THEME[color].hex} />
          <p
            className={`text-3xl ${THEME[color].text} mt-4 text-center ${interBold.className}`}
          >
            {name}
          </p>
          <p className={`${interBody.className} text-center`}>{steps}</p>
        </a>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Page                                                               */
/* ------------------------------------------------------------------ */
export default function NJTransit() {
  const { width } = useWindowSize();
  const [showContent, setShowContent] = useState(true);
  const [zoomedOutcomeIndex, setZoomedOutcomeIndex] = useState(null);
  const [solutionZoom, setSolutionZoom] = useState(null);

  const updateContent = (state) => setShowContent(state);
  const handleClick = (i) =>
    setZoomedOutcomeIndex((prev) => (prev === i ? null : i));

  const solutions = [
    {
      title: "One Flow From Search to Ticket",
      color: "orange",
      img: IMG.searchToTicket,
      figure: 1,
      text: (
        <>
          Riders search once,{" "}
          <Hl color="orange">compare routes side by side</Hl>, and buy a ticket
          without leaving the site. <Hl color="orange">6 of 8 testers</Hl>{" "}
          couldn’t find ticketing on the current site.
        </>
      ),
    },
    {
      title: "Navigation Riders Can Read",
      color: "magenta",
      img: IMG.navigation,
      figure: 2,
      text: (
        <>
          The catch-all <Hl color="magenta">Services</Hl> menu is gone. Each tab
          is a group riders created in the card sort, and each opens a{" "}
          <Hl color="magenta">full landing page</Hl> instead of a hidden
          dropdown.
        </>
      ),
    },
    {
      title: "Information Where Riders Look",
      color: "blue",
      img: IMG.infoWhereRidersLook,
      figure: 3,
      text: (
        <>
          Stations and stops sit under <Hl>Status</Hl>, and <Hl>Access Link</Hl>{" "}
          appears on three pages. Items placed in two branches had the{" "}
          <Hl>highest success (93%)</Hl> in our tree test.
        </>
      ),
    },
  ];

  return (
    <>
      <Head>
        <title>NJ Transit Redesign Case Study</title>
      </Head>
      {width <= 767 ? <MobileNav updateContent={updateContent} /> : <Navbar />}

      {showContent && (
        <main className="mx-auto w-80% flex flex-col gap-y-20 mt-16 mb-48">
          {/* ============ HERO ============ */}
          <div className="h-[35rem] w-full relative bg-gradient-to-r from-nj-transit-orange via-nj-transit-magenta to-nj-transit-blue">
            <div className="px-4 flex flex-col md:flex-row justify-center items-center h-full gap-x-6">
              <div className="w-[15rem] h-[15rem] md:w-[40rem] md:h-[30rem] relative">
                <Image
                  src={njtransittrain}
                  alt="NJ Transit Train"
                  fill
                  style={{ objectFit: "contain" }}
                />
              </div>
            </div>
          </div>

          <h1
            className={`flex justify-center text-center text-nj-transit-blue ${darkerGrotesqueTitle.className} text-6xl`}
          >
            NJ Transit Website Redesign
          </h1>

          {/* ============ TL;DR ============ */}
          <div className={wrap}>
            <Title title="Overview" color="text-nj-transit-blue" />
            <p className={body}>
              NJ Transit’s website splits <Hl>planning a trip</Hl> and{" "}
              <Hl>buying a ticket</Hl> into two separate jobs, hidden behind
              vague menus. I pitched the redesign, and our team of four rebuilt
              the site around how riders actually think, ending in a prototype
              where riders can <Hl>search, plan and buy in one flow</Hl>.
            </p>
            <div className={statsWrap}>
              <Stats statsArray={OVERVIEW_STATS} color="text-nj-transit-blue" />
            </div>
          </div>

          <div className={wrap}>
            <Title title="Design Process" color="text-nj-transit-magenta" />
            <ProcessIcons />
          </div>

          <div className={wrap}>
            <Title title="Outcome" color="text-nj-transit-orange" />
            <p className={body}>
              {`What you're seeing: the new home page and navigation, suggested routes, checkout, and the redesigned Status, Trip Planning and Accessibility pages.`}
            </p>
            <p
              className={`${interBody.className} italic text-md text-center pt-4`}
            >
              Click on each image to enlarge
            </p>
            <div className="flex flex-wrap justify-center gap-6">
              {MID_FI_SCREENS.map((img, index) => (
                <div
                  key={index}
                  className="relative w-[45%] group cursor-pointer"
                  onClick={() => handleClick(index)}
                >
                  <Image
                    src={img}
                    alt="NJ Transit mid-fidelity screen"
                    className="object-contain w-full border-2 rounded-xl border-slate-200"
                    style={
                      zoomedOutcomeIndex === index ? zoomImage(true, true) : {}
                    }
                  />
                  <div className="absolute inset-0 bg-black bg-opacity-50 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
              ))}
            </div>
          </div>

          <div className={wrap}>
            <h3
              className={`text-nj-transit-blue text-5xl ${darkerGrotesqueTitle.className}`}
            >
              Want the full story?
            </h3>
            <p className={body}>Deep dive into my full design process below</p>
          </div>

          {/* ============ PROBLEM / SOLUTION ============ */}
          <div className="flex flex-col gap-y-8 md:flex-row gap-x-16">
            <div className="flex flex-col gap-y-8 flex-1">
              <h2
                className={`text-nj-transit-blue text-5xl ${darkerGrotesqueTitle.className}`}
              >
                Problem
              </h2>
              <p
                className={`text-2xl ${interBold.className} text-nj-transit-blue`}
              >
                The site fails at its main job: getting riders from a trip plan
                to a ticket.
              </p>
              <p className={body}>
                Finding a ride and buying a ticket live in different places,
                route tools are split across <Hl>three products</Hl>, and labels
                like <Hl>Services</Hl> don’t say what’s inside.
              </p>
            </div>
            <div className="flex flex-col gap-y-8 flex-1">
              <h2
                className={`text-nj-transit-magenta text-5xl ${darkerGrotesqueTitle.className}`}
              >
                Solution
              </h2>
              <p
                className={`text-2xl ${interBold.className} text-nj-transit-magenta`}
              >
                A task-based structure built from how riders group information.
              </p>
              <p className={body}>
                <Hl color="magenta">One route finder</Hl> that leads to
                checkout, navigation built from the card sort, and key items
                like <Hl color="magenta">Access Link</Hl> placed wherever riders
                look for them.
              </p>
            </div>
          </div>

          <div className={wrap}>
            <SubTitle color="blue">My Role</SubTitle>
            <p className={body}>
              <Hl>UX Researcher & Designer</Hl> on a team of four with Manvita
              Kona, Isaiah Brown and Matthew Henzy · INFO 643, Pratt Institute ·
              Fall 2026
            </p>
            <p className={body}>
              I pitched the NJ Transit idea, and the work from there was a true
              team effort: we recruited, ran studies and prototyped together. My
              individual focus:
            </p>
            <ul className={`${body} list-disc ml-12 flex flex-col gap-y-2`}>
              <li>Conducted my own user interviews</li>
              <li>
                Wrote the <Hl>card sort and tree test analysis reports</Hl>
              </li>
              <li>
                <Hl>Recalculated every figure from raw data</Hl> after catching
                errors in the tool’s summaries
              </li>
            </ul>
            <p className={body}>
              <Hl>Tools:</Hl> UX Metrics, Figma, paper prototyping
            </p>

            <SubTitle color="blue">Challenges</SubTitle>
            <ul className={`${body} list-disc ml-12 flex flex-col gap-y-2`}>
              <li>
                <Hl>No access to the back end:</Hl> checkout had to be designed
                for developers to connect later.
              </li>
              <li>
                <Hl>Unreliable tool summaries:</Hl> UX Metrics reported means as
                medians and split identical labels.
              </li>
              <li>
                <Hl>Internal jargon:</Hl> names like MyBus and Access Link meant
                riders were often guessing.
              </li>
            </ul>
          </div>

          {/* ============ SOLUTION IN ACTION ============ */}
          <div className="flex flex-col gap-y-8 w-full md:mx-auto">
            <Title title="Solution in Action" color="text-nj-transit-blue" />
            {solutions.map((s, i) => {
              const image = (
                <div
                  className="flex flex-col w-3/4"
                  onClick={() => setSolutionZoom((z) => (z === i ? null : i))}
                >
                  {s.img ? (
                    <Image
                      src={s.img}
                      alt={s.title}
                      className="w-full h-auto transition-all duration-300"
                      style={solutionZoom === i ? solutionInActionStyles : {}}
                    />
                  ) : (
                    <div className="w-full aspect-video bg-gray-100 rounded-xl" />
                  )}
                  <p
                    className={`${interBody.className} italic text-xl mb-4 text-center`}
                  >
                    Figure {s.figure} · Click on the image to enlarge
                  </p>
                </div>
              );
              const text = (
                <div>
                  <SubTitle color={s.color}>{s.title}</SubTitle>
                  <p className={`${body} mt-4`}>{s.text}</p>
                </div>
              );
              return (
                <div key={s.title}>
                  <div
                    className={`flex flex-col gap-y-16 xl:flex-row xl:gap-x-16 md:items-center ${
                      i < solutions.length - 1 ? "border-b-4" : ""
                    }`}
                  >
                    {i % 2 === 0 ? (
                      <>
                        {image}
                        {text}
                      </>
                    ) : (
                      <>
                        {text}
                        {image}
                      </>
                    )}
                  </div>
                  {solutionZoom === i && (
                    <div className="fixed top-0 left-0 w-screen h-dvh bg-bgWhite bg-opacity-50 z-[9998]" />
                  )}
                </div>
              );
            })}
          </div>

          <div className={wrap}>
            <SubTitle color="magenta">Design Process</SubTitle>
            <ProcessIcons />
            <p className={body}>
              We tested the current site, learned how riders group content (card
              sort) and where the structure breaks (tree test), then turned
              those findings into a new site map, a paper prototype and a mid-fi
              prototype.
            </p>
          </div>

          {width >= 767 && (
            <AutoScrollNavigator
              sections={PROCESS}
              fontColor={"nj-transit-blue"}
            />
          )}

          {/* ============ RESEARCH (blue) ============ */}
          <div className={wrap}>
            <Title
              title="Research"
              color="text-nj-transit-blue"
              id="research"
            />

            <SubTitle color="blue">Initial Usability Testing</SubTitle>
            <p className={body}>
              8 riders, mostly new to the site, tried everyday tasks like{" "}
              <Hl>planning a bus trip</Hl> and <Hl>buying a ticket</Hl>.
            </p>
            <div className={statsWrap}>
              <Stats
                statsArray={USABILITY_STATS}
                color="text-nj-transit-blue"
              />
            </div>
            <Takeaway color="blue">
              The problem was <Hl>structural</Hl>, not visual. That pointed us
              to card sorting and tree testing before designing any screens.
            </Takeaway>

            <SubTitle color="blue">Open Card Sort</SubTitle>
            <p className={body}>
              Riders sorted NJ Transit’s own labels into groups they named
              themselves. We piloted it first to make sure the setup was clear.
            </p>
            <div className={statsWrap}>
              <Stats
                statsArray={CARD_SORT_STATS}
                color="text-nj-transit-blue"
              />
            </div>
            <p className={body}>
              The tool scored agreement at just 19%, but that was{" "}
              <Hl>wording, not thinking</Hl>: “Ticketing” and “Tickets & Fares”
              counted as different groups. Merging synonyms revealed{" "}
              <Hl>seven clear groups</Hl> (Table 1).
            </p>
            <DataTable
              headers={["Group riders formed", "Example cards", "Cohesion"]}
              rows={CARD_GROUPS.map((g) => [
                <Hl key={g.group}>{g.group}</Hl>,
                g.cards,
                `${g.cohesion}%`,
              ])}
            />
            <TableCaption number={1}>
              Seven groups from the card sort. Cohesion is how often riders kept
              each group’s cards together.
            </TableCaption>
            <Figure
              src={IMG.cardSortMatrix}
              alt="Card sort similarity matrix grouped by cluster"
              number={4}
              caption="Similarity matrix grouped by cluster. Dark blocks are groups riders agreed on."
            />
            <Takeaway color="blue">
              Riders agreed on <Hl>what belongs together</Hl>, not{" "}
              <Hl>what to call it</Hl>, so labels became our main fix. Access
              Link and Services had no stable home.
            </Takeaway>

            <SubTitle color="blue">Tree Test</SubTitle>
            <p className={body}>
              Riders navigated a text-only version of the current site to
              complete 8 realistic tasks, like checking whether Trenton
              station’s elevators are running.
            </p>
            <div className={statsWrap}>
              <Stats
                statsArray={TREE_TEST_STATS}
                color="text-nj-transit-blue"
              />
            </div>
            <p className={body}>
              The 50% average hid a split:{" "}
              <Hl>transactional tasks worked (80–93%)</Hl>,{" "}
              <Hl color="magenta">informational tasks failed (20–40%)</Hl>.
            </p>
            <DataTable
              headers={["Task", "Success", "Direct"]}
              rows={TREE_TASKS.map((t) => [
                `${t.id} · ${t.topic}`,
                <Hl key={t.id} color={t.success >= 80 ? "blue" : "magenta"}>
                  {t.success}%
                </Hl>,
                `${t.direct}%`,
              ])}
            />
            <TableCaption number={2}>
              Tree test results by task, recalculated from raw data.
            </TableCaption>
            <Figure
              src={IMG.treeTestElevator}
              alt="Tree test results for the Elevator Status task"
              number={5}
              caption="Elevator Status, the best task: riders found it through two different branches."
            />
            <Takeaway color="blue">
              <ul className="list-disc ml-8 flex flex-col gap-y-2">
                <li>
                  <Hl>Trip Planner is a false attractor:</Hl> 21% of first
                  clicks, mostly on tasks it couldn’t answer.
                </li>
                <li>
                  <Hl>Similar labels cause dead ends:</Hl> “Station information”
                  vs. “Transit Information.”
                </li>
                <li>
                  <Hl>Two locations work:</Hl> Elevator Status hit 93%, a
                  pattern we reused for Access Link.
                </li>
              </ul>
            </Takeaway>

            <SubTitle color="blue">Connecting the Two Studies</SubTitle>
            <DataTable
              headers={["Card sort", "Tree test", "Decision"]}
              rows={THROUGH_LINE.map((r) => [
                r.signal,
                r.test,
                <Hl key={r.signal}>{r.decision}</Hl>,
              ])}
            />
            <TableCaption number={3}>
              Where both studies pointed to the same design decision.
            </TableCaption>
          </div>

          {/* ============ IDEATE (magenta) ============ */}
          <div className={wrap}>
            <Title title="Ideate" color="text-nj-transit-magenta" id="ideate" />

            <SubTitle color="magenta">From Card Sort to Site Map</SubTitle>
            <p className={body}>
              The card sort groups became our navigation. Three changes came
              straight from the tree test:
            </p>
            <ul className={`${body} list-disc ml-12 flex flex-col gap-y-2`}>
              <li>
                <Hl color="magenta">Stations & Stops</Hl> gave shelters and
                stations one clear home.
              </li>
              <li>
                <Hl color="magenta">Service Finder</Hl> went into Trip Planning,
                where riders already looked.
              </li>
              <li>
                <Hl color="magenta">Regulations & Bylaws</Hl> moved up to the
                first level of About Us.
              </li>
            </ul>
            <Figure
              src={IMG.siteMap}
              alt="Proposed NJ Transit site map"
              number={6}
              caption="Proposed site map. Services is gone, and Access Link and Elevator Status appear in more than one branch."
              credit="Created by the team"
            />

            <SubTitle color="magenta">Paper Prototype</SubTitle>
            <p className={body}>
              We sketched 7 pages and tested them with{" "}
              <Hl color="magenta">5 riders</Hl> on{" "}
              <Hl color="magenta">8 tasks</Hl>.
            </p>
          </div>
          {PAPER_PROTOTYPE.length > 0 &&
            (width <= 767 ? (
              <MobileSlider sliderData={createImageArray(PAPER_PROTOTYPE)} />
            ) : (
              <Slider sliderData={createImageArray(PAPER_PROTOTYPE)} />
            ))}
          <div className={wrap}>
            <div className={statsWrap}>
              <Stats statsArray={PAPER_STATS} color="text-nj-transit-magenta" />
            </div>
            <Takeaway color="magenta">
              <ul className="list-disc ml-8 flex flex-col gap-y-2">
                <li>
                  <Hl color="magenta">Biggest win:</Hl> a plain name for Access
                  Link took it from 40% to 5 of 5.
                </li>
                <li>
                  <Hl color="magenta">Moved stations to Status</Hl>, where
                  riders looked first.
                </li>
                <li>
                  <Hl color="magenta">Still broken:</Hl> shelters, Status as a
                  dead end, an unused home-page planner.
                </li>
              </ul>
            </Takeaway>
          </div>

          {/* ============ DESIGN (orange) ============ */}
          <div className={wrap}>
            <Title title="Design" color="text-nj-transit-orange" id="design" />

            <SubTitle color="orange">Mid-Fidelity Prototype</SubTitle>
            <p className={body}>
              The mid-fi fixed what paper testing left broken, through{" "}
              <Hl color="orange">eight changes</Hl>:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {EIGHT_CHANGES.map(([title, desc], i) => (
                <div
                  key={title}
                  className={`border-2 ${THEME.orange.border} rounded-xl p-5`}
                >
                  <p
                    className={`${darkerGrotesqueTitle.className} text-4xl ${THEME.orange.text}`}
                  >
                    {i + 1}
                  </p>
                  <p className={`${interBold.className} text-xl`}>{title}</p>
                  <p className={`${interBody.className} text-lg`}>{desc}</p>
                </div>
              ))}
            </div>
            <TableCaption number={4} credit="Created by the team">
              The eight navigation changes in the mid-fi prototype.
            </TableCaption>
            <Figure
              src={IMG.midFiFlow}
              alt="Suggested routes and checkout screens"
              number={7}
              caption="Suggested routes lead to checkout, carrying the rider’s route with them."
              credit="Created by the team"
            />
            <Takeaway color="orange">
              <ul className="list-disc ml-8 flex flex-col gap-y-2">
                <li>
                  <Hl color="orange">No more dead ends:</Hl> Status is now a
                  full landing page.
                </li>
                <li>
                  <Hl color="orange">Shelters have a home</Hl> in Stations &
                  Stops.
                </li>
                <li>
                  <Hl color="orange">The route finder comes first</Hl> on Home
                  and Trip Planning.
                </li>
              </ul>
            </Takeaway>

            <SubTitle color="orange">Usability Tasks</SubTitle>
            <DataTable
              color="orange"
              headers={["Task", "Scenario", "Tests"]}
              rows={MIDFI_TASKS.map(([task, scenario, tests]) => [
                <Hl key={task} color="orange">
                  {task}
                </Hl>,
                scenario,
                tests,
              ])}
            />
            <TableCaption number={5} credit="Created by the team">
              Tasks covering the main flow and edge cases.
            </TableCaption>
            {FIGMA_PROTOTYPE_URL && (
              <a
                href={FIGMA_PROTOTYPE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={`${body} ${THEME.orange.text} underline`}
              >
                Explore the mid-fi prototype in Figma, from planning a trip to
                checkout
              </a>
            )}
          </div>

          {/* ============ TAKEAWAYS ============ */}
          <div className={wrap}>
            <Title title="Project Takeaways" color="text-nj-transit-blue" />

            <SubTitle color="blue">Delivery</SubTitle>
            <p className={body}>
              We presented the redesign to our class and instructor as a
              stakeholder pitch, leading with the rider problem and the evidence
              behind each change.
            </p>

            <SubTitle color="magenta">Next Steps</SubTitle>
            <ul className={`${body} list-disc ml-12 flex flex-col gap-y-2`}>
              <li>
                <Hl color="magenta">Connect checkout</Hl> to NJ Transit’s ticket
                system
              </li>
              <li>
                <Hl color="magenta">Add real-time data</Hl> to the route finder
              </li>
              <li>
                <Hl color="magenta">Re-run the tree test</Hl> on the new
                structure
              </li>
              <li>
                <Hl color="magenta">Test with more riders</Hl>, including riders
                with accessibility needs
              </li>
            </ul>

            <SubTitle color="orange">What I Learned</SubTitle>
            <ul className={`${body} list-disc ml-12 flex flex-col gap-y-2`}>
              <li>
                <Hl color="orange">
                  Low agreement can mean a labeling problem
                </Hl>
                , not a structural one.
              </li>
              <li>
                <Hl color="orange">Check the raw data</Hl>, not just the tool’s
                summary.
              </li>
              <li>
                <Hl color="orange">Redundancy can be a feature</Hl> when it
                matches where people look.
              </li>
              <li>
                <Hl color="orange">Research makes design decisions stronger</Hl>
                : every tab here traces back to something riders did.
              </li>
            </ul>
          </div>

          <CaseStudyFooter casestudy="NJ Transit" />
        </main>
      )}
      {showContent && <Footer width={width} />}
    </>
  );
}
