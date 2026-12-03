import { withBasePath } from "@/lib/public-paths";
import type { Entry, Note } from "./data";
import kairosArchitecture from "../assets/kairos/architecture.png";
import kairosOlympus from "../assets/kairos/olympus.png";
import tarquinSensorRender from "../assets/tarquin/sensor-render.png";
import tarquinProcessorRender from "../assets/tarquin/processor-render.png";
import vacuumServo from "../assets/robot-joint-vacuum-testing/feetech-chamber.jpg";
import vacuumJoint from "../assets/robot-joint-vacuum-testing/robot-joint-chamber.jpg";
import olanzapineTitleScreen from "../assets/olanzapine/title-screen.png";
import olanzapinePeephole from "../assets/olanzapine/peephole.png";
import olanzapineBedroom from "../assets/olanzapine/bedroom.png";
import olanzapineMedicationChoice from "../assets/olanzapine/medication-choice.png";
import carbonaraPlate from "../assets/carbonara/plate.jpg";
import carbonaraOverhead from "../assets/carbonara/overhead.jpg";
import carbonaraCloseUp from "../assets/carbonara/close-up.jpg";
import frenchOmelettePlate from "../assets/french-omelette/plate.jpg";
import fullEnglishPlate from "../assets/full-english-breakfast/plate.jpg";
import fullEnglishSide from "../assets/full-english-breakfast/side.jpg";
import fullEnglishCloseUp from "../assets/full-english-breakfast/close-up.jpg";
import butterChickenPlate from "../assets/butter-chicken/plate.jpg";
import butterChickenSide from "../assets/butter-chicken/side.jpg";
import butterChickenCloseUp from "../assets/butter-chicken/close-up.jpg";
import margheritaWhole from "../assets/pizza-margherita/whole.jpg";
import margheritaCloseUp from "../assets/pizza-margherita/close-up.jpg";
import steakPlate from "../assets/steak/plate.jpg";
import steakSlices from "../assets/steak/slices.jpg";
import steakSauce from "../assets/steak/sauce.jpg";
import cresNearLiftoff from "../assets/project-cres/near-liftoff.png";
import cresWorkshop from "../assets/project-cres/workshop.jpg";
import cresMascot from "../assets/project-cres/mascot.jpg";
import cresAscent from "../assets/project-cres/ascent.jpg";
import cresRecovery from "../assets/project-cres/recovery.jpg";
import cresTeam from "../assets/project-cres/team.jpg";
import irwLaunchField from "../assets/international-rocket-week/launch-field.jpg";
import irwRocket from "../assets/international-rocket-week/rocket-on-the-moor.jpg";
import irwRecovery from "../assets/international-rocket-week/recovery.jpg";
import irwWatching from "../assets/international-rocket-week/watching-the-field.jpg";
import irwCamp from "../assets/international-rocket-week/at-camp.jpg";
import irwTeam from "../assets/international-rocket-week/team-at-night.jpg";
import irwCampfire from "../assets/international-rocket-week/campfire.jpg";
import irwMoonlight from "../assets/international-rocket-week/moonlight.jpg";
import topologyExtracted from "../assets/topology-optimised-structures-ml/figure-10.jpg";
import topologyParametric from "../assets/topology-optimised-structures-ml/figure-14.jpg";
import topologyComparison from "../assets/topology-optimised-structures-ml/figure-17.jpg";
import vacuumModelSequence from "../assets/robot-joint-vacuum-testing/model-sequence.png";
import wildfireSupervisor from "../assets/wildfire-onboard-processing/supervisory-fsm.png";
import wildfireDelivery from "../assets/wildfire-onboard-processing/delivery-waterfall.png";
import wildfireIntegrationExample from "../assets/wildfire-onboard-processing/paper-integration-example.png";
import wildfireMemoryTraces from "../assets/wildfire-onboard-processing/paper-memory-traces.png";

