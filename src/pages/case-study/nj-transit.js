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

// images
import njtransittrain from "../../../assets/capstone/nj-transit/nj-transit-train.jpg";
// TODO: import mid-fi screens, card sort, tree test, paper prototype, site map, etc.

/* ------------------------------------------------------------------ */
/*  Color system: one NJ Transit color per phase.                      */
/*  Full class strings so Tailwind keeps them in the build.            */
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

// Research = blue, Ideate = magenta, Design = orange
const PROCESS = [
  {
    name: "Research",
    id: "research",
    color: "blue",
    icon: faBookBookmark,
    steps: "Initial Usability Testing",
  },
  {
    name: "Ideate",
    id: "ideate",
    color: "magenta",
    icon: faLightbulb,
    steps: "Card Sorting · Tree Testing",
  },
  {
    name: "Design",
    id: "design",
    color: "orange",
    icon: faPenToSquare,
    steps: "Paper & Mid-Fi Prototypes",
  },
];

const wrap = "flex flex-col gap-y-8 md:mx-auto md:w-3/4";
const body = `text-2xl leading-relaxed ${interBody.className}`;

/* ------------------------------------------------------------------ */
/*  Small building blocks                                              */
/* ------------------------------------------------------------------ */

// Replaces the repeated <span className={`text-testwise-blue ${interBold.className}`}>
function Hl({ children, color = "blue" }) {
  return (
    <span className={`${THEME[color].text} ${interBold.className}`}>
      {children}
    </span>
  );
}

// Sub-heading inside a section (matches your Test Wise h3s)
function SubTitle({ children, color = "blue" }) {
  return (
    <h3
      className={`${THEME[color].text} text-4xl ${darkerGrotesqueTitle.className}`}
    >
      {children}
    </h3>
  );
}

// Numbered figure + caption + attribution. Click to zoom (your zoomImage util).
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
        <div className="w-full aspect-video bg-gray-100 rounded-xl flex items-center justify-center text-gray-400">
          [Figure {number} placeholder]
        </div>
      )}
      <figcaption className={`${interBody.className} text-lg text-gray-600`}>
        <span className={interBold.className}>Figure {number}.</span> {caption}{" "}
        <span className="italic">({credit})</span>
      </figcaption>
    </figure>
  );
}

// "What this changed" reflection box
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

