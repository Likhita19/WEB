/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { CelestialObject } from "../types";

export const CELESTIAL_OBJECTS: CelestialObject[] = [
  {
    id: "sun",
    name: "The Sun",
    type: "star",
    shortDescription: "Our home star and the brilliant center of gravity of our Solar System.",
    size: 24,
    color: "#ffaa00",
    orbitRadius: 0,
    orbitSpeed: 0,
    academy: {
      chapters: [
        { id: "s1", title: "Introduction to the Sun", content: "The Sun is an active, medium-sized yellow dwarf star at the center of our planetary system. It contains 99.8% of the total mass of the solar system, radiating energy that fuels life on Earth. Its warming light travels 93 million miles in just 8 minutes." },
        { id: "s2", title: "History and Discovery", content: "Since antiquity, humans worshiped the Sun as a primary deity. In 1610, Galileo used early telescopes to confirm sunspots exist, proving the Sun is dynamic and changing. In the 20th century, Hans Bethe discovered that nuclear fusion powers the Sun." },
        { id: "s3", title: "Physical Characteristics", content: "The Sun's visible surface, the photosphere, is around 5,500°C (10,000°F). Deep inside, its dense, blazing core reaches 15 million°C (27 million°F). High pressures fuse Hydrogen nuclei into Helium, converting matter into immense bursts of radiant energy." },
        { id: "s4", title: "Interesting Scientific Facts", content: "The Sun has a powerful magnetic cycle that flips every 11 years. Highly active solar cycles trigger coronal mass ejections (CMEs) that shoot streams of charged particles into space, lighting up Earth's night skies with dramatic colorful auroras." },
        { id: "s5", title: "Importance in the Universe", content: "Without the Sun, Earth would be a frozen, lifeless rock floating in space. It governs our weather, seasons, water cycle, and ocean currents. It anchors the planets in stable orbits, shielding our bubble of life from deep galactic radiation." }
      ],
      interestingFact: "The Sun fuses 620 million metric tons of hydrogen every single second.",
      funFact: "If the Sun were as tall as a typical front door, Earth would be the size of a tiny nickel coin.",
      summary: "The Sun is the powerhouse of our system, a dynamic yellow dwarf star fueling life through intense thermonuclear core fusion.",
      quiz: {
        objectId: "sun",
        rewardXp: 150,
        questions: [
          { id: "sun_q1", type: "multiple-choice", question: "What element does the Sun fuse in its core to create energy?", options: ["Oxygen", "Carbon", "Hydrogen", "Nitrogen"], correctAnswer: "Hydrogen" },
          { id: "sun_q2", type: "true-false", question: "The solar magnetic field flips its polarity roughly every 11 years.", correctAnswer: "true" },
          { id: "sun_q3", type: "match", question: "Match solar structures to their temperature characteristics:", correctAnswer: "core-15m, corona-1m, surface-5500", matchPairs: [
            { left: "Core", right: "15 million°C" },
            { left: "Corona", right: "1 million°C" },
            { left: "Surface Photosphere", right: "5,500°C" }
          ]}
        ]
      },
      aiPrompt: "You are NOVA Academy, a helpful tutor teaching kids about the Sun, solar flares, auroras, and magnetic fusion.",
      xpReward: 100
    },
    research: {
      chapters: [
        { id: "sr1", title: "Historical Discovery & Solar Paradigms", content: "Solar astrophysics transitioned from myth to science using spectroscopic techniques. Fraunhofer mapped absorption lines in the solar spectrum, indicating stellar chemical compositions. Later, Eddington proved core pressures enable nuclear fusion." },
        { id: "sr2", title: "Thermonuclear Fusion Processes", content: "The solar core operates via the proton-proton system (p-p chain). Four protons fuse into a Helium-4 nucleus (alpha particle), releasing positron, neutrino, and gamma-ray photons due to the mass deficit (E=mc²)." },
        { id: "sr3", title: "Photosphere, Chromosphere & Corona", content: "The solar atmosphere is layered. The 5,500°C photosphere sits beneath the cooler chromosphere. Oddly, the thin outer corona rockets to temperatures exceeding 1 million°C due to magnetic heating mechanisms." },
        { id: "sr4", title: "Magnetohydrodynamics & Solar Wind", content: "Magnetohydrodynamics (MHD) dictates plasma fluxes. Convective zones drag magnetic lines, causing twisting fields that erupt through the photosphere. The corona continuously sheds space plasmas as the Solar Wind." },
        { id: "sr5", title: "The 11-Year Solar Cycle", content: "The Hale magnetic cycle lasts 22 years, with polarity flipping every 11 years. Solar Max brings increased sunspots, flare eruptions, coronal heating, and magnetic reconnection events that influence space weather." },
        { id: "sr6", title: "Solar Observational Methods", content: "Modern solar research uses space heliospheric observatories (SOHO, Solar Dynamics Observatory, and Parker Solar Probe). They capture solar wind streams, EUV corona states, and seismology oscillations." },
        { id: "sr7", title: "Helioseismology Models", content: "Helioseismology analyzes acoustic pressure sound waves trapped in the convective zone. Measuring sound travel times allows stellar astrophysicists to construct detailed depth models of density and rotation." },
        { id: "sr8", title: "Current Heliospheric Research", content: "The Parker Solar Probe has swept within 4 million miles of the photosphere. It aims to solve corona coronal plasma acceleration and map how solar magnetic switches generate wind shear." },
        { id: "sr9", title: "Unsolved Physics of the Corona", content: "The 'Coronal Heating Problem' is unsolved. Why is the corona thousands of times hotter than the underlying photosphere? Current theories suggest Alfven wave damping or nano-flares." },
        { id: "sr10", title: "Evolutionary Solar Trajectory", content: "The Sun is 4.6 billion years old. It will expand brightness by 10% every billion years, eventually depleting core Hydrogen resources in 5 billion years to swell into a Earth-swallowing Red Giant." }
      ],
      physicalSpecs: {
        mass: "1.989 × 10³⁰ kg (333,000 Earths)",
        radius: "696,340 km (109 Earths)",
        density: "1.408 g/cm³",
        surfaceGravity: "274 m/s² (28g)",
        temperatureRange: "5,500°C (Surface) to 15,000,000°C (Core)",
        escapeVelocity: "617.7 km/s"
      },
      orbitalMechanics: {
        semiMajorAxis: "0 km (System Barycenter Anchor)",
        eccentricity: "0.00",
        orbitalPeriod: "230 Million Years (Orbiting Milky Way Core)",
        inclination: "7.25° to ecliptic plane"
      },
      composition: [
        { Name: "Hydrogen", Percentage: 73.46 },
        { Name: "Helium", Percentage: 24.85 },
        { Name: "Oxygen", Percentage: 0.77 },
        { Name: "Carbon", Percentage: 0.29 },
        { Name: "Iron", Percentage: 0.16 }
      ],
      unsolvedQuestions: [
        "Why is the solar corona significantly hotter than its physical surface?",
        "What dynamo dynamics excite magnetic reconnections and solar flare eruptions?",
        "How do planetary orbital resonances influence stellar cycles?"
      ],
      currentModels: [
        "MHD Plasma Convection Models",
        "Helioseismic Sound Wave Tomography",
        "Alfven Wave Dissipation Simulation"
      ],
      xpReward: 200
    }
  },
  {
    id: "earth",
    name: "Earth",
    type: "planet",
    shortDescription: "Our beautiful vibrant home world, shielded by blue oceans and a protective magnetic field.",
    size: 10,
    color: "#2255ff",
    orbitRadius: 42,
    orbitSpeed: 0.015,
    academy: {
      chapters: [
        { id: "e1", title: "Introduction to Earth", content: "Earth is the third planet from the Sun and the only celestial body known to support life. Liquid oceans cover 71% of its surface, colored beautifully blue. It orbits inside the habitable zone, where temperatures allow water to remain liquid." },
        { id: "e2", title: "History and Discovery", content: "Ancient societies knew Earth as the absolute center of creation. Nicolaus Copernicus published the mathematical model in 1543 placing the Sun at the center. In 1968, Apollo 8 astronauts shot 'Earthrise' from the Moon, sparking the modern environmental movement." },
        { id: "e3", title: "Physical Characteristics", content: "Earth has a protective oxygen-nitrogen atmosphere, dynamic tectonic plates, and a dense liquid iron core that creates a strong magnetosphere. This shields our surface from lethal solar wind particles." },
        { id: "e4", title: "Interesting Scientific Facts", content: "Earth is the only planet containing tectonic active plates. Tectonic blocks drift on hot underlying mantle layers, forming new mountains, triggering earthquakes, and recycling crucial greenhouse gases." },
        { id: "e5", title: "Importance in the Universe", content: "Earth acts as our planetary library of bio-evolution. It contains millions of lifeforms, from deep sea vents to rain-forests. Finding habitable exoplanets hinges on tracing Earth-like bio-signatures across distant systems." }
      ],
      interestingFact: "Earth's atmosphere shields us from 100 tons of micro-meteoroids daily.",
      funFact: "If the Sun were a marble, Earth would be a microscopic speck about 10 feet away.",
      summary: "Earth represents a rare cosmic cradle, thriving with liquid oceans and organic life, balanced in a perfect orbital zone.",
      quiz: {
        objectId: "earth",
        rewardXp: 150,
        questions: [
          { id: "earth_q1", type: "multiple-choice", question: "What percentage of Earth's surface is covered with water?", options: ["50%", "71%", "90%", "30%"], correctAnswer: "71%" },
          { id: "earth_q2", type: "true-false", question: "Earth is the only planet in our solar system with active plate tectonics.", correctAnswer: "true" },
          { id: "earth_q3", type: "match", question: "Match Earth layers to their descriptions:", correctAnswer: "crust-solid, outer-liquid, magnetosphere-magnetic", matchPairs: [
            { left: "Crust", right: "Solid rocky surface" },
            { left: "Outer Core", right: "Liquid convecting iron" },
            { left: "Magnetosphere", right: "Magnetic solar shield" }
          ]}
        ]
      },
      aiPrompt: "You are NOVA Academy, explaining geology, biosystems, climate, and orbits of Earth in easy-to-digest terms.",
      xpReward: 100
    },
    research: {
      chapters: [
        { id: "er1", title: "Formative Dynamics & Accretion", content: "Earth accreted 4.54 billion years ago of nebular gas and rocky planetesimals. The early interior differentiated, giving rise to core formations and iron catastrophism." },
        { id: "er2", title: "Plate Tectonic Convective Engines", content: "Astenospheric convection drives lithospheric movement. Divergent ridges, subduction boundaries, and strike-slip faults recycle crustal silicates, stabilizing carbon cycle fluxes." },
        { id: "er3", title: "The Geodynamo Mechanics", content: "Heat flow from the inner core drives convection in the liquid iron outer core. Coriolis forces twist currents, generating geomagnetic lines that halt solar wind bombardment." },
        { id: "er4", title: "Atmospheric Layers & Photochemistry", content: "Nitrogen (78%) and Oxygen (21%) drive the troposphere, stratosphere, and thermosphere. The ozone layer screens photodynamic UV, preserving biochemical compounds on the surface." },
        { id: "er5", title: "The Hydrogeological Carbon Buffer", content: "Silicate weathering dissolves atmospheric CO₂, locking Carbon in marine sediments. Plate subduction melts carbon rocks, venting gases back via volcanic eruptions." },
        { id: "er6", title: "Geomagnetic Reversals and History", content: "Volcanic basalts lock magnetic orientations during cooling. Seafloor striping reveals continuous dynamic reversals of magnetic poles over millions of years." },
        { id: "er7", title: "Paleoclimatic Feedback Systems", content: "Milankovitch cycles (eccentricity, obliquity, precession) shift insolation, causing glacial cycles. Ocean current heat convection dampens rapid climatic swings." },
        { id: "er8", title: "Astrobiological Benchmarks", content: "Liquid water balances and oxygen-rich atmospheres serve as prime exoplanetary bio-signatures. Biota alters planetary spectra, visible in atmospheric light fingerprints." },
        { id: "er9", title: "Tectonic Dynamics of Oceans", content: "Slab pull and Ridge push create deep ocean abysses and continental drift. Hydrothermal vents stimulate archean metabolic pathways." },
        { id: "er10", title: "Anthropocene Footprints", content: "Technological activities release massive carbon stores, shifting isotopic composition of soils and atmospheres, leading to rapid modern global greenhouse forcing." }
      ],
      physicalSpecs: {
        mass: "5.972 × 10²⁴ kg",
        radius: "6,371 km",
        density: "5.515 g/cm³",
        surfaceGravity: "9.807 m/s² (1g)",
        temperatureRange: "-89°C to 58°C",
        escapeVelocity: "11.186 km/s"
      },
      orbitalMechanics: {
        semiMajorAxis: "149,598,261 km (1.00 AU)",
        eccentricity: "0.0167",
        orbitalPeriod: "365.25 Days",
        inclination: "0.00° to Ecliptic Plane"
      },
      composition: [
        { Name: "Iron", Percentage: 32.1 },
        { Name: "Oxygen", Percentage: 30.1 },
        { Name: "Silicon", Percentage: 15.1 },
        { Name: "Magnesium", Percentage: 13.9 },
        { Name: "Sulfur", Percentage: 2.9 }
      ],
      unsolvedQuestions: [
        "What triggered the rapid initiation of subduction and plates tectonics on early Earth?",
        "How quickly did biological life form in the late heavy bombardment?",
        "How do magnetic field excursions occur? Can we predict the next flip?"
      ],
      currentModels: [
        "Mantle Dynamic Thermal Convection Models",
        "Atmospheric Circulation Carbon Forecasts",
        "Geomagnetic Geodynamo Simulations"
      ],
      xpReward: 200
    }
  },
  {
    id: "mars",
    name: "Mars",
    type: "planet",
    shortDescription: "The dusty Red Planet, hosting colossal extinct volcanoes and frozen polar ice caps.",
    size: 6,
    color: "#e25f38",
    orbitRadius: 58,
    orbitSpeed: 0.011,
    academy: {
      chapters: [
        { id: "m1", title: "Introduction to Mars", content: "Mars is the fourth planet from the Sun and the second smallest in our system. It is colored red by rust (iron oxide) in its soil. It possesses a very thin atmosphere, polar caps of water and dry ice, and two small rocky moons." },
        { id: "m2", title: "History and Discovery", content: "Ancient Egyptians logged its orbit, naming it 'Har decher' (the Red One). In 1877, Giovanni Schiaparelli described 'canali' line systems on Mars, exciting global thoughts of intelligent martian designers. In 1997, NASA Mars Pathfinder rover landed on the surface." },
        { id: "m3", title: "Physical Characteristics", content: "Mars contains Olympus Mons, the largest volcano in our solar system, and Valles Marineris, an enormous canyon stretching across the equator. The temperature fluctuates vastly, dropping below -140°C in winter." },
        { id: "m4", title: "Interesting Scientific Facts", content: "Mars possesses ancient dry river beds and delta remnants. Scientists are searching for fossils of early microbial martians beneath its dusty surface using robotic drilling rovers." },
        { id: "m5", title: "Importance in the Universe", content: "Mars is our primary stepping stone to becoming a multi-planetary species. Investigating its geology helps us map whether life forms on other planets when habitable zones fluctuate." }
      ],
      interestingFact: "The gravity on Mars is only 38% of Earth's gravity, so you can jump three times higher.",
      funFact: "Mars is cold and dry, but sunset on Mars appears beautifully blue due to fine dust scattering.",
      summary: "Mars is a cold planetary desert, once liquid and warm, that remains the primary target for human exploration and biological hunting.",
      quiz: {
        objectId: "mars",
        rewardXp: 150,
        questions: [
          { id: "mars_q1", type: "multiple-choice", question: "Why is Mars visually colored red?", options: ["Volcanic magma", "Rust/Iron oxide", "Infrared heat", "Sulfur lakes"], correctAnswer: "Rust/Iron oxide" },
          { id: "mars_q2", type: "true-false", question: "Olympus Mons is the tallest volcanic peak in the solar system.", correctAnswer: "true" },
          { id: "mars_q3", type: "match", question: "Match Martian moons to their structural traits:", correctAnswer: "phobos-larger, deimos-smaller, moons-asteroids", matchPairs: [
            { left: "Phobos", right: "Larger inner moon, orbits closer" },
            { left: "Deimos", right: "Smaller outer moon, orbits further" },
            { left: "Moons Origin", right: "Captured rocky asteroids" }
          ]}
        ]
      },
      aiPrompt: "You are NOVA Academy, describing the canyons, rover missions, water traces, and frozen dunes of Mars.",
      xpReward: 100
    },
    research: {
      chapters: [
        { id: "mr1", title: "Martian Accretion & Atmospheric Escape", content: "Mars serves as a planetary embryo, accreting within a few million years. Lacking a strong internal magnetic field, solar winds stripped its early lush greenhouse atmosphere over eons." },
        { id: "mr2", title: "Geomorphology & Crustal Segregation", content: "Mars displays a crustal dichotomy: smooth northern lowlands contrasted against old cratered southern highlands. Olympus Mons stands 22 km tall, formed by static hotspot volcanic plume columns." },
        { id: "mr3", title: "Hydrological Epochs: Noachian & Hesperian", content: "Isotopic Deuterium-to-Hydrogen ratios prove Mars once had deep oceans. Stream patterns and clay signatures place active water cycles in the ancient warm Noachian epoch." },
        { id: "mr4", title: "Atmosphere Composition & Solar Interactions", content: "The atmosphere is 95% Carbon Dioxide with only 0.13% Oxygen. It has low surface pressures (6 millibars), triggering violent dust storms spanning the entire planet." },
        { id: "mr5", title: "The Polar Cap Dynamics & Glaciology", content: "Mars harbors binary sheets. The northern polar cap is water ice, while the southern polar cap contains layers of carbon dioxide ice (dry ice) that sublimate into winter gusts." },
        { id: "mr6", title: "Trace Methane Discrepancy", content: "Spacecraft have logged intermittent Mars methane bursts. Explanations suggest subsurface serpentinization or simple biological methanogenic bacterial colonies." },
        { id: "mr7", title: "Astrobiology & Subsurface H₂O Reservoir", content: "Deep ice aquifers may reside kilometers below martian sands. Planetary scientists look there to find metabolic chemolithotrophic microbial life." },
        { id: "mr8", title: "Modern Robotic Surface Labs", content: "Probes like Perseverance analyze sand deltas using mass spectrometers, scanning for biosignature compounds like carbon-bearing rings." },
        { id: "mr9", title: "Crustal Seismology (InSight Findings)", content: "The Mars InSight lander measured hundreds of 'marsquakes'. Data reveals Mar's liquid rocky crust is cold and undivided by plate boundaries." },
        { id: "mr10", title: "Theoretical Human Terraforming Models", content: "Simulations suggest introducing greenhouse gases (CFCs) to melt frozen carbon poles. This could thicken the atmosphere and initiate simple liquid cycles on the surface." }
      ],
      physicalSpecs: {
        mass: "6.390 × 10²³ kg (11% Earth)",
        radius: "3,389 km (53% Earth)",
        density: "3.933 g/cm³",
        surfaceGravity: "3.72 m/s² (0.38g)",
        temperatureRange: "-143°C to 35°C",
        escapeVelocity: "5.027 km/s"
      },
      orbitalMechanics: {
        semiMajorAxis: "227,939,200 km (1.52 AU)",
        eccentricity: "0.0934 (Highly elliptical)",
        orbitalPeriod: "687 Earth Days (1.88 Earth Years)",
        inclination: "1.85° to ecliptic"
      },
      composition: [
        { Name: "Carbon Dioxide", Percentage: 95.32 },
        { Name: "Nitrogen", Percentage: 2.6 },
        { Name: "Argon", Percentage: 1.9 },
        { Name: "Oxygen", Percentage: 0.13 },
        { Name: "Carbon Monoxide", Percentage: 0.08 }
      ],
      unsolvedQuestions: [
        "What specific mechanisms triggered the early rapid shutdown of the Mars magnetic dynamo?",
        "Are the intermittent atmospheric methane fluxes biological or geological in nature?",
        "Is there active underground liquid water reservoirs under martian ice caps?"
      ],
      currentModels: [
        "Atmospheric MAVEN Depletion Simulators",
        "Martian Dust Devil Vortex Hydrodynamics",
        "Cryosphere Underglacial Hydrology Models"
      ],
      xpReward: 200
    }
  },
  {
    id: "saturn",
    name: "Saturn",
    type: "planet",
    shortDescription: "The majestic ringed gas giant, orbiting with countless glittering ice particles.",
    size: 18,
    color: "#eeddbb",
    orbitRadius: 82,
    orbitSpeed: 0.007,
    hasRings: true,
    ringsColor: "rgba(238, 221, 187, 0.4)",
    academy: {
      chapters: [
        { id: "t1", title: "Introduction to Saturn", content: "Saturn is the sixth planet from the Sun and the second-largest in our solar system. It is a massive ball of hydrogen and helium gas. Its iconic and beautiful ring system is made of rock, dust, and millions of glittering ice blocks." },
        { id: "t2", title: "History and Discovery", content: "In 1610, Galileo pointed his telescope at Saturn and drew its ring system as 'ears'. In 1655, Christiaan Huygens proved Saturn possesses rings. Cassini-Huygens probe swept past Saturn's clouds in 2004." },
        { id: "t3", title: "Physical Characteristics", content: "Saturn is extremely low density, mostly composed of hydrogen gas. Deep pressure shifts gas into liquid metallic hydrogen. Its massive winds reach speeds of 1,800 kilometers per hour at the equator." },
        { id: "t4", title: "Interesting Scientific Facts", content: "Saturn is named the solar system's featherweight. Because it is mostly light gas, it has less density than water. If you had a bathtub big enough, Saturn would literally float in water." },
        { id: "t5", title: "Importance in the Universe", content: "Its ring dynamics serve as a miniature model of accretion disks. Its many moons (like Titan, with methane lakes, and Enceladus, with icy geysers) serve as prime environments to hunt for biology." }
      ],
      interestingFact: "Saturn's rings are extremely wide but only about 30 feet (10 meters) thick.",
      funFact: "Saturn has 146 moons, including Triton-like icy satellites and sponge-looking rocky blocks.",
      summary: "Saturn is a magnificent ringed giant, representing a cosmic sandbox of glittering ice rings and potentially astrobiological icy moons.",
      quiz: {
        objectId: "saturn",
        rewardXp: 150,
        questions: [
          { id: "sat_q1", type: "multiple-choice", question: "What are Saturn's rings primarily composed of?", options: ["Volcanic magma", "Water ice", "Stellar nitrogen", "Liquid methane"], correctAnswer: "Water ice" },
          { id: "sat_q2", type: "true-false", question: "Saturn's density is so low that it could float on water.", correctAnswer: "true" },
          { id: "sat_q3", type: "match", question: "Match Saturnian moons to their scientific characteristics:", correctAnswer: "titan-atmosphere, enceladus-geysers, mimas-crater", matchPairs: [
            { left: "Titan", right: "Thick atmosphere, liquid methane lakes" },
            { left: "Enceladus", right: "Subsurface ocean shooting saltwater geysers" },
            { left: "Mimas", right: "Death Star crater lookalike" }
          ]}
        ]
      },
      aiPrompt: "You are NOVA Academy, describing the ice rings, gas storms, and deep ocean moons of Saturn.",
      xpReward: 100
    },
    research: {
      chapters: [
        { id: "tr1", title: "Saturnian Evolution & Atmospheric Heat", content: "Saturn releases more heat than it receives from the Sun. Radiative equations attribute this delta to 'helium rain', where fluid drops sink through outer envelopes, releasing heat." },
        { id: "tr2", title: "Ring Accretion & Roche Limit Boundary", content: "The rings sit within Saturn's Roche Limit. Tectonic tidal shear prevents particles from accreting into moons. Self-gravitational wake shifts structures constantly." },
        { id: "tr3", title: "Cassini-Huygens Mission Metrics", content: "Cassini's 13-year tour mapped ring grooves, shepherd satellites (Pandora, Prometheus), and shot the Huygens probe onto Titan's orange plains." },
        { id: "tr4", title: "Orbital Mechanics of Shepherd Moons", content: "Shepherd satellites interact gravitionally, maintaining thin ring margins. Density waves excite spiral wave patterns inside Saturn's ring sheets." },
        { id: "tr5", title: "Enceladus Cryovolcanism & Astrobiology", content: "Cassini flew through Enceladus' cryovolcanic plumes, proving water oceans exit below. Salts, silica, and simple hydrocarbons suggest warm hydrothermal venting." },
        { id: "tr6", title: "Hexagonal Polar Storm Physics", content: "Saturn's north pole anchors a permanent hexagonal jet stream. Fluid models simulate this as a planetary-scale Rossby wave system." },
        { id: "tr7", title: "Titan's Hydrocarbon Cycles", content: "Titan's atmosphere is dense nitrogen. Lakes are filled with liquid methane and ethane, which evaporate, condense, and rain in organic patterns." },
        { id: "tr8", title: "Saturn's Deep Interior Structure", content: "Deep models point to a small silicate-iron core. Tremendous pressures transform molecular hydrogen into conducting liquid metallic layers." },
        { id: "tr9", title: "Magnetosphere & Ring Ion dynamics", content: "Saturn's field is aligned with its spin axis. Ions from Enceladus feed a ring current that triggers complex low-frequency radio sweeps." },
        { id: "tr10", title: "The Fate of Saturn's Rings", content: "Rings are transient structures. Solar UV charges ice particles, raining them down via 'ring rain' into Saturn's clouds. Rings may deplete in 100 million years." }
      ],
      physicalSpecs: {
        mass: "5.683 × 10²⁶ kg (95 Earths)",
        radius: "58,232 km (9 Earths)",
        density: "0.687 g/cm³ (Less than water)",
        surfaceGravity: "10.44 m/s² (1.06g)",
        temperatureRange: "-178°C average",
        escapeVelocity: "35.5 km/s"
      },
      orbitalMechanics: {
        semiMajorAxis: "1.429 Billion km (9.58 AU)",
        eccentricity: "0.0541",
        orbitalPeriod: "29.45 Earth Years",
        inclination: "2.48° to ecliptic plane"
      },
      composition: [
        { Name: "Hydrogen", Percentage: 96.3 },
        { Name: "Helium", Percentage: 3.25 },
        { Name: "Methane", Percentage: 0.45 },
        { Name: "Ammonia", Percentage: 0.01 },
        { Name: "Hydrogen Deuteride", Percentage: 0.01 }
      ],
      unsolvedQuestions: [
        "What specific atmospheric conditions drive the perfect hexagonal storm shape?",
        "How old are Saturn's rings? Are they primordial or remnants of a crushed comet?",
        "How thick are Enceladus' ice sheets of astrobiological venting zones?"
      ],
      currentModels: [
        "Rossby Wave Fluid Dynamics Simulations",
        "Helium Rain Thermodynamics Models",
        "Gravitational Density Wave Algorithms"
      ],
      xpReward: 200
    }
  },
  {
    id: "andromeda",
    name: "Andromeda Galaxy",
    type: "galaxy",
    shortDescription: "Our massive neighbor spiral galaxy, home to over one trillion stars.",
    size: 30,
    color: "#cc5acc",
    orbitRadius: 120,
    orbitSpeed: -0.003,
    academy: {
      chapters: [
        { id: "g1", title: "Introduction to Andromeda", content: "Andromeda (M31) is a massive spiral galaxy and our nearest large galactic neighbor. It contains over one trillion stars! It is visible to the naked eye on dark nights as a fuzzy faint light disk." },
        { id: "g2", title: "History and Discovery", content: "Persian astronomer Al-Sufi logged Andromeda in 964 AD as 'the little cloud'. In 1923, Edwin Hubble recognized Cepheid variable stars in Andromeda, proving it is a separate galaxy, not a local nebula." },
        { id: "g3", title: "Physical Characteristics", content: "Andromeda is a spiral structure spanning 220,000 light-years across. It contains a super-dense double core, beautiful spiral arms, and complex halos of old stellar structures." },
        { id: "g4", title: "Interesting Scientific Facts", content: "Gravity is pulling Andromeda and our Milky Way together! They are rushing towards each other at 110 km per second, destined to merge in 4.5 billion years." },
        { id: "g5", title: "Importance in the Universe", content: "Studying Andromeda helps scientists learn about galactic formation, spiral orbits, galactic dark matter distribution, and how star clusters behave outside our own system." }
      ],
      interestingFact: "Light from Andromeda takes 2.5 million years to reach your eyes.",
      funFact: "When our galaxies collision occurs, stars will rarely collide because the space between them is so vast.",
      summary: "Andromeda is a glorious cosmic neighbor, a spiral beacon displaying star formation and dark matter dynamics on an scale of trillions.",
      quiz: {
        objectId: "andromeda",
        rewardXp: 150,
        questions: [
          { id: "and_q1", type: "multiple-choice", question: "How long does light take to travel from Andromeda to Earth?", options: ["2.5 million years", "10,000 years", "15 minutes", "100 million years"], correctAnswer: "2.5 million years" },
          { id: "and_q2", type: "true-false", question: "Andromeda and the Milky Way are traveling apart from each other.", correctAnswer: "false" },
          { id: "and_q3", type: "match", question: "Match galactic components to their characteristics:", correctAnswer: "core-double, halo-old, disk-starformation", matchPairs: [
            { left: "Inner Core", right: "Double peak, cluster of black holes" },
            { left: "Stellar Halo", right: "Ancient metal-poor remnants" },
            { left: "Galactic Disk", right: "Active spiral arms with star formation" }
          ]}
        ]
      },
      aiPrompt: "You are NOVA Academy, explaining galactic structures, collision timelines, telescopes, and Cepheid variables.",
      xpReward: 100
    },
    research: {
      chapters: [
        { id: "gr1", title: "The Great Debate & Cosmic Distance Scales", content: "Stellar measurements in M31 solved the Shapley-Curtis debate. Hubble's identification of M31 Cepheid variables redefined cosmology, stretching the observable universe borders." },
        { id: "gr2", title: "Kinematics & Dark Matter Distribution", content: "Flat rotation curves in Andromeda demonstrate the existence of massive dark matter halos. Galactic boundaries do not exhibit Keplerian decay." },
        { id: "gr3", title: "The Double Nucleus (P1 and P2)", content: "Hubble Space Telescope mapped double peaks in Andromeda's nucleus. P1 and P2 represent a eccentric stellar disk orbiting a supermassive black hole." },
        { id: "gr4", title: "Milky Way-Andromeda Collision Kinetics", content: "By solving barycentric equations, scientists predict contact in 4.5 billion years. The system will reorganize into a giant elliptical galaxy (Milkdromeda)." },
        { id: "gr5", title: "Stellar Populations & Halo Archeology", content: "Analysis reveals Andromeda's halo contains stars of various ages, suggesting it grew by eating smaller dwarf galaxies." },
        { id: "gr6", title: "High-Energy Emissions from M31", content: "Chandra X-Ray space telemetry lists dozens of binary stellar systems and active accretion disks inside Andromeda's cores." },
        { id: "gr7", title: "Giant Stellar Coherent Streams", content: "Deep exposures map a massive red giant stream. This represents a tidal tail torn from a dwarf dwarf galaxy during accretion." },
        { id: "gr8", title: "Global Star Cluster Populations", content: "M31 contains hundreds of globular clusters. Mayall II represents the massive core of an accreted dwarf galaxy." },
        { id: "gr9", title: "Interstellar Dust & PAH Emission Waves", content: "Infrared Spitzer imagery tracks Polycyclic Aromatic Hydrocarbons in gas rings. This shows active star-forming clouds." },
        { id: "gr10", title: "Cosmic Ray Diffusion Radiative Profiles", content: "Gamma-ray maps show concentrated cosmic ray distributions, showing how stellar winds feed ionized particle clouds." }
      ],
      physicalSpecs: {
        mass: "1.5 × 10¹² Solar Masses",
        radius: "110,000 Light-Years",
        density: "Low average galactic volume density",
        surfaceGravity: "N/A (Galactic gravitational gradient)",
        temperatureRange: "Ambient cosmic background (2.7K) to stellar interiors",
        escapeVelocity: "600+ km/s at galactic center"
      },
      orbitalMechanics: {
        semiMajorAxis: "2.5 Million Light-Years distance from Milky Way",
        eccentricity: "Highly eccentric collisional trajectory",
        orbitalPeriod: "Collision slated in 4.5 Billion Years",
        inclination: "77° tilted relative to Milky Way plane"
      },
      composition: [
        { Name: "Unknown Dark Matter", Percentage: 85.0 },
        { Name: "Hydrogen Gas", Percentage: 11.0 },
        { Name: "Helium Gas", Percentage: 3.5 },
        { Name: "Heavy Element Metals", Percentage: 0.5 }
      ],
      unsolvedQuestions: [
        "What specific merger gave rise to the massive stellar stream visible in the halo?",
        "What drives the high-eccentricity stellar orbits in the double nucleated core?",
        "Is there a gas bridge of active material connecting the Milky Way and M31?"
      ],
      currentModels: [
        "N-Body Galactic Collision Simulations",
        "Dark Matter Halo Gravitational Lensing",
        "Galactic Archeological Accretion Charts"
      ],
      xpReward: 200
    }
  },
  {
    id: "orion",
    name: "Orion Nebula",
    type: "nebula",
    shortDescription: "A colossal, colorful gas cloud where new stars are actively being born.",
    size: 26,
    color: "#ff33aa",
    orbitRadius: 100,
    orbitSpeed: 0.005,
    academy: {
      chapters: [
        { id: "n1", title: "Introduction to Orion", content: "The Orion Nebula (M42) is a massive cloud of gas and dust in the Milky Way, located in Orion's Sword. It is an active stellar nursery, a cosmic laboratory where young stars form right before our eyes." },
        { id: "n2", title: "History and Discovery", content: "French astronomer Nicolas-Claude de Peiresc discovered M42 in 1610 using early optics. Henry Draper photographed the nebula in 1880, making it the first nebula ever recorded on a photographic plate." },
        { id: "n3", title: "Physical Characteristics", content: "Orion is lit up by the 'Trapezium', a cluster of hot, massive young stars at its heart. UV radiation from these stars heats the gas, glowing with vivid reds and greens." },
        { id: "n4", title: "Interesting Scientific Facts", content: "Deep inside the nebula, planets are forming too! Hubble has photographed 'proplyds' – disks of dust orbiting newborn stars that will eventually form solar systems." },
        { id: "n5", title: "Importance in the Universe", content: "M42 is our closest massive stellar nursery. Studying M42 reveals how the Sun and Earth formed from similar dark molecular clouds 4.6 billion years ago." }
      ],
      interestingFact: "Orion Nebula is 24 light-years across, big enough to fit 20,000 solar systems.",
      funFact: "Orion's green glows are created by high-energy oxygen gas, while red glows represent hydrogen.",
      summary: "Orion Nebula is a glorious stellar nursery, showing star and planet formation inside a glowing gas cloud.",
      quiz: {
        objectId: "orion",
        rewardXp: 150,
        questions: [
          { id: "ori_q1", type: "multiple-choice", question: "What is the cluster of massive stars lighting up the Orion Nebula called?", options: ["The Pleiades", "The Trapezium", "Sagittarius Cluster", "Cassiopeia Array"], correctAnswer: "The Trapezium" },
          { id: "ori_q2", type: "true-false", question: "Planetary disks (proplyds) are observed inside the Orion Nebula.", correctAnswer: "true" },
          { id: "ori_q3", type: "match", question: "Match gaseous emissions to their optical colors in nebulae:", correctAnswer: "hydrogen-red, oxygen-green, nitrogen-deepred", matchPairs: [
            { left: "Hydrogen Gas", right: "Red ambient glow" },
            { left: "Oxygen Gas", right: "Green glowing line spikes" },
            { left: "Nitrogen Gas", right: "Deep crimson outline waves" }
          ]}
        ]
      },
      aiPrompt: "You are NOVA Academy, describing stellar dust, nursery physics, young stars, and gas colors.",
      xpReward: 100
    },
    research: {
      chapters: [
        { id: "nr1", title: "The Physics of H II Regions", content: "The Orion Nebula is an excellent example of an H II region. Hot stellar photons ionize neutral Hydrogen gas, creating an expanding hot plasma bubble." },
        { id: "nr2", title: "The Trapezium Cluster Astrometry", content: "The central five stellar components are massive O and B-class stars. Their strong winds blow out cavities in the molecular cloud." },
        { id: "nr3", title: "Stellar Protoplanetary Disks (Proplyds)", content: "M42 hosts hundreds of proplyds. Planetary scientists dissect these disks to analyze dust grain growth and planet formation." },
        { id: "nr4", title: "The Jeans Instability Trigger", content: "Gravitational instability equations dictate nebula collapse. Shock-waves condense dust and gas beyond the Jeans Limit, creating protostars." },
        { id: "nr5", title: "Mass Spectroscopy & Molecules", content: "Millimeter-wave telescopes screen Orion to map trace molecules, including carbon chains, alcohols, and complex organic compounds." },
        { id: "nr6", title: "Shock Waves & Shock Fronts", content: "Rapid stellar winds slam into static cold molecular walls, creating shock fronts that compress nebular gas." },
        { id: "nr7", title: "Herbig-Haro Jet Spectrophotometry", content: "Protostars shoot bipolar beams of gas from their poles. These jets shape small glowing nebulae called Herbig-Haro objects." },
        { id: "nr8", title: "Infrared Observations of Star Birth", content: "Dust blocks visible light, but infrared instruments (JWST, Spitzer) pierce the dust to reveal thousands of hidden infant stars." },
        { id: "nr9", title: "Nebular Dynamics & Turbolence", content: "Kinematics show expanding shock fronts moving at supersonic speeds, driven by the hot central star cluster." },
        { id: "nr10", title: "Evolutionary Lifecycle of Gas Nurseries", content: "In a few million years, these stars will blow away the dust cloud, revealing a beautiful open star cluster." }
      ],
      physicalSpecs: {
        mass: "2,000 Solar Masses (Dust and Gas combined)",
        radius: "12 Light-Years across",
        density: "100 to 10,000 atoms/cm³ (Extremely diffuse vacuum)",
        surfaceGravity: "Frictional gravity gradient anchoring star cores",
        temperatureRange: "10K (Cold dust clouds) to 10,000K (Ionized H II boundary zones)",
        escapeVelocity: "Local velocity thresholds vary widely"
      },
      orbitalMechanics: {
        semiMajorAxis: "1,344 Light-Years distant from Earth",
        eccentricity: "N/A (Diffuse structure)",
        orbitalPeriod: "Continuous orbit around Milky Way center",
        inclination: "Aligned with Orion spiral arm segment"
      },
      composition: [
        { Name: "Hydrogen", Percentage: 90.8 },
        { Name: "Helium", Percentage: 9.1 },
        { Name: "Oxygen", Percentage: 0.06 },
        { Name: "Carbon", Percentage: 0.03 },
        { Name: "Nitrogen", Percentage: 0.01 }
      ],
      unsolvedQuestions: [
        "What specific factors determine how much mass a newborn star will acquire before blowing away gas?",
        "How do magnetic fields inside the molecular cloud steer dust collapse?",
        "Are the organic compounds formed in early proplyds resilient enough to survive planetary formation?"
      ],
      currentModels: [
        "H II Photoionization Plasma Grid Simulation",
        "Magneto-Rotational Dust Collapse Equations",
        "Stellar Wind Cavity Shock-wave Hydraulics"
      ],
      xpReward: 200
    }
  },
  {
    id: "sgr_a",
    name: "Sagittarius A*",
    type: "blackhole",
    shortDescription: "The silent supermassive black hole anchoring the center of our Milky Way Galaxy.",
    size: 20,
    color: "#050510",
    orbitRadius: 140,
    orbitSpeed: 0.001,
    academy: {
      chapters: [
        { id: "b1", title: "Introduction to Sagittarius A*", content: "Sagittarius A* (Sgr A*) is the supermassive black hole at the center of the Milky Way. It is a region of infinite density, where gravity is so strong that not even light can escape its grasp." },
        { id: "b2", title: "History and Discovery", content: "Bruce Balick and Robert Brown discovered the compact radio source Sgr A* in 1974. Andrea Ghez and Reinhard Genzel mapped orbiting stars for 26 years, earning the 2020 Nobel Prize for proving a massive black hole resides there." },
        { id: "b3", title: "Physical Characteristics", content: "Sgr A* contains the mass of 4 million Suns, packed inside a sphere smaller than Mercury's orbit. It is surrounded by an accretion disk of glowing hot gas, and bounded by an Event Horizon." },
        { id: "b4", title: "Interesting Scientific Facts", content: "In 2022, the Event Horizon Telescope published the first actual image of Sgr A*, showing a glowing ring of light bent by incredible gravity around its dark shadow." },
        { id: "b5", title: "Importance in the Universe", content: "Supermassive black holes reside at the cores of almost all galaxies. Sgr A* acts as our local astronomical anchor, helping us understand core physics, gravity, and galactic evolution." }
      ],
      interestingFact: "Time runs slower near Sgr A*'s edge due to intense gravitational time dilation.",
      funFact: "If you fell into Sgr A*, gravity would stretch your body into a long strand like spaghetti.",
      summary: "Sagittarius A* is our galaxy's dark anchor, a massive gravitational beast bending light and warping time.",
      quiz: {
        objectId: "sgr_a",
        rewardXp: 150,
        questions: [
          { id: "bh_q1", type: "multiple-choice", question: "What is the boundary of a black hole where light cannot escape called?", options: ["The Event Horizon", "Accretion Wall", "Schwarzschild Rim", "Gravitational Limit"], correctAnswer: "The Event Horizon" },
          { id: "bh_q2", type: "true-false", question: "Reinhard Genzel and Andrea Ghez won the Nobel Prize for mapping stars around Sgr A*.", correctAnswer: "true" },
          { id: "bh_q3", type: "match", question: "Match black hole regions to their physics:", correctAnswer: "singularity-infinite, accretion-glowing, event-noescape", matchPairs: [
            { left: "Singularity", right: "Infinite density point in center" },
            { left: "Accretion Disk", right: "Glowing orbiting hot friction gas" },
            { left: "Event Horizon", right: "Point of no gravitational escape" }
          ]}
        ]
      },
      aiPrompt: "You are NOVA Academy, explaining black holes, spaghettification, event horizons, and warped stars.",
      xpReward: 100
    },
    research: {
      chapters: [
        { id: "br1", title: "General Relativity & Schwarzschild Metrics", content: "Einstein's field equations solve the spacetime geometry around massive points. Sgr A* represents a spinning Kerr black hole, warping the surrounding space." },
        { id: "br2", title: "The Event Horizon Telescope (EHT)", content: "The EHT uses radio telescopes around the world (VLBI) to construct an earth-sized virtual telescope. This resolved the shadow of Sgr A* in 2022." },
        { id: "br3", title: "Stellar Kinematics: The S-Star Cluster", content: "S-stars orbit Sgr A* at fantastic speeds. S2 orbits in 15.9 years, reaching 3% the speed of light. Kepler's laws confirm a mass of 4.1 million Solar masses." },
        { id: "br4", title: "Accretion Flow Dynamics: Radiative Models", content: "Sgr A* consumes gas via hot ADAF (Advection-Dominated Accretion Flow) paths. Viscous shear heats gas to billions of degrees." },
        { id: "br5", title: "Space-Time Dilatation & Gravitational Redshift", content: "S2's closest passage confirms Einstein's predictions. Sgr A*'s intense gravity causes a relativistic gravitational redshift of incoming light." },
        { id: "br6", title: "Polarization & Ambient Magnetic Fields", content: "EHT polarization maps show strong spiral magnetic fields around the black hole, steering plasma accretion." },
        { id: "br7", title: "X-Ray Flaring & Reconnection Events", content: "Chandra logs rapid X-ray flares from Sgr A*. These flare bursts are triggered by magnetic reconnect dynamics in the surrounding disk." },
        { id: "br8", title: "The Hawking Radiation Dilemma", content: "Hawking predicted virtual particle splitting at boundaries causes mass evaporation. For massive Sagittarius A*, this temperature is incredibly low." },
        { id: "br9", title: "Co-Evolution of Black Holes & Galaxies", content: "Stellar velocities link black hole mass to galactic bulge properties, suggesting a shared evolution process." },
        { id: "br10", title: "The Core Singularity Physics", content: "Quantum mechanics breaks down at the singularity. Sgr A* is our best laboratory to find a unified Theory of Quantum Gravity." }
      ],
      physicalSpecs: {
        mass: "4.154 × 10⁶ Solar Masses",
        radius: "1.2 × 10⁷ km (Schwarzschild Radius, ~0.08 AU)",
        density: "Infinite density core singularity",
        surfaceGravity: "Relativistic boundary field (Inﬁnite warp gradient)",
        temperatureRange: "Near absolute zero core (Hawking Scale: ~10⁻¹⁴ K)",
        escapeVelocity: "≥ 299,792 km/s (Speed of light at Event Horizon)"
      },
      orbitalMechanics: {
        semiMajorAxis: "26,673 Light-Years from Earth",
        eccentricity: "Highly spinning axisymmetric Kerr metric",
        orbitalPeriod: "Milky Way spiral cores rotate around Sgr A*",
        inclination: "Spin axis tilted 30° to Milky Way galactic plane"
      },
      composition: [
        { Name: "Baryonic Pure Mass", Percentage: 100.0 }
      ],
      unsolvedQuestions: [
        "How do we bridge General Relativity and Quantum Mechanics inside Sgr A*'s singularity?",
        "What spins up the relativistic plasma jets, and why is Sgr A* currently so quiet?",
        "Did early supermassive black holes form first, or did they grow inside young gas hubs?"
      ],
      currentModels: [
        "GRMHD General Relativistic Plasma Grids",
        "VLBI Wavefront Interferometry Synthesis",
        "Schwarzschild Relativistic Gravity Ray-Tracers"
      ],
      xpReward: 200
    }
  }
];