export const PORTFOLIO_ENTRIES: Entry[] = [
  {
    slug: "tarquin",
    title: "Tarquin",
    date: "2026-11",
    publishedAt: "2026-12-03",
    type: "engineering project",
    status: "in-progress",
    summary: "A four-face Sun sensor for GU Orbit’s Tarquin platform, and an experiment in routing its circuit boards with AI agents.",
    body: `How does a tiny satellite tell which way the Sun is? Imagine a light shining on a box. A face pointing straight at the light receives more than one at an angle. Compare the readings from opposite faces and you can estimate which way the light is coming from. That’s the principle behind the Sun sensor I designed for Tarquin, GU Orbit’s student platform for testing how magnetic actuators turn a small satellite about one axis.

I designed one photodiode board to use on four sides and a separate processor board to read the four voltages in sequence. An off-the-shelf Raspberry Pi Pico was longer than the nominal 50 mm side of a PocketQube, so I designed around the RP2040 chip itself, using a provisional 42 mm square layout. I also put the C reference estimator in a browser simulation. The simulation knows where it put the light source. The estimator works from the four timed readings, so I can compare its answer with the angle I set.

I used AI agents to help route the printed circuit boards in KiCad. A schematic tells you which pins connect. Routing means finding room for those connections as copper tracks, with widths and clearances a workshop can actually make. The tools I looked at enter at different points. Diode starts with schematics written in code and generates KiCad layout files. PCBRouteAgent, a research prototype, plans routes and uses KiCad’s router to draw the tracks. On Tarquin, the board designs passed KiCad’s electrical and layout checks under the project’s saved rules.

Under the simulated lighting and timing assumptions, the largest errors in the nominal software tests were at most 0.34°. In one of the report’s tests, shading a face made the estimator report 8.22° for a source at 30°, with the result still marked valid. The browser demo lets you explore the same kind of error with its Shade XP setting. The handover sets out what to measure on the physical assembly, including the amplifier gain, the time it takes to read all four channels and the effect of shadows.

Tarquin made me wonder how far that change could go. A custom CPU or GPU also takes chip design, verification, fabrication and packaging. If more of that work becomes accessible to someone working from their bedroom, what processors would they build? And where might a small team find room to compete with a company like NVIDIA?`,
    lenses: ["engineer"],
    tags: ["satellites", "PCB design", "simulation"],
    links: [
      { label: "try the interactive sun sensor simulation", href: withBasePath("/demos/tarquin.html") },
      { label: "diode pcb tooling", href: "https://github.com/diodeinc/pcb" },
      { label: "pcbrouteagent research preprint", href: "https://arxiv.org/abs/2611.08175v2" },
    ],
    media: [
      { kind: "image", src: tarquinSensorRender, alt: "KiCad render of a sensor board with a photodiode and four-pin connector", caption: "One sensor board design is reused on four faces." },
      { kind: "image", src: tarquinProcessorRender, alt: "KiCad render of the processor board with an RP2040 and four sensor connectors", caption: "The processor board reads all four sensor channels." },
    ],
  },
  {
    slug: "atlas",
    title: "A.T.L.A.S.",
    date: "2026-11",
    publishedAt: "2026-12-03",
    type: "infrastructure",
    status: "active",
    summary: "Six machines brought back into service to keep my assistant available and host this portfolio.",
    body: `I wanted to reach KAIROS the way Tony Stark reaches JARVIS from whichever suit he’s wearing. In my case, the suits were my laptop and my phone. The idea was to give my assistant a machine it could keep running on, so I could pick up from either device.

I started with a small Dell my dad had won in a shop raffle. When I showed him what I was doing, he remembered a pile of computers he’d been given after a company closed. They’d been sitting in the garage for years. I spent two or three days cleaning them up, finding screens, getting the machines to boot and deciding what each one could do.

That became A.T.L.A.S., six machines running Arch Linux. KAIROS moved from the Dell to a tower I named Splinter. The Dell took the name Casey Jones, and I named four other servers after the Ninja Turtles themselves. Those four give me extra machines to send separate jobs to. April, the mini PC, got the job of hosting this portfolio.

There’s something satisfying about opening this site on my phone and knowing it came from one of those machines. I started out looking for somewhere to run an assistant. I ended up with a small home infrastructure and a use for hardware that had been gathering dust.`,
    lenses: ["engineer"],
    tags: ["self-hosting", "Arch Linux", "hardware reuse"],
    related: ["kairos"],
    media: [],
  },
  {
    slug: "kairos",
    title: "K.A.I.R.O.S.",
    date: "2026-11",
    publishedAt: "2026-12-03",
    type: "AI system",
    status: "active",
    summary: "My attempt to build a personal AI assistant with a team of agents and a memory they can use.",
    body: `I left university with a degree in AI and a nagging sense that everyone on my feed could do more with it than I could. My friend Arthur Renard once asked whether I’d rather compete with a million people for a thousand euros a month or with a thousand people for a million a year. I remembered it as a question about where to build expertise. I had the foundations and wanted a project that would make me use them. So I tried, again, to build my own JARVIS.

The first time I tried to write it myself, I barely knew where to start. This time I found OpenClaw and Hermes, and a friend’s father showed me how he’d used OpenCode to build a database for the electronics in his house. I went home and ran Qwen on my Mac with Ollama, then got Hermes working with it. Once I could hold the model fixed and change the tools around it, I could see what the harness was doing. It gave the model somewhere to look for files, tools to call and a way to act on an answer.

For a while I tried to build an app that switched harnesses depending on the job. The more I worked on it, the more familiar the app looked. Finding OpenMausBot gave me an environment I could build on, and Andrej Karpathy’s LLM Wiki gave me a way to make what the assistant learned carry over to the next task. KAIROS can look up a page, follow it back to its sources and use it in the current job. Reviewed updates go into the wiki through a publisher called IRIS.

I organised the work around three roles. An orchestrator decides what needs doing, an executor does it, and a validator checks the result against what was asked. The executor can use a model running locally through Ollama when it’s available, with a cloud option for other work. The overview shows how the active system and the wiki fit together, and the OLYMPUS diagram zooms in on the agents and their harnesses.

The setup screen for ChatGPT’s Dot gave me a useful checklist for a personal assistant. It puts email, calendar, contacts and documents on one screen. With KAIROS, the parts I use most are the follow-up on messages and the research brief. I can see what needs a reply, and the brief sometimes brings me something I genuinely wouldn’t have found on my own. A lot of the work still involves my judgment. For a hard coding problem, I sometimes get further by going straight to a coding agent. Every hand-off and layer of instruction takes up some of the context the model could have used on the problem itself. Learning when those layers earn their place has become part of building KAIROS.`,
    lenses: ["engineer", "entrepreneur"],
    tags: ["AI agents", "local inference", "knowledge management"],
    links: [
      { label: "andrej karpathy’s llm wiki", href: "https://gist.github.com/karpathy/442a6bf555914893e9891c11519de94f" },
    ],
    media: [
      { kind: "image", src: kairosArchitecture, alt: "UML overview of OLYMPUS, IRIS and MNEMOSYNE, showing the read and publication paths", caption: "KAIROS reads the wiki directly and publishes reviewed changes through IRIS." },
      { kind: "image", src: kairosOlympus, alt: "UML diagram of OLYMPUS showing the bot team, agent roles, harnesses and models", caption: "An OLYMPUS design snapshot from November 2026, showing how planning, execution and validation fit together." },
    ],
    related: ["atlas"],
  },
  {
    slug: "midas",
    title: "M.I.D.A.S.",
    date: "2026-11",
    publishedAt: "2026-12-03",
    type: "research project",
    status: "in-progress",
    summary: "An experiment in whether an AI forecast can hold up as a trading decision.",
    body: `I’d just learned about recurrent neural networks (RNNs), which can carry information from one step in a sequence to the next. Then I thought about stock prices. Today’s price comes after yesterday’s, and the order matters. Could a model learn enough from that history to tell me where the price was headed? If it were easy, surely everyone would know. Then again, why would someone who’d found a way tell everyone? That was the starting point for M.I.D.A.S., short for Market Intelligence for Data-driven Allocation Systems.

I thought I understood the stock market until I had to simulate buying a share. A company can raise money by issuing shares. When investors trade those shares later, the buyer pays the seller. The line on the chart records the prices at which those trades happened. If I set a maximum price of £100 and the lowest available offer is £101, my order has to wait for a seller at £100 or less. A market order can usually go through quickly at the available price.

The next price depends on what buyers and sellers are willing to do with the information they have. That’s what interested me about taking the other side of the prevailing mood. If everyone expects a drop and I have reason to think they’re missing something, I might buy while the market is bearish. If everyone expects a rise and I think that optimism is misplaced, I might sell while it’s bullish. Getting that right consistently is hard. In one study of day trading in Taiwan from 1992 to 2006, about one in five of the more active day traders outperformed the study’s market benchmark after costs in a typical year.

I also learned how easy it is to make a test on past prices look convincing. A model can fit quirks of the years it trained on and fall apart on new data. A test can accidentally let tomorrow’s prices into today’s decision. A language model may have seen the events during training. And a strategy that looks profitable on paper can lose money once you count what each trade costs. In Henry Zhang’s audit of research on trading with language models, 38 of the 75 papers that ran a trading test deducted no trading costs.

In one of my own simulations, I changed what the model predicted to match the period the position would actually earn a return. Its probability forecasts scored slightly better, while the strategy’s returns got worse. In a separate test, a €1 minimum commission per order was enough to wipe out the strongest strategies’ historical advantage over the S&P 500 benchmark on a €100 starting balance.

I’m still curious whether I can build a strategy with even a small edge after costs. For my own long-term investing, I’m more comfortable putting a fixed amount into a fund that tracks an index like the S&P 500 or Nasdaq-100 at regular intervals. I started M.I.D.A.S. wanting to predict the next move. What I learned was how much work it takes to show that a prediction was worth acting on.`,
    lenses: ["engineer", "investor"],
    tags: ["machine learning", "quantitative trading", "simulation"],
    links: [
      { label: "how market and limit orders work", href: "https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins-14" },
      { label: "barber et al. on day trading in taiwan", href: "https://escholarship.org/uc/item/7k75v0qx" },
      { label: "henry zhang’s audit of language-model trading research", href: "https://arxiv.org/abs/2611.18934" },
    ],
    media: [],
  },
  {
    slug: "topology-optimised-structures-ml",
    title:
      "Accelerating structural analysis of topology-optimised structures using machine learning",
    date: "2024-05-02",
    publishedAt: "2026-12-03",
    type: "research report",
    status: "historical",
    summary: "My first research project tested whether machine learning could speed up a structural simulation in Abaqus.",
    body: `At school I was used to doing well. At Nottingham I was far from home, studying in English and finding my feet in a different university system. By my third year I knew I would finish the degree, but I’d stopped expecting to excel. Then my project supervisor, James Rouse, told me he thought I had a knack for research and asked if I’d considered doing more of it. I’m still grateful that he saw something beyond my grades. Between this project and building a rocket with Project Cres, I started to get my confidence back.

Take a car suspension arm and ask where you can remove material while keeping it stiff. That’s the idea behind topology optimisation. The resulting shape may have branches and junctions that take a fine mesh to simulate. I kept seeing smaller shapes in the arm, including junctions that looked like a T or a K. Could I learn how those pieces behaved from simulations I’d already run, then use that knowledge to analyse the whole part?

I took the idea all the way through Abaqus. I optimised the arm, picked out substructures, then ran coarse and fine simulations on them. I trained a regression model to estimate the local stresses from the coarse runs. The next question was whether Abaqus could use those estimates. I turned the predictions into loads and applied them where the substructures joined the rest of the arm. That gave me a complete simulation I could compare with a conventional fine-mesh run.

The predictions went into the solver and the simulation ran. The full run took longer and gave a less faithful picture of the stresses than the reference run. Having both runs to compare gave me somewhere to go next. I could improve the training data and revisit how I turned predicted stresses into loads, knowing I could test either change on the whole part.

I still think about this when I start a project. If I’m building a car, I want to get the wheels, chassis and engine working together before I spend a year making a beautiful wheel. Once the car moves, I can see what to improve. I carried that lesson into my master’s project, when I had to design a way to test whether a robotics motor could be used in space.`,
    lenses: ["engineer"],
    tags: ["structural analysis", "machine learning", "finite element analysis"],
    related: ["project-cres", "robot-joint-vacuum-testing"],
    media: [
      { kind: "image", src: topologyExtracted, alt: "Irregular T-shaped section extracted from the optimised suspension arm", caption: "The T-shaped section extracted from the optimised arm. Dissertation, figure 10." },
      { kind: "image", src: topologyParametric, alt: "Simplified T-shaped geometry with a visible finite-element mesh", caption: "The parametric version of the same T-shaped section. Dissertation, figure 14." },
      { kind: "image", src: topologyComparison, alt: "Abaqus stress plots of the intact control arm and the model using predicted loads", caption: "The reference run is on the left and the run using predicted loads is on the right. The colour scales differ. Dissertation, figure 17." },
    ],
  },
  {
    slug: "robot-joint-vacuum-testing",
    title: "Vacuum testing of an igus® robotic joint for space-relevant applications",
    date: "2026-08",
    publishedAt: "2026-12-03",
    type: "research report",
    status: "historical",
    summary: "For my master’s at Glasgow, I built a test rig and used a thermal model to guide vacuum tests on a commercial robot joint.",
    body: `I met Gilles Bailet at a student society event in Glasgow. I heard a French accent and went over to ask if he spoke French. We got talking about his research in additive manufacturing. Gilles could talk about putting factories in orbit with the same seriousness as he talked about building the equipment they’d need. Later he showed me a robot joint and asked, “Could I use this in space?” I had two months to find out what I could.

A motor warms up as it works. On a bench, some of that heat goes into the air. In a vacuum chamber, it has to leave by other paths, including through the fixture that holds the motor. I started by modelling where the heat would go, then built a rig around a cheaper Feetech servo so I could try the experiment on hardware. I tested it on the bench and in the chamber, and used those measurements to refine the model and the test method. Then I calibrated the model for the igus joint, used it to plan a safe range for the tests, and ran the joint on the bench and in vacuum. I used the measurements to update the model again, producing a prototype digital twin tied to the conditions I’d tested.

At Nottingham I’d learned to get an experiment working from end to end before improving individual parts. Here that meant printing some of the fixture parts in plastic so I could assemble the rig and run the tests within the two months. With a working setup in hand, I could ask a more precise question for a follow-up: what changes if those parts are made in metal?

About two days before the deadline, I shorted something during a test. I was exhausted. I went home, called my mum in tears and told her I wouldn’t finish. She helped me get back on my feet. The next morning I pulled out the spares I’d bought and went knocking on doors for the rest. The doctoral students I’d got to know could point me in the right direction. Through the student societies I knew how to print my own parts and had access to labs after hours. A year of saying yes to things came in handy in those last two days.

I finished the experiments and got an A5 for the project. I’d hoped to follow it with a doctorate at the European Space Agency. The agency was on board, but the university funding didn’t come through. It’s still the most complete piece of engineering I’ve done. Gilles gave me a question, and by the end I’d built an experiment that could start to answer it.`,
    lenses: ["engineer"],
    tags: ["robotics", "vacuum testing", "thermal modelling"],
    media: [
      { kind: "image", src: vacuumServo, alt: "Feetech servo test assembly on a fixture inside the vacuum chamber", caption: "The lower-cost servo setup used to develop the test method. MSc dissertation, figure 25." },
      { kind: "image", src: vacuumJoint, alt: "Orange and black robotic joint mounted on a blue fixture inside the vacuum chamber", caption: "The igus robot joint installed in the chamber. MSc dissertation, figure 30(a)." },
      { kind: "image", src: vacuumModelSequence, alt: "Diagram tracing the model from the initial literature-based estimate through servo and robot-joint testing to the prototype digital twin", caption: "The test sequence shows where measurements enter the model. MSc dissertation, figure 14." },
    ],
    related: ["topology-optimised-structures-ml"],
  },
  {
    slug: "wildfire-onboard-processing",
    title:
      "Efficient onboard processing: an AI-enabled onboard pre-processing and compression methodology for wildfire risk assessment on small satellites",
    date: "2026-10-08",
    publishedAt: "2026-12-03",
    type: "research paper",
    status: "historical",
    summary: "I worked on the software that ran GU Orbit’s image segmentation and compression pipeline on a Jetson Nano.",
    body: `GU Orbit’s software team put out a call for help. The abstract had been accepted for IAC 2026, and the deadline for the paper was getting close. I read the message and asked ChatGPT whether a software team would have any use for me. I’d written code and run it on Arduinos and Raspberry Pis, but I still felt out of place volunteering for a software project. I said yes anyway.

If a small satellite has only so much data it can send back to Earth, what should it keep from each image? We wanted to give more of that budget to the areas that mattered for assessing wildfire risk. The model labels land cover such as forest and farmland, then those labels help the compressor decide where to preserve detail. I wrote the pipeline that brought the pieces together and let us compare compression methods by file size and how much information could be recovered. I was already back in Belgium. Begli Saparaliev, who led the project, had the Jetson Nano in Glasgow and ran the code on the board.

Bernd Porr’s Real Time Embedded Programming course was one of my favourites at Glasgow. He taught me what it takes to write good code for a real machine with timing constraints. He calls himself a systems architect on his website. I’d like to have his level of experience one day, including the judgment he brings to using AI because he understands the code it gives him. Bernd, if you read this, thank you.

I think I first encountered finite-state machines in Euan McGookin’s robotics class. I used one here to make the sequence explicit. The software checks an image, runs segmentation, checks the resulting mask, selects regions, then compresses and saves the output. If a stage fails, the software can tell you where it stopped. I could test that sequence with predictable substitutes before adding the team’s segmentation model and the real encoders.

Two codecs completed the full test on one image on the Jetson Nano, but their outputs were still larger than the JPEG we started with. A third codec ran on its own. In the full run, the process stopped after segmentation with very little memory available. For that image, we could store the map of land-cover labels in much less space and still recover every predicted label. That gave us a smaller way to send the map when the map itself was what we needed.

I helped write up the study. About three weeks earlier, I’d been wondering whether the team needed me at all. I ended up listed as second author, just after Begli. I’d found a way to contribute by getting the pieces to run together so we could find out what actually worked.

Begli presented our paper at the IAC. I want to become a research engineer. For a long time I’d imagined what it would feel like to look up my own work on Google Scholar or have a DOI I could point to. This was my first paper, and Begli made it possible. Thank you, Begli, for giving me the chance to take that first step. I hope we get to publish more papers together.`,
    lenses: ["engineer"],
    tags: ["embedded systems", "Earth observation", "image compression"],
    links: [
      { label: "read the iac 2026 paper", href: "https://eprints.gla.ac.uk/398835/" },
      { label: "bernd porr’s website", href: "https://www.berndporr.me.uk/" },
      { label: "euan mcgookin at the university of glasgow", href: "https://www.gla.ac.uk/schools/engineering/staff/euanmcgookin/" },
    ],
    media: [
      { kind: "image", src: wildfireSupervisor, alt: "GU Orbit development diagram showing the supervisory state machine, Jetson Nano pipeline, and ground evaluation", caption: "The architecture diagram shows which stages run on the Jetson Nano and how the ground software evaluates the output." },
      { kind: "image", src: wildfireDelivery, alt: "GU Orbit development plan from specification through requirements, architecture, integration, Jetson testing, and study evidence", caption: "The delivery plan puts tests of the core pipeline before integration with the model and codecs." },
      { kind: "image", src: wildfireIntegrationExample, alt: "Four panels show the input photo, predicted land-cover labels, selected vegetation, and the reconstructed mask", caption: "One input image, the model’s labels, the selected vegetation, and the reconstructed label map. GU Orbit’s IAC 2026 study, figure 1." },
      { kind: "image", src: wildfireMemoryTraces, alt: "Four plots of process and available system memory for CCSDS and SVG, each tested alone and in the full pipeline", caption: "Memory use when each encoder ran on its own and in the full pipeline. GU Orbit’s IAC 2026 study, figure 2." },
    ],
  },
  {
    slug: "flow-radio",
    title: "Flow Radio",
    date: "2024-09-24",
    publishedAt: "2026-12-03",
    type: "radio broadcast",
    status: "historical",
    summary: "Flow Radio played my track Found Me a Queen, featuring Valaga, on Graf’hit 94.9 FM.",
    body: `Before I met Valentin Cerfeuillet, someone at work told me he was one of the few people they knew who was as sharp as I was. I was an apprentice in France, and I took it as a threat to my unofficial job as the resident genius. Then he arrived. He was so easy to get along with, and so often seemed to know where I was going before I had finished explaining, that we quickly became close friends. His father, Philippe Cerfeuillet, is a chef from Sologne with a Wikipedia page of his own.

When Valentin came to visit me in Nottingham, he said he had wanted to make music for a long time and had no idea where to begin. I told him about making music with Nil in Oxford, when we used a sock as a pop filter. This time I hung a pair of wired earphones in a wardrobe and used their microphone. The wardrobe helped keep the sound from bouncing around the room. We put on a beat and started recording. I worked out the vocal melodies and my part, and Valentin wanted to try singing. We recorded and mixed it as we went. I touched up a few things later and kept a copy in my Apple Music library.

The track was Found Me a Queen, with me as Mike and Valentin featuring as Valaga. Later he told me we had been on the radio. I thought he was winding me up until he showed me the replay. On 24 September 2024, he introduced our track on Flow Radio on Graf’hit, describing how it moved between English and French. The song that started with earphones dangling in a wardrobe had made it onto the radio. I could tick that one off the bucket list.

Valentin, if you ever read this, you mean a lot to me. You’ve always inspired me and pushed me to go further. Big up, mate. Whatever you’re up to these days, I’m rooting for you. Let’s make another track whenever you want. But I hope the next thing we publish together is a scientific paper. ;)`,
    lenses: ["artist"],
    tags: ["music", "radio", "rap"],
    role: "Lead artist (Mike). Valaga features on the track and introduces it on Flow Radio.",
    outcome: "Found Me a Queen was broadcast on Graf’hit 94.9 FM.",
    links: [
      { label: "flow radio replay", href: "https://grafhit.net/emission/flow-radio/diffusion-du-24-septembre-2024-3/" },
    ],
    media: [],
  },
  {
    slug: "spacecraft-records",
    title: "Spacecraft Records",
    date: "",
    publishedAt: "2026-12-03",
    type: "music label",
    status: "historical",
    summary: "An independent Belgian label built around a simple idea: share the work around a release so artists have more time to write.",
    body: `When I started rapping in Belgium, I realised that writing was the part I wanted to spend my time on. A release had a whole other side to it: finding a beat, finding somewhere to record, getting the track mixed and mastered, putting it out and keeping up with social media. I started making music with Adrien Renard (Eido), who had a knack for turning an idea into something people could join. His group Bob Gang started around a shared taste for music and bucket hats and went on to organise a festival. While we were making music together, we started talking about a label that could take on the work around a release.

We had very little money, but we knew how to do different things. I handled websites and social media. Adrien brought his experience organising events. Sweaky and ALK Traz made beats. Robin De Potter handled art direction and Yann Terry did graphic design. Krusty, Ian, Kalsifer, Pysnoo and DOVA were among the artists around the project. The idea was to do for one another what none of us could afford to hire a whole team to do. We started around 2017 or 2018 as Spaceship Crew, a rap crew in the spirit of Nekfeu’s S-Crew. When the crew became a label, we called it Spaceship Records. We later changed the name to Spacecraft Records after realising Burna Boy was already releasing music under the Spaceship name. We weren’t about to pick a fight with Burna Boy.

We started building a merch shop with the idea that sales could pay for the next release: distribution through DistroKid, the Shopify subscription, web hosting and tools such as FL Studio. If we could cover those costs, the artists could keep making and releasing music. That was the goal.

I put the label on hold to focus on my studies. If I pick it up again, I’d like to work with artists who are starting out where I’m from, and give them a place to write and record while a team handles the rest.`,
    lenses: ["artist", "entrepreneur"],
    tags: ["music", "record-label", "independent-music"],
    role: "Founder. Website and social media.",
    outcome: "Built a label website and started a merch shop. The project is on hiatus.",
    links: [
      { label: "original label website", href: "https://thewebbutbeyond.wixsite.com/spacecraftrecords" },
    ],
    media: [],
  },
  {
    slug: "project-cres",
    title: "Project Cres",
    date: "2024-07-12",
    publishedAt: "2026-12-03",
    type: "rocketry project",
    status: "historical",
    summary: "My first rocket: ASPIRE, built with Project Cres at Nottingham and flown at MACH-24.",
    body: `I spent much of my first two years at Nottingham keeping to myself and letting my degree carry me along. By the time I came back from my placement for my final year, I wanted to do something with the time I had left. Then Alex Hartshorn stood up in front of us and said there were students at Nottingham building rockets, and they needed people. I barely knew anyone there, so going over to ask about it felt like a big step. I joined the rocketry team in the university’s air and space society and started in avionics.

There might have been fifty of us at the start. By the time the ground test was approaching, I remember being alone in the lab. Patryk Chlopek couldn’t make the test, so I called Alex. I don’t remember his exact words, but the question he left me with has stuck: if nobody does it, who will? Over the next twenty-four hours I got to know the rocket as a whole. Rujul Wankhede, Oliver Le Gon and I went to the test and saw it through. After that, my work went beyond avionics. I started thinking and working across the rocket as a system.

We improvised a stand for the ground test from an X-shaped part left over from 3D printing. It looked rough, so I drew a bull face on it, a nod to the Chicago Bulls. Our makeshift stand had become the team mascot. Thanks, mascot.

Six of us went to MACH-24 at Machrihanish: Patryk, Rujul, Oliver, Dominic Wilson, Alex and me. As Dom once said, where there’s a Wilson, there’s a way. I still couldn’t quite believe the rocket would fly. I knew how much work we’d put into it, and I also knew that teams I looked up to had missed their launches that day. Then ours lifted off. At apogee, the parachute opened. I can still remember how years of doubting what I could do seemed to lift all at once. I’d joined a team to take a rocket to a competition, and there it was in the sky. It was the first time I felt I’d seen something like that through.

The team gave me the morning off after the launch. They did the presentation while I was still in the arms of Morpheus. I’m grateful to the whole team, and to Harsh Vardhan Rana, who was the society president. A special shout-out to Marcus Cheng, who worked on the electronics with me and became a close friend through the project. I saw how hard he worked to find a role after graduation, and I was so happy for him when he joined Dassault Systèmes. Marcus, I hope life is treating you well. You deserve it.

Ryan Kalhor deserves a shout-out of his own. He was Patryk’s right hand and kept the team together. He thought of things the rest of us missed and put in late nights making sure they got done. As far as I’m concerned, there would have been no Project Cres without Ryan.

This was the project that made me believe I could do real work as an engineer.`,
    lenses: ["engineer"],
    tags: ["rocketry", "avionics", "systems-engineering"],
    role: "Avionics, systems integration, assembly coordination and ground testing.",
    outcome: "ASPIRE flew at MACH-24 on 12 July 2024, reached 2,694 m and placed fourth in Category 2.",
    links: [
      { label: "project cres", href: "https://www.linkedin.com/company/project-cres/about/" },
      { label: "alex hartshorn", href: "https://www.linkedin.com/in/alex-hartshorn-2818572a1/" },
      { label: "patryk chlopek", href: "https://www.linkedin.com/in/patryk-chlopek/" },
      { label: "harsh vardhan rana", href: "https://www.linkedin.com/in/harshvardhan-rana/" },
      { label: "rujul wankhede", href: "https://www.linkedin.com/in/rujul-wankhede/" },
      { label: "oliver le gon", href: "https://www.linkedin.com/in/oliverlegon/" },
      { label: "dominic wilson", href: "https://www.linkedin.com/in/dominic-wilson-951303196/" },
      { label: "marcus cheng", href: "https://www.linkedin.com/in/marcus-cheng-ck/" },
      { label: "ryan kalhor", href: "https://www.linkedin.com/in/ryankalhor/" },
    ],
    media: [
      { kind: "image", src: cresNearLiftoff, alt: "ASPIRE just above the ground", caption: "ASPIRE leaves the ground at MACH-24." },
      { kind: "image", src: cresWorkshop, alt: "Two team members beside the rocket body in the workshop", caption: "Working on the airframe in the Nottingham workshop." },
      { kind: "image", src: cresMascot, alt: "An X-shaped stand with a hand-drawn bull face", caption: "The improvised test stand that became our mascot." },
      { kind: "image", src: cresAscent, alt: "ASPIRE climbing above the launch field", caption: "ASPIRE in flight at Machrihanish." },
      { kind: "image", src: cresRecovery, alt: "A parachute spread across the grass with two people uphill", caption: "The recovery after the flight." },
      { kind: "image", src: cresTeam, alt: "Five team members standing on a beach at sunset", caption: "Five of us on the beach at sunset." },
    ],
  },
  {
    slug: "olanzapine",
    title: "Olanzapine",
    date: "",
    publishedAt: "2026-12-03",
    type: "video game",
    status: "historical",
    summary: "A first-person psychological horror game about surviving five nights in an apartment by deciding what deserves your attention.",
    body: `I made Olanzapine because there were things I’d been carrying for years that I found easier to put into a game than to say out loud. I gave Mike’s room the layout of my old place in Glasgow. Some of the things he says to himself in the mirror are things I’ve said to myself.

You spend five nights in that apartment. At first, you have time to learn what the place sounds like. Then someone knocks, and you have to decide whether to go to the door, look through the peephole or leave it alone. Mike keeps a notebook to make sense of what he sees. An ordinary photograph or a line he says to the mirror can tell you something about what he’s carrying.

Making the game gave me a way to do something with feelings that had been making a lot of decisions for me. I’m still figuring that out.

This was my first time designing a game. AI helped me get ideas running quickly, so more of my effort went into deciding how the systems should fit together. Take the light switch. Once you can turn the light off, you have to decide what that does to the room, what it changes about the danger and how a player might pick up on the difference. Lighting, sound, the layout and the rules all have to work together in the few seconds it takes to make a choice.

The current build is a playable five-night prototype in Godot. I used AI-generated art for this version, with some of it inspired by artists I admire. If I take the game to a commercial release, I’d like to work directly with artists on it.

One day, someone sat down at my desk and I asked if they wanted to try the game. I’d spent six months with it. They’d spent five minutes. They found things I’d expected to explain and needed help in places I’d assumed would make sense on their own.

Watching that was my favourite part. You make an apartment and give it rules, and then someone sits down and makes a story of their own out of them.`,
    lenses: ["artist"],
    tags: ["game development", "psychological horror", "godot"],
    media: [
      { kind: "image", src: olanzapineTitleScreen, alt: "The Olanzapine title in amber lettering over a dark apartment door", caption: "The title screen." },
      { kind: "image", src: olanzapinePeephole, alt: "The neighbour seen through the apartment door’s peephole", caption: "The neighbour at the peephole." },
      { kind: "image", src: olanzapineBedroom, alt: "A figure sitting on the edge of the bed in Mike’s room", caption: "Mike’s bedroom takes its layout from my old place in Glasgow." },
      { kind: "image", src: olanzapineMedicationChoice, alt: "A medication bottle beside an in-game prompt to take a pill or set the bottle down", caption: "Inspecting an object can lead to a choice." },
    ],
  },
  {
    slug: "steak",
    title: "My perfect steak",
    date: "",
    publishedAt: "2026-12-03",
    type: "cooking",
    status: "historical",
    summary: "A stainless-steel pan, a well-seared crust and pepper sauce made with the browned bits left in the pan.",
    body: `I didn’t like steak as a child. I didn’t like omelettes much either, and for much the same reason. A dry omelette and a soft, creamy one can start with the same eggs. With steak, too, how you cook it can change what you think of the ingredient. A steak cooked the way I like it can be the whole dinner. I usually reach for salt and sometimes a little pepper.

Ethan Chlebowski’s CookWell helped me understand what I was tasting. He breaks flavour down into six elements: taste, aroma, texture, sight, physical sensation and the human side of eating. I like being able to take a bite, work out what is happening and decide what to change next time. Learning about the Maillard reaction gave me a way to think about the crust I wanted and why I pay attention to drying the surface before searing it.

I use a stainless-steel pan and let the steak rest before slicing it across the grain. I like adding the herb and garlic butter after cooking: I get the flavour without keeping the steak in the pan for longer. Sometimes I finish it with a little coarse salt.

And then there’s what’s left in the pan. I deglaze the browned bits, let the liquid reduce and add butter, cream, mustard and plenty of pepper. I like the steak on its own, but I’m rarely going to walk away from a pepper sauce that’s already halfway made in the same pan.`,
    lenses: ["artist"],
    tags: ["cooking", "steak"],
    links: [
      { label: "cook well", href: "https://cookwell.com" },
      { label: "ethan chlebowski on youtube", href: "https://www.youtube.com/@ethanchlebowski" },
      { label: "cooking fundamentals", href: "https://app.cookwell.com/fundamentals" },
      { label: "cookwell on the maillard reaction", href: "https://www.cookwell.com/fundamental/reaction/maillard" },
    ],
    media: [
      { kind: "image", src: steakPlate, alt: "Sliced steak with pepper sauce on a white plate, seen from above", caption: "Steak with pepper sauce from the same pan." },
      { kind: "image", src: steakSlices, alt: "Close-up of sliced steak with a browned crust and a pink centre", caption: "A closer look at the crust and the cut." },
      { kind: "image", src: steakSauce, alt: "Pepper sauce coating thick slices of steak", caption: "The pepper sauce, made with the browned bits left in the pan." },
    ],
  },
  {
    slug: "pizza-margherita",
    title: "Pizza Margherita",
    date: "",
    publishedAt: "2026-12-03",
    type: "cooking",
    status: "historical",
    summary: "My favourite example of how much flavour Italian cooking gets out of very little fuss.",
    body: `The Margherita is my idea of the perfect pizza. I made one recently, and what I remember most is how good it was with fresh mozzarella. The whole thing is simple, easy to love and satisfying enough that I don’t feel the need to add anything else.

That’s what I love about Italian cooking. For the effort you put in, the number of things you need and the flavour you get back, it’s hard to beat. The Margherita might be my favourite example.`,
    lenses: ["artist"],
    tags: ["cooking", "pizza"],
    media: [
      { kind: "image", src: margheritaWhole, alt: "Homemade Margherita pizza seen from above", caption: "My homemade Margherita." },
      { kind: "image", src: margheritaCloseUp, alt: "Close-up of the browned crust and melted mozzarella", caption: "A closer look at the crust and mozzarella." },
    ],
  },
  {
    slug: "butter-chicken",
    title: "Butter chicken",
    date: "",
    publishedAt: "2026-12-03",
    type: "cooking",
    status: "historical",
    summary: "A dish I came to know in England, and one that made me glad I’d started cooking the day before.",
    body: `When I lived in England, having an Indian takeaway felt like an ordinary part of the week. I remember a sketch where someone was asked to prove they were English by naming their favourite food. The answer was a good Chinese or Indian takeaway. The joke made sense to me once I lived there.

I decided to make butter chicken myself. The version I tried started with a twenty-four-hour marinade for the chicken. I remember reading that and thinking I’d better really want butter chicken tomorrow. By the time I sat down to eat, I was glad I’d started the day before. It was the sort of first bite that makes you sit there for a second before going back for more.`,
    lenses: ["artist"],
    tags: ["cooking", "butter-chicken"],
    media: [
      { kind: "image", src: butterChickenPlate, alt: "Butter chicken and rice on a white patterned plate, seen from above", caption: "My homemade butter chicken, served over rice." },
      { kind: "image", src: butterChickenSide, alt: "Butter chicken served over rice, seen from the side" },
      { kind: "image", src: butterChickenCloseUp, alt: "Close-up of the butter chicken sauce and white drizzle" },
    ],
  },
  {
    slug: "full-english-breakfast",
    title: "Full English breakfast",
    date: "",
    publishedAt: "2026-12-03",
    type: "cooking",
    status: "historical",
    summary: "Fried egg, sausages, bacon and baked beans on a plate that earns the word ‘full’.",
    body: `When I think of the dishes I associate with England, I can’t leave out the full English breakfast. Mine had a fried egg, sausages, bacon, baked beans, tomatoes and mushrooms. By the time I’d found room for everything on the plate, ‘full’ seemed like exactly the right word.`,
    lenses: ["artist"],
    tags: ["cooking", "breakfast"],
    media: [
      { kind: "image", src: fullEnglishPlate, alt: "Full English breakfast seen from above, with a mug and a glass of orange juice", caption: "My full English breakfast." },
      { kind: "image", src: fullEnglishSide, alt: "Side view of the sausages, bacon, tomatoes, baked beans and fried egg" },
      { kind: "image", src: fullEnglishCloseUp, alt: "Close-up of the fried egg, baked beans, mushrooms and sausages" },
    ],
  },
  {
    slug: "french-omelette",
    title: "French omelette",
    date: "",
    publishedAt: "2026-12-03",
    type: "cooking",
    status: "historical",
    summary: "I’m still learning to make a French omelette. The practice is delicious.",
    body: `I’m happy to say I’m still learning how to make a French omelette. I want to get that soft, creamy centre every time, and I’ll get there. In the meantime, I get to eat my attempts.`,
    lenses: ["artist"],
    tags: ["cooking", "omelette"],
    media: [
      { kind: "image", src: frenchOmelettePlate, alt: "Folded omelette with a zigzag of red sauce on a white plate", caption: "One of my attempts at a French omelette." },
    ],
  },
  {
    slug: "carbonara",
    title: "Carbonara",
    date: "",
    publishedAt: "2026-12-03",
    type: "cooking",
    status: "historical",
    summary: "The first dish I felt I’d mastered, and the one that got me curious about Roman cooking.",
    body: `Before I got the hang of steak, there was carbonara. It was the first dish I felt I’d mastered. For a while, that meant spaghetti and cream. Then I started watching TriggTube, and the more I learned about Roman cooking, the more I wanted to try making it that way.

I learned how eggs, pecorino and a little pasta water can make a silky sauce. I also started paying attention to the shape of the pasta. With short tubes, the sauce has an inner surface to coat as well. That’s why I like them for this version.`,
    lenses: ["artist"],
    tags: ["cooking", "pasta", "carbonara"],
    links: [
      { label: "triggtube on youtube", href: "https://www.youtube.com/watch?v=fy--9qLpEGc" },
      { label: "10 commandments of carbonara by triggtube", href: "https://www.youtube.com/watch?v=bSHG8wrrcbs" },
    ],
    media: [
      { kind: "image", src: carbonaraPlate, alt: "Carbonara with short pasta tubes and grated cheese on a white plate", caption: "My carbonara with short tubular pasta." },
      { kind: "image", src: carbonaraOverhead, alt: "Overhead view of the carbonara on a plate with pasta lettering" },
      { kind: "image", src: carbonaraCloseUp, alt: "Close-up of the glossy carbonara sauce and the wide openings of the pasta tubes" },
    ],
  },
];