// Process icons — same layout as Test Wise, each phase in its own color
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

  // TODO: fill with imported mid-fi screens
  const midFi = [];
  const paperPrototype = [];

  // Solution in Action — one row per design decision
  const solutions = [
    {
      title: "One Plan-to-Pay Flow",
      color: "orange",
      img: null,
      text: "[Search once, compare routes side by side, buy without leaving the site] — Why: 6 of 8 testers couldn't find ticketing",
    },
    {
      title: "Clearer Navigation",
      color: "magenta",
      img: null,
      text: "[Ticketing, Trip Planning, Status, FAQs replace “Services”] — Why: riders couldn't tell what “Services” held",
    },
    {
      title: "Info Where Riders Look",
      color: "blue",
      img: null,
      text: "[Stops under Status, Access Link on 3 pages, connecting transit one click away] — Why: riders looked in the wrong places",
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
              [Overview: broken plan-to-pay funnel → what you did → result]
            </p>
          </div>

          <div className={wrap}>
            <Title title="Design Process" color="text-nj-transit-magenta" />
            <ProcessIcons />
          </div>

          <div className={wrap}>
            <Title title="Outcome" color="text-nj-transit-orange" />
            <p
              className={body}
            >{`What you're seeing: [list the mid-fi screens]`}</p>
            <p
              className={`${interBody.className} italic text-md text-center pt-4`}
            >
              Click on each image to enlarge
            </p>
            <div className="flex flex-wrap justify-center gap-6">
              {midFi.map((img, index) => (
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

          {/* ============ PROBLEM / SOLUTION (two columns, like Test Wise) ============ */}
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
                [One-line problem statement]
              </p>
              <p className={body}>
                [The site treats <Hl>finding a ride</Hl> and{" "}
                <Hl>buying a ticket</Hl> as two separate tasks…]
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
                [One-line solution statement]
              </p>
              <p className={body}>[Short description of the redesign]</p>
            </div>
          </div>

          <div className={wrap}>
            <SubTitle color="blue">My Role</SubTitle>
            <p className={body}>
              [What YOU owned vs. the team · timeline · tools]
            </p>
            <SubTitle color="blue">Challenges</SubTitle>
            <p className={body}>[Constraints that stood in the way]</p>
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
                    Click on the image to enlarge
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
                    {/* alternate image left / right like Test Wise */}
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
            <p className={body}>
              {/* Descriptive link text, not "click here" */}
              [Link: “Explore the mid-fidelity prototype in Figma, from trip
              search to checkout”]
            </p>
          </div>

          <div className={wrap}>
            <SubTitle color="magenta">Design Process</SubTitle>
            <ProcessIcons />
            <p className={body}>
              [One-paragraph summary of the path from research to mid-fi]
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
            <p className={body}>[Method + why · 8 participants · the tasks]</p>
            <Figure
              number={1}
              caption="[What to notice]"
              credit="Created by the team"
            />
            <Takeaway color="blue">
              [0 of 8 comfortable · 7 of 8 failed the bus trip · 6 of 8 couldn't
              find tickets → the four focus areas]
            </Takeaway>
          </div>

          {/* ============ IDEATE (magenta) ============ */}
          <div className={wrap}>
            <Title title="Ideate" color="text-nj-transit-magenta" id="ideate" />

            <SubTitle color="magenta">Card Sorting</SubTitle>
            <p className={body}>[Open vs. closed sort · why both]</p>
            <Figure number={2} caption="[What to notice]" />
            <Takeaway color="magenta">
              [Same four groups every time → became the main tabs]
            </Takeaway>

            <SubTitle color="magenta">Tree Testing</SubTitle>
            <p className={body}>[Tasks · participants]</p>
            <Figure number={3} caption="[What to notice]" />
            <Takeaway color="magenta">
              [Elevator Status 93% vs. service near a location 21% → plain names
              over brand names]
            </Takeaway>

            <SubTitle color="magenta">Site Map</SubTitle>
            <Figure number={4} caption="[Seven-tab site map]" />
            <Takeaway color="magenta">
              [How the sort + tree results shaped the structure]
            </Takeaway>
          </div>

          {/* ============ DESIGN (orange) ============ */}
          <div className={wrap}>
            <Title title="Design" color="text-nj-transit-orange" id="design" />

            <SubTitle color="orange">Paper Prototype</SubTitle>
            <p className={body}>[7 pages · 5 riders · 8 tasks]</p>
          </div>
          {paperPrototype.length > 0 &&
            (width <= 767 ? (
              <MobileSlider sliderData={createImageArray(paperPrototype)} />
            ) : (
              <Slider sliderData={createImageArray(paperPrototype)} />
            ))}
          <div className={wrap}>
            <Takeaway color="orange">
              [Stops moved to Status · one route finder instead of three ·
              Access Link 40% → 5/5]
            </Takeaway>

            <SubTitle color="orange">Mid-Fidelity Prototype</SubTitle>
            <p className={body}>
              [What you refined and why: shelters, Status dead end, homepage
              planner]
            </p>
            {/* Optional: Figma embed like Test Wise */}
            {/* <iframe className="w-full h-[40rem]" title="Embedded NJ Transit mid-fi Figma prototype" src="" allowFullScreen /> */}
            <Takeaway color="orange">
              [What changed between paper and mid-fi]
            </Takeaway>
          </div>

          {/* ============ TAKEAWAYS ============ */}
          <div className={wrap}>
            <Title title="Project Takeaways" color="text-nj-transit-blue" />
            <SubTitle color="blue">Delivery & Reaction</SubTitle>
            <p className={body}>[How it was presented + feedback received]</p>
            <SubTitle color="magenta">Next Steps</SubTitle>
            <p className={body}>
              [On-site ticketing · real-time route finder · test with riders
              with accessibility needs]
            </p>
            <SubTitle color="orange">What I Learned</SubTitle>
            <p className={body}>
              [Lessons, tied to your direction as a designer]
            </p>
          </div>

          <CaseStudyFooter casestudy="NJ Transit" />
        </main>
      )}
      {showContent && <Footer width={width} />}
    </>
  );
}
