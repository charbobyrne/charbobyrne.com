import { copyFile, mkdir, readFile, writeFile } from "node:fs/promises";

const SITE = "https://charlesbobyrne.com";

// GitHub Pages answers 404 for routes that only exist in React Router. Browsers
// still render them through 404.html, but link previews (LinkedIn, Slack) and
// search engines give up, so each public route gets its own index.html.
const PAGES = [
  { path: "hobbies", title: "Hobbies" },
  { path: "projects", title: "Projects" },
  { path: "projects/in-progress", title: "In-Progress Projects" },
  { path: "projects/ai", title: "AI Projects" },
  { path: "projects/electrical", title: "Electrical Engineering Projects" },
  { path: "projects/software", title: "Programming Projects" },
  { path: "projects/software/java", title: "Java Projects" },
  { path: "projects/software/c-cpp", title: "C/C++ Projects" },
  { path: "projects/software/python", title: "Python Projects" },
  { path: "projects/software/full-stack", title: "Full Stack Projects" },
  {
    path: "projects/morsekey",
    title: "MorseKey: Two-Way Morse Code System",
    description: "An ESP32 and a web app that send Morse code both ways. Senior design project by a three-person team.",
    image: "/assets/morsekey/web-interface.jpg",
  },
  {
    path: "projects/electrical/infrared-link",
    title: "Infrared Transmitter and Receiver",
    description: "A handheld infrared transmitter and analog receiver that reached 180 ft indoors and took 2nd place in a class competition.",
    image: "/assets/ir-link/receiver.jpg",
  },
  {
    path: "projects/electrical/web-connected-thermometer",
    title: "Web-Connected Dual-Sensor Thermometer",
    description: "An ESP32 thermometer with two removable probes, a local display, live web history and email alerts.",
    image: "/images/projects/thermometer/enclosure-exterior.jpg",
  },
  {
    path: "projects/electrical/parking-sensor",
    title: "Ultrasonic Parking Assistant",
    description: "An ATmega microcontroller that measures distance and warns with LEDs and a buzzer, written in embedded C.",
    image: "/assets/parking-sensor/hardware-setup.jpeg",
  },
  {
    path: "projects/electrical/iot-drone-controller",
    title: "Hand-and-Voice Controlled Drone Simulation",
    description: "Hand tilt and whistle pitch fly a simulated drone, using Arduino, Raspberry Pi, BLE and UDP.",
    image: "/assets/iot-drone/flight-viewer.png",
  },
  {
    path: "projects/electrical/custom-32-bit-processor",
    title: "Custom 32-bit Processor",
    description: "A multi-cycle CPU with a custom instruction set, built and tested in Verilog.",
  },
  {
    path: "projects/ai/operations-ai",
    title: "Operations AI",
    description: "A Python app that turns messy process data into checked simulation inputs. Code does the math, AI explains and critiques, and a person confirms.",
    image: "/assets/operations-ai/report-cards.png",
  },
  {
    path: "projects/ai/play-store-review-analysis",
    title: "Play Store Review Analysis",
    description: "A local AI app that answers plain-English questions about a large set of app reviews.",
  },
];

const escapeAttribute = (text) =>
  text.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;");

const template = await readFile("dist/index.html", "utf8");
const titleTag = /<title>.*?<\/title>/;
if (!titleTag.test(template)) throw new Error("dist/index.html has no <title> to replace");

await copyFile("dist/index.html", "dist/404.html");

for (const { path, title, description, image } of PAGES) {
  const fullTitle = escapeAttribute(`${title} | Charles B O'Byrne`);
  const tags = [
    `<title>${fullTitle}</title>`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:title" content="${escapeAttribute(title)}" />`,
    `<meta property="og:url" content="${SITE}/${path}/" />`,
  ];
  if (description) {
    tags.push(`<meta name="description" content="${escapeAttribute(description)}" />`);
    tags.push(`<meta property="og:description" content="${escapeAttribute(description)}" />`);
  }
  if (image) {
    tags.push(`<meta property="og:image" content="${SITE}${image}" />`);
    tags.push(`<meta name="twitter:card" content="summary_large_image" />`);
  }
  await mkdir(`dist/${path}`, { recursive: true });
  await writeFile(`dist/${path}/index.html`, template.replace(titleTag, () => tags.join("\n    ")));
}