export const PORTFOLIO_NOTES: Note[] = [
  {
    slug: "international-rocket-week",
    title: "Rockets and campfires",
    date: "2026-12-03",
    summary: "International Rocket Week with GU Rocketry, from watching Prometheus lift off to sitting around the fire with the team.",
    body: `In August 2026, we went to International Rocket Week with a rocket called Prometheus. We also went with tents. That gets surprisingly close to explaining why I loved it. There were launches during the day, and then there were trees, rivers, moonlight, a fire, music, a barbecue and a few beers. If you like rockets and you like the people you came with, it’s a very good way to spend a week.

I’d loved MACH-24 with Project Cres. Going out with GU Rocketry brought that feeling back. I’m grateful to the people who make these events possible. Before anyone gets to watch a rocket leave the ground, someone has to find the money and make sure a group of students has somewhere to sleep and something to eat.

Watching Prometheus go up was a joy. Calum Thomson led the project. He’s generous, he wants to do things properly, and when someone needs to take responsibility, he’ll do it. I’d love to see him lead GU Rocketry one day.

James Walker and Ewan MacDonald taught me two different ways to lead. When James spoke, the room went quiet. He had that kind of presence, and I learnt a lot from him. Ewan is about as relaxed a person as you’ll meet. He gets things done with very little fuss. He also drives a two-seater convertible, which somehow suits him perfectly. He offered me a systems engineering role across the different rockets if I stayed in Glasgow. I ended up leaving, but it meant a lot that he thought of me for it. Thank you, Ewan.

Blair MacDougall was the team’s teddy bear and the glue that held it together. Zabi taught me more about circuit boards and electronics in a year than I’d picked up in all the years before. Shout-out to Matthew, and to Élise. I asked Élise about the accent on her name and found out she was both French and Scottish. After that we spoke French together, which was one of those small things that made Glasgow feel more like home.

To everyone else who was there, thank you. I loved watching the launches with you. I loved sitting around afterwards with you just as much.`,
    tags: ["rocketry", "Glasgow", "friendship"],
    readingMinutes: 2,
    cover: irwLaunchField,
    coverAlt: "The launch field at International Rocket Week, seen from above",
    media: [
      { kind: "image", src: irwRocket, alt: "A GU Rocketry member holds an orange and black rocket on the moor", caption: "Out on the moor with GU Rocketry." },
      { kind: "image", src: irwRecovery, alt: "An aerial view of a group gathering around recovery lines and a parachute in the grass", caption: "Recovery out on the moor." },
      { kind: "image", src: irwWatching, alt: "A spectator sitting with the group looks up through binoculars", caption: "Watching the sky." },
      { kind: "image", src: irwCamp, alt: "Two people pose with a cake at the campsite after dark", caption: "Cake back at camp." },
      { kind: "image", src: irwTeam, alt: "The team poses together in a wooded clearing after dark", caption: "The team after dark." },
      { kind: "image", src: irwCampfire, alt: "The team stands behind a campfire at night", caption: "Around the fire." },
      { kind: "image", src: irwMoonlight, alt: "Moonlight reflects off the water beneath a dark sky", caption: "Moonlight on the water." },
    ],
  },
];
