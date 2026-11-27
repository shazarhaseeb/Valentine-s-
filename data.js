/**
 * MechHQ • Hadiya — AKTU B.Tech Mechanical Engineering Data Engine
 * Complete 8-Semester syllabus trees, unit breakdowns, formula sheets,
 * unit conversion factors, and mood boosters.
 */

window.MECH_DATA = {
  // AKTU 8-Semester Syllabus Hierarchy
  syllabus: {
    sem1: {
      number: 1,
      title: "Semester 1",
      year: "1st Year (Foundations)",
      creditsTotal: 22,
      subtitle: "Current Active Semester — Engineering Foundations & Core Mechanics",
      physicsGroup: [
        {
          id: "BAS101",
          name: "Engineering Physics",
          code: "BAS101",
          credits: 4,
          units: [
            { id: "p1", name: "Unit 1: Relativistic Mechanics (Lorentz, Mass-Energy Equivalence)" },
            { id: "p2", name: "Unit 2: Electromagnetic Field Theory (Maxwell's Equations, Poynting Vector)" },
            { id: "p3", name: "Unit 3: Quantum Mechanics (de-Broglie, Schrödinger Wave Equation)" },
            { id: "p4", name: "Unit 4: Wave Optics (Interference, Diffraction, Resolving Power)" },
            { id: "p5", name: "Unit 5: Fiber Optics & Laser (Einstein Coefficients, Numerical Aperture)" }
          ],
          defaultLinks: [
            { title: "AKTU Physics Syllabus & Quantum Guide", url: "https://aktu.ac.in/" },
            { title: "Wave Optics & Maxwell PYQs", url: "https://aktu.ac.in/" }
          ]
        },
        {
          id: "BAS103",
          name: "Engineering Mathematics-I",
          code: "BAS103",
          credits: 4,
          units: [
            { id: "m1", name: "Unit 1: Matrices & Linear Algebra (Rank, Cayley-Hamilton, Eigenvalues)" },
            { id: "m2", name: "Unit 2: Differential Calculus I (Successive Diff, Leibnitz Theorem)" },
            { id: "m3", name: "Unit 3: Differential Calculus II (Partial Derivatives, Euler's, Maxima-Minima)" },
            { id: "m4", name: "Unit 4: Multiple Integrals (Beta-Gamma, Double/Triple Integrals, Area/Volume)" },
            { id: "m5", name: "Unit 5: Vector Calculus (Grad, Div, Curl, Gauss Divergence, Stokes Theorem)" }
          ],
          defaultLinks: [
            { title: "Engineering Mathematics-I PYQs (AKTU 5-Year)", url: "https://aktu.ac.in/" },
            { title: "Matrices & Eigenvalues Short Notes", url: "https://aktu.ac.in/" }
          ]
        },
        {
          id: "BEE101",
          name: "Basic Electrical Engineering",
          code: "BEE101",
          credits: 4,
          units: [
            { id: "e1", name: "Unit 1: DC Circuits (Kirchhoff's Laws, Thevenin, Norton, Superposition)" },
            { id: "e2", name: "Unit 2: Steady-State AC Analysis (Phasors, Resonance in RLC Series/Parallel)" },
            { id: "e3", name: "Unit 3: Transformers (Single Phase, EMF Equation, Equivalent Circuit, Losses)" },
            { id: "e4", name: "Unit 4: Electrical Machines (DC Motor/Generator, 3-Phase Induction Motors)" },
            { id: "e5", name: "Unit 5: Electrical Installations (Switchgear, MCB, Earth Wiring, Battery Types)" }
          ],
          defaultLinks: [
            { title: "DC Circuit & Thevenin Theorem Handouts", url: "https://aktu.ac.in/" }
          ]
        },
        {
          id: "BCS101",
          name: "Programming for Problem Solving (PPS)",
          code: "BCS101",
          credits: 3,
          units: [
            { id: "c1", name: "Unit 1: Intro to Computing & C Basics (Variables, Data Types, Flowcharts)" },
            { id: "c2", name: "Unit 2: Operators & Control Flow (Loops, Switch-Case, Nested Conditions)" },
            { id: "c3", name: "Unit 3: Arrays & String Operations (1D/2D Arrays, String Library Functions)" },
            { id: "c4", name: "Unit 4: Functions & Recursion (Parameter Passing, Scope, Recursion Logic)" },
            { id: "c5", name: "Unit 5: Pointers, Structures & File Handling (Malloc, Pointers to Structs)" }
          ],
          defaultLinks: [
            { title: "C Programming Logic & AKTU Lab Codes", url: "https://aktu.ac.in/" }
          ]
        },
        {
          id: "BME101",
          name: "Fundamentals of Mechanical Engineering (FME)",
          code: "BME101",
          credits: 4,
          units: [
            { id: "me1", name: "Unit 1: Intro to Mechanics & Force Systems (Lami's Theorem, Trusses, Friction)" },
            { id: "me2", name: "Unit 2: Stress-Strain & Mechanics of Solids (Hooke's Law, Stress-Strain Diagram)" },
            { id: "me3", name: "Unit 3: Thermodynamics & I.C. Engines (Laws of Thermo, Otto/Diesel Cycles)" },
            { id: "me4", name: "Unit 4: Fluid Mechanics & Hydraulic Machines (Pascal's Law, Bernoulli's, Turbines)" },
            { id: "me5", name: "Unit 5: Engineering Materials & Manufacturing (Casting, Lathe, Joining, Heat Treatment)" }
          ],
          defaultLinks: [
            { title: "FME Handwritten Notes (Complete Units 1-5)", url: "https://aktu.ac.in/" },
            { title: "Otto & Diesel Cycle Derivations & Diagrams", url: "https://aktu.ac.in/" }
          ]
        }
      ],
      chemistryGroup: [
        {
          id: "BAS102",
          name: "Engineering Chemistry",
          code: "BAS102",
          credits: 4,
          units: [
            { id: "ch1", name: "Unit 1: Molecular Structure & Quantum Bonding (MOT, Liquid Crystals)" },
            { id: "ch2", name: "Unit 2: Spectroscopic Techniques (UV-Vis, IR, NMR Fundamentals)" },
            { id: "ch3", name: "Unit 3: Electrochemistry, Corrosion & Its Prevention (Nernst, Batteries)" },
            { id: "ch4", name: "Unit 4: Water Treatment & Technology (Hardness, Zeolite, Reverse Osmosis)" },
            { id: "ch5", name: "Unit 5: Engineering Polymers, Biomolecules & Nanomaterials (Fullerenes, CNTs)" }
          ],
          defaultLinks: [
            { title: "AKTU Engineering Chemistry Solved Papers", url: "https://aktu.ac.in/" }
          ]
        },
        {
          id: "BAS103_chem",
          name: "Engineering Mathematics-I",
          code: "BAS103",
          credits: 4,
          units: [
            { id: "m1_c", name: "Unit 1: Matrices & Linear Algebra (Rank, Cayley-Hamilton, Eigenvalues)" },
            { id: "m2_c", name: "Unit 2: Differential Calculus I (Successive Diff, Leibnitz Theorem)" },
            { id: "m3_c", name: "Unit 3: Differential Calculus II (Partial Derivatives, Euler's, Maxima-Minima)" },
            { id: "m4_c", name: "Unit 4: Multiple Integrals (Beta-Gamma, Double/Triple Integrals)" },
            { id: "m5_c", name: "Unit 5: Vector Calculus (Grad, Div, Curl, Gauss Divergence, Stokes)" }
          ],
          defaultLinks: [
            { title: "Engineering Mathematics-I PYQs (AKTU 5-Year)", url: "https://aktu.ac.in/" }
          ]
        },
        {
          id: "BEC101",
          name: "Basic Electronics Engineering",
          code: "BEC101",
          credits: 4,
          units: [
            { id: "ec1", name: "Unit 1: Semiconductor Diodes & Applications (PN Junction, Zener, Rectifiers)" },
            { id: "ec2", name: "Unit 2: Bipolar Junction Transistors (BJT Characteristics, CE/CB/CC Configurations)" },
            { id: "ec3", name: "Unit 3: Field Effect Transistors (JFET, MOSFET, Operation & Bias)" },
            { id: "ec4", name: "Unit 4: Operational Amplifiers (Inverting/Non-Inverting Op-Amp, Summing, Integrator)" },
            { id: "ec5", name: "Unit 5: Digital Electronics (Number Systems, Logic Gates, Boolean Simplification)" }
          ],
          defaultLinks: [
            { title: "Basic Electronics Short Notes & Numerical Guide", url: "https://aktu.ac.in/" }
          ]
        },
        {
          id: "BME101_chem",
          name: "Fundamentals of Mechanical Engineering (FME)",
          code: "BME101",
          credits: 4,
          units: [
            { id: "me1_c", name: "Unit 1: Mechanics & Equilibrium (Force Systems, Lami's, Trusses)" },
            { id: "me2_c", name: "Unit 2: Strength & Elasticity (Hooke's Law, Stress-Strain Relations)" },
            { id: "me3_c", name: "Unit 3: Thermodynamic Principles (1st & 2nd Laws, Engine Cycles)" },
            { id: "me4_c", name: "Unit 4: Fluid Mechanics Basics (Pascal's, Continuity & Bernoulli)" },
            { id: "me5_c", name: "Unit 5: Materials, Manufacturing & Machining Fundamentals" }
          ],
          defaultLinks: [
            { title: "FME Complete Units 1-5 Summary", url: "https://aktu.ac.in/" }
          ]
        },
        {
          id: "BAS105",
          name: "Soft Skills & Professional Communication",
          code: "BAS105",
          credits: 3,
          units: [
            { id: "ss1", name: "Unit 1: Essentials of Technical Communication (Verbal/Non-Verbal, Barriers)" },
            { id: "ss2", name: "Unit 2: Professional Vocabulary & Grammar in Use" },
            { id: "ss3", name: "Unit 3: Reading & Comprehension of Technical Texts" },
            { id: "ss4", name: "Unit 4: Technical Writing (Formal Emails, Memos, Proposals, Reports)" },
            { id: "ss5", name: "Unit 5: Presentation Skills & Group Discussion Etiquette" }
          ],
          defaultLinks: [
            { title: "Professional Report & Resume Writing Templates", url: "https://aktu.ac.in/" }
          ]
        }
      ]
    },
    sem2: {
      number: 2,
      title: "Semester 2",
      year: "1st Year (Advancement)",
      creditsTotal: 22,
      subtitle: "Group Interchange — Completing First Year Universal Core",
      previewText: "Semester 2 balances your First Year foundation! If you took Physics Group in Sem 1, you will study Chemistry Group subjects (Engg Chemistry, Basic Electronics, Soft Skills), Mathematics-II, and Workshop Practice.",
      subjects: [
        { id: "BAS203", name: "Engineering Mathematics-II", code: "BAS203", credits: 4, preview: "Ordinary Differential Equations, Series Solutions, Laplace Transforms, Fourier Series, PDEs." },
        { id: "GRP2", name: "Group Exchange Subject (Physics or Chemistry)", code: "BAS201/202", credits: 4, preview: "Engineering Physics or Engineering Chemistry based on your Sem 1 interchange." },
        { id: "ENG2", name: "Electrical / Electronics Exchange", code: "BEE201/BEC201", credits: 4, preview: "Basic Electrical or Basic Electronics Engg to complete fundamental circuit literacy." },
        { id: "ENG3", name: "PPS / Mechanical Engg Exchange", code: "BCS201/BME201", credits: 4, preview: "Programming for Problem Solving or FME based on interchange syllabus." },
        { id: "WS201", name: "Engineering Graphics & Design / Workshop", code: "BCE201", credits: 3, preview: "Orthographic Projections, Isometric Views, CAD Drawings & Workshop Practice." }
      ]
    },
    sem3: {
      number: 3,
      title: "Semester 3",
      year: "2nd Year (Core Mechanical)",
      creditsTotal: 23,
      subtitle: "The Pure Mechanical Core Begins — Energy, Fluids & Structures",
      previewText: "Welcome to true Mechanical Engineering! Sem 3 dives deep into the thermodynamic foundation of engines, fluid statics/dynamics, and mechanics of solid structures.",
      subjects: [
        { id: "KME301", name: "Thermodynamics", code: "KME301", credits: 4, preview: "Zeroth, First & Second Laws, Entropy, Exergy, Pure Substance behavior, Psychrometry." },
        { id: "KME302", name: "Fluid Mechanics & Fluid Machines", code: "KME302", credits: 4, preview: "Fluid kinematics, Navier-Stokes intro, Bernoulli applications, Boundary layers, Turbines & Pumps." },
        { id: "KME303", name: "Materials Engineering", code: "KME303", credits: 3, preview: "Crystal structures, Phase diagrams, Iron-Carbon equilibrium, Heat treatment, TTT diagrams." },
        { id: "KOE038", name: "Engineering Mechanics", code: "KME304", credits: 3, preview: "2D/3D Equilibrium, Trusses & Frames, Centroids, Friction, Virtual work principle." },
        { id: "BAS303", name: "Mathematics-IV (PDEs & Probability)", code: "KAS302", credits: 4, preview: "Partial Differential Equations, Statistical techniques, Probability distributions, Sampling." }
      ]
    },
    sem4: {
      number: 4,
      title: "Semester 4",
      year: "2nd Year (Applied Mechanical)",
      creditsTotal: 22,
      subtitle: "Applied Mechanics, Machine Kinematics & Manufacturing",
      previewText: "Semester 4 transforms solid and fluid theories into working machinery with Strength of Materials, Applied Thermo, and Kinematic mechanisms.",
      subjects: [
        { id: "KME401", name: "Applied Thermodynamics", code: "KME401", credits: 4, preview: "Steam generators, Rankine cycle reheat/regeneration, Steam nozzles, Gas turbines & Jet propulsion." },
        { id: "KME402", name: "Strength of Materials (SOM)", code: "KME402", credits: 4, preview: "Bending & Shear stresses in beams, Torsion in shafts, Mohr's circle, Deflection, Euler columns." },
        { id: "KME403", name: "Kinematics of Machines", code: "KME403", credits: 3, preview: "Inversion of kinematic chains, Velocity/Acceleration diagrams, Cam profiles, Gear trains & Gyroscope." },
        { id: "KME404", name: "Manufacturing Processes", code: "KME404", credits: 3, preview: "Metal casting design, Forging/Rolling, Conventional & Non-conventional machining, Welding metallurgy." },
        { id: "KNC401", name: "Universal Human Values & Professional Ethics", code: "KNC401", credits: 3, preview: "Harmony in self, family, society, and nature. Professional code of ethics for engineers." }
      ]
    },
    sem5: {
      number: 5,
      title: "Semester 5",
      year: "3rd Year (Advanced Systems)",
      creditsTotal: 22,
      subtitle: "Heat Transfer, Dynamics & Machine Element Design",
      previewText: "Semester 5 introduces heavy computational and analytical design: designing shafts, bearings, and clutches while mastering conduction, convection, and radiation.",
      subjects: [
        { id: "KME501", name: "Heat and Mass Transfer (HMT)", code: "KME501", credits: 4, preview: "Steady/Transient conduction, Extended surfaces (fins), Forced/Natural convection, Heat exchangers (LMTD/NTU)." },
        { id: "KME502", name: "Strength of Machine Elements / Design-I", code: "KME502", credits: 4, preview: "Fatigue failure theories (Soderberg, Goodman), Design of joints, Riveted/Welded joints, Shafts & Keys." },
        { id: "KME503", name: "Dynamics of Machines", code: "KME503", credits: 3, preview: "Static & Dynamic balancing of masses, Flywheels, Turning moment diagrams, Governors, Vibration analysis." },
        { id: "KME051", name: "I.C. Engines & Gas Turbines", code: "KME051", credits: 3, preview: "Combustion in SI/CI engines, Fuel injection systems, Supercharging, Engine testing & Emission standards." },
        { id: "KNC501", name: "Constitution of India, Law & Engineering", code: "KNC501", credits: 2, preview: "Constitutional framework, Fundamental rights, IPR, Cyber laws, Contract Act." }
      ]
    },
    sem6: {
      number: 6,
      title: "Semester 6",
      year: "3rd Year (Design & Industry)",
      creditsTotal: 22,
      subtitle: "Advanced Design, Thermal Engineering (RAC) & CAD/CAM",
      previewText: "Semester 6 gears up for real-world industry practice with Refrigeration & AC, Machine Design-II (gears, bearings, springs), CAD/CAM software, and mandatory internship readiness.",
      subjects: [
        { id: "KME601", name: "Design of Machine Elements-II", code: "KME601", credits: 4, preview: "Spur, Helical, Bevel & Worm gears, Sliding contact bearings, Rolling contact bearings, Helical springs." },
        { id: "KME602", name: "Refrigeration and Air Conditioning (RAC)", code: "KME602", credits: 4, preview: "Vapour compression cycles (VCRS), Refrigerants & Eco-alternatives, Psychrometric chart, Cooling load calculations." },
        { id: "KME603", name: "Computer Aided Design / CAM", code: "KME603", credits: 3, preview: "Transformations, Wireframe/Surface/Solid modeling, G-code & M-code CNC programming, Rapid prototyping." },
        { id: "KME061", name: "Special Departmental Elective (e.g. Mechatronics)", code: "KME061", credits: 3, preview: "Microcontrollers, Sensors, Actuators, PLC programming & Electro-mechanical integration." },
        { id: "KME651", name: "Industrial Summer Internship Assessment", code: "KME651", credits: 2, preview: "4-6 weeks industrial training report, technical presentation & industrial viva." }
      ]
    },
    sem7: {
      number: 7,
      title: "Semester 7",
      year: "4th Year (Capstone & Placement)",
      creditsTotal: 21,
      subtitle: "Automobile Systems, Power Plants & Major Project Phase 1",
      previewText: "Final Year begins! Work on high-level mechanical systems, Power Plant economics, Automobile dynamics, and launch your Capstone Major Project.",
      subjects: [
        { id: "KME701", name: "Automobile Engineering & EV Systems", code: "KME701", credits: 4, preview: "Chassis layout, Transmission systems, Differential, Steering geometry, Electric Vehicle powertrains & Battery tech." },
        { id: "KME702", name: "Power Plant Engineering", code: "KME702", credits: 4, preview: "Thermal, Hydroelectric, Nuclear power plants, Tariff calculation, Load curves, Environmental impact." },
        { id: "KME071", name: "Open Elective / Operations Research", code: "KOE071", credits: 3, preview: "Linear programming, Simplex method, Transportation models, Queuing theory, CPM/PERT." },
        { id: "KME751", name: "Major Project-1 / Capstone Phase-I", code: "KME751", credits: 4, preview: "Literature review, Problem formulation, CAD modeling/simulation, Synopsis approval & Interim viva." },
        { id: "GATE_PREP", name: "GATE & Placement Technical Interview Tracker", code: "AUDIT", credits: 2, preview: "Core ME revision: SOM, Thermo, Fluids, Production engineering mock tests." }
      ]
    },
    sem8: {
      number: 8,
      title: "Semester 8",
      year: "4th Year (Graduation & Farewell)",
      creditsTotal: 18,
      subtitle: "Renewable Energy, Total Quality & Final Capstone Defense",
      previewText: "The final lap of your B.Tech journey. Complete your Major Project fabrication, master Total Quality Management & Green Energy, and unlock your official Graduation Letter!",
      subjects: [
        { id: "KME801", name: "Non-Conventional Energy Resources", code: "KME801", credits: 3, preview: "Solar thermal/PV, Wind energy turbines, Biomass conversion, Geothermal, Hydrogen fuel cells." },
        { id: "KME802", name: "Total Quality Management (TQM)", code: "KME802", credits: 3, preview: "Six Sigma principles, ISO 9000 certification, Deming philosophy, Kaizen, 5S, Quality Circles." },
        { id: "KME851", name: "Major Project Phase-2 (Fabrication & Defense)", code: "KME851", credits: 8, preview: "Working prototype / FEA simulation validation, Project dissertation report, External viva examination." },
        { id: "KME852", name: "Comprehensive Technical Viva Voce", code: "KME852", credits: 2, preview: "Comprehensive oral review spanning all 4 years of Mechanical Engineering core concepts." },
        { id: "GRAD_LETTER", name: "🎓 Graduate Engineer Felicitation Letter", code: "HONORS", credits: 2, preview: "A heartfelt keepsake letter celebrating 4 years of resilience, dedication, and your B.Tech ME degree!" }
      ]
    }
  },

  // 40+ Mechanical & Engineering Formulas
  formulas: [
    // Sem 1 Maths & Physics
    {
      id: "f_euler",
      category: "maths_physics",
      categoryLabel: "Sem 1 Maths & Physics",
      name: "Euler's Formula for Homogeneous Functions",
      formula: "x \\frac{\\partial u}{\\partial x} + y \\frac{\\partial u}{\\partial y} = n \\cdot u",
      description: "Applies to homogeneous functions of degree n. Extremely high-frequency in AKTU Unit 3 Differential Calculus.",
      variables: "u = f(x, y) homogeneous function, n = degree of homogeneity",
      siUnits: "Dimensionless"
    },
    {
      id: "f_cayley",
      category: "maths_physics",
      categoryLabel: "Sem 1 Maths & Physics",
      name: "Cayley-Hamilton Theorem",
      formula: "|A - \\lambda I| = 0 \\implies P(A) = 0",
      description: "Every square matrix satisfies its own characteristic equation. Used to find matrix inverse A⁻¹ and high matrix powers Aⁿ.",
      variables: "A = Square Matrix, \\lambda = Eigenvalues, I = Identity Matrix",
      siUnits: "Matrix notation"
    },
    {
      id: "f_debroglie",
      category: "maths_physics",
      categoryLabel: "Sem 1 Maths & Physics",
      name: "de-Broglie Matter Wave Wavelength",
      formula: "\\lambda = \\frac{h}{p} = \\frac{h}{m \\cdot v} = \\frac{h}{\\sqrt{2mE}}",
      description: "Dual nature of matter relating wave nature (wavelength) to particle momentum.",
      variables: "h = Planck's constant (6.626 \\times 10^{-34} J\\cdot s), p = momentum, m = mass, E = kinetic energy",
      siUnits: "\\lambda: meters [m]"
    },
    {
      id: "f_maxwell",
      category: "maths_physics",
      categoryLabel: "Sem 1 Maths & Physics",
      name: "Maxwell's Equations (Differential Form in Vacuum)",
      formula: "\\nabla \\cdot E = 0, \\quad \\nabla \\cdot B = 0, \\quad \\nabla \\times E = -\\frac{\\partial B}{\\partial t}, \\quad \\nabla \\times B = \\mu_0 \\epsilon_0 \\frac{\\partial E}{\\partial t}",
      description: "Four fundamental partial differential equations unifying electricity and magnetism into electromagnetic radiation.",
      variables: "E = Electric Field, B = Magnetic Flux Density, \\mu_0 = Permeability, \\epsilon_0 = Permittivity",
      siUnits: "E: [V/m], B: [Tesla]"
    },
    {
      id: "f_poynting",
      category: "maths_physics",
      categoryLabel: "Sem 1 Maths & Physics",
      name: "Poynting Vector (EM Wave Power Density)",
      formula: "\\vec{S} = \\frac{1}{\\mu_0} (\\vec{E} \\times \\vec{B})",
      description: "Represents directional energy flux density (rate of energy transfer per unit area) of an electromagnetic field.",
      variables: "S = Poynting Vector, E = Electric Field, B = Magnetic Field",
      siUnits: "Watts per square meter [W/m²]"
    },

    // FME / Mechanics
    {
      id: "f_lami",
      category: "fme_mechanics",
      categoryLabel: "FME / Mechanics",
      name: "Lami's Theorem for Coplanar Concurrent Forces",
      formula: "\\frac{F_1}{\\sin \\alpha} = \\frac{F_2}{\\sin \\beta} = \\frac{F_3}{\\sin \\gamma}",
      description: "If three coplanar forces acting at a point keep it in equilibrium, each force is proportional to the sine of the angle between the other two.",
      variables: "F_1, F_2, F_3 = Forces in equilibrium, \\alpha, \\beta, \\gamma = opposite angles",
      siUnits: "Newtons [N]"
    },
    {
      id: "f_hooke",
      category: "fme_mechanics",
      categoryLabel: "FME / Mechanics",
      name: "Hooke's Law & Direct Normal Stress",
      formula: "\\sigma = E \\cdot \\epsilon = \\frac{F}{A}, \\quad \\delta L = \\frac{F \\cdot L}{A \\cdot E}",
      description: "Within proportional limit, axial stress is linearly proportional to strain. Fundamental to structural axial deformation.",
      variables: "\\sigma = stress, E = Young's modulus, \\epsilon = strain, F = axial load, A = cross-sectional area, L = original length",
      siUnits: "\\sigma, E: Pascal [Pa] or [N/m²]; \\delta L: meters [m]"
    },
    {
      id: "f_poisson",
      category: "fme_mechanics",
      categoryLabel: "FME / Mechanics",
      name: "Poisson's Ratio & Elastic Constants Relation",
      formula: "\\mu = -\\frac{\\epsilon_{lateral}}{\\epsilon_{longitudinal}}, \\quad E = 2G(1 + \\mu) = 3K(1 - 2\\mu)",
      description: "Ratio of transverse contraction to longitudinal elongation. Links Young's modulus (E), Shear modulus (G), and Bulk modulus (K).",
      variables: "\\mu = Poisson's ratio (typical metals: 0.25 - 0.35), G = Modulus of Rigidity, K = Bulk Modulus",
      siUnits: "\\mu: Dimensionless; E, G, K: [Pa]"
    },
    {
      id: "f_friction",
      category: "fme_mechanics",
      categoryLabel: "FME / Mechanics",
      name: "Limiting Static Friction & Angle of Repose",
      formula: "F_s = \\mu_s \\cdot R_N, \\quad \\tan \\phi = \\mu_s",
      description: "Maximum frictional resistance opposing imminent relative motion between dry contacting surfaces.",
      variables: "F_s = limiting friction force, \\mu_s = coefficient of static friction, R_N = normal reaction, \\phi = angle of friction",
      siUnits: "F_s, R_N: [N]; \\mu_s: Dimensionless"
    },

    // Thermodynamics
    {
      id: "f_first_law",
      category: "thermo",
      categoryLabel: "Thermodynamics",
      name: "First Law of Thermodynamics (Closed System Process)",
      formula: "Q = \\Delta U + W, \\quad \\delta q = du + p \\cdot dv",
      description: "Conservation of energy for a closed system executing a quasi-static process with boundary work.",
      variables: "Q = Heat added to system, \\Delta U = Change in Internal Energy (m \\cdot c_v \\cdot \\Delta T), W = Boundary work",
      siUnits: "Joules [J] or [kJ]"
    },
    {
      id: "f_sfie",
      category: "thermo",
      categoryLabel: "Thermodynamics",
      name: "Steady Flow Energy Equation (SFEE)",
      formula: "h_1 + \\frac{V_1^2}{2} + g z_1 + q = h_2 + \\frac{V_2^2}{2} + g z_2 + w",
      description: "Open system energy balance per unit mass for nozzles, turbines, compressors, boilers, and diffusers.",
      variables: "h = specific enthalpy, V = fluid velocity, z = elevation, q = heat transfer/kg, w = shaft work/kg",
      siUnits: "Joules per kilogram [J/kg]"
    },
    {
      id: "f_carnot",
      category: "thermo",
      categoryLabel: "Thermodynamics",
      name: "Carnot Heat Engine Thermal Efficiency",
      formula: "\\eta_{carnot} = 1 - \\frac{T_L}{T_H} = \\frac{T_H - T_L}{T_H}",
      description: "Theoretical maximum possible efficiency between two thermal reservoirs. All reversible engines have equal efficiency.",
      variables: "T_H = Source temperature in Kelvin, T_L = Sink temperature in Kelvin",
      siUnits: "Dimensionless (percentage %)"
    },
    {
      id: "f_otto",
      category: "thermo",
      categoryLabel: "Thermodynamics",
      name: "Air-Standard Otto Cycle Efficiency (Petrol Engines)",
      formula: "\\eta_{otto} = 1 - \\frac{1}{r_c^{\\gamma - 1}}",
      description: "Efficiency of constant-volume heat addition cycle used in spark-ignition (petrol) engines.",
      variables: "r_c = Compression ratio (V_1 / V_2), \\gamma = Adiabatic heat capacity ratio (c_p / c_v \\approx 1.4 for air)",
      siUnits: "Dimensionless"
    },
    {
      id: "f_diesel",
      category: "thermo",
      categoryLabel: "Thermodynamics",
      name: "Air-Standard Diesel Cycle Efficiency",
      formula: "\\eta_{diesel} = 1 - \\frac{1}{r_c^{\\gamma - 1}} \\left[ \\frac{r_{co}^\\gamma - 1}{\\gamma(r_{co} - 1)} \\right]",
      description: "Constant-pressure heat addition cycle for compression-ignition engines.",
      variables: "r_c = compression ratio, r_{co} = cut-off ratio (V_3 / V_2), \\gamma = 1.4",
      siUnits: "Dimensionless"
    },

    // Fluid & SOM
    {
      id: "f_bernoulli",
      category: "fluid_som",
      categoryLabel: "Fluid & SOM",
      name: "Bernoulli's Equation for Incompressible Streamline Flow",
      formula: "\\frac{p}{\\rho g} + \\frac{V^2}{2g} + z = \\text{Constant} = \\text{Total Head } H",
      description: "Sum of pressure head, velocity head, and elevation head remains constant along a frictionless streamline.",
      variables: "p = pressure, \\rho = fluid density, g = 9.81 m/s², V = velocity, z = datum elevation",
      siUnits: "Meters of fluid column [m]"
    },
    {
      id: "f_reynolds",
      category: "fluid_som",
      categoryLabel: "Fluid & SOM",
      name: "Reynolds Number (Flow Regime Classifier)",
      formula: "Re = \\frac{\\rho V D}{\\mu} = \\frac{V D}{\\nu}",
      description: "Ratio of inertial forces to viscous forces in pipe flow. Laminar flow when Re < 2000; Turbulent when Re > 4000.",
      variables: "\\rho = density, V = velocity, D = pipe diameter, \\mu = dynamic viscosity, \\nu = kinematic viscosity (\\mu / \\rho)",
      siUnits: "Dimensionless"
    },
    {
      id: "f_bending",
      category: "fluid_som",
      categoryLabel: "Fluid & SOM",
      name: "Pure Bending Equation (Flexure Formula)",
      formula: "\\frac{M}{I} = \\frac{\\sigma_b}{y} = \\frac{E}{R}",
      description: "Relates bending moment (M), second moment of area (I), fiber bending stress (\\sigma_b), distance from neutral axis (y), Young's modulus (E), and radius of curvature (R).",
      variables: "M = Bending Moment [N·m], I = Moment of Inertia [m⁴], \\sigma_b = Bending Stress [Pa], y = distance [m]",
      siUnits: "\\sigma_b: [Pa]; M: [N·m]"
    },
    {
      id: "f_torsion",
      category: "fluid_som",
      categoryLabel: "Fluid & SOM",
      name: "Torsion Equation for Circular Shafts",
      formula: "\\frac{T}{J} = \\frac{\\tau}{r} = \\frac{G \\theta}{L}",
      description: "Governs torque transmission and shear stress distribution in solid and hollow cylindrical drive shafts.",
      variables: "T = Torque [N·m], J = Polar Moment of Inertia (\\pi D^4 / 32) [m⁴], \\tau = shear stress [Pa], r = radius, G = shear modulus, \\theta = angle of twist in radians, L = length",
      siUnits: "\\tau: [Pa]; T: [N·m]; \\theta: [rad]"
    },
    {
      id: "f_euler_column",
      category: "fluid_som",
      categoryLabel: "Fluid & SOM",
      name: "Euler's Critical Buckling Load for Long Columns",
      formula: "P_{cr} = \\frac{\\pi^2 E I}{L_e^2}",
      description: "Critical axial compressive load at which a slender column buckles elastically.",
      variables: "P_{cr} = Critical buckling load, E = Young's modulus, I = Minimum area moment of inertia, L_e = Effective length based on end fixity",
      siUnits: "Newtons [N]"
    }
  ],

  // 6 Core Unit Conversion Categories
  conversions: {
    pressure: {
      name: "Pressure",
      base: "Pa",
      units: {
        Pa: 1,
        kPa: 1e3,
        MPa: 1e6,
        bar: 1e5,
        atm: 101325,
        psi: 6894.757
      }
    },
    energy: {
      name: "Energy",
      base: "J",
      units: {
        J: 1,
        kJ: 1e3,
        kcal: 4184,
        kWh: 3.6e6
      }
    },
    power: {
      name: "Power",
      base: "W",
      units: {
        W: 1,
        kW: 1e3,
        HP: 745.699872 // Imperial Mechanical Horsepower
      }
    },
    force: {
      name: "Force & Torque",
      base: "N",
      units: {
        N: 1,
        kN: 1e3,
        "N·m": 1, // Normalized standard torque representation
        kgf: 9.80665
      }
    },
    angle: {
      name: "Angle & Speed",
      base: "rad",
      units: {
        rad: 1,
        deg: Math.PI / 180,
        RPM: (2 * Math.PI) / 60, // Convert RPM to rad/s equivalent
        "rad/s": 1
      }
    },
    temperature: {
      name: "Temperature",
      isTemperature: true,
      units: ["°C", "K", "°F"]
    }
  },

  // 12 Classy, Warm, Natural Hinglish Mood Booster Lines
  moodBoosters: [
    "Break le lo yaar, paani piyo. Ek exam se duniya khatam nahi ho rahi — tum aaram se phod dogi! 💛",
    "Yaad dila doon — tum bahut smart ho, bas abhi thodi thaki hui ho. Take a gentle breath ✨",
    "AKTU ke papers mushkil ho sakte hain, par tumhare determination se zyada nahi. You got this! ⚙️",
    "Ek cup chai ya coffee piyo. Tumhari smile har physics formula se zyada luminous hai ☕",
    "Mechanical engineering tough hai, lekin tum usse bhi zyada resilient ho. Har unit step by step phodenge!",
    "Jab bhi overwhelm lage, sirf agle 25 minute par dhyan do. Baki sab baad me sambhal lenge 🌿",
    "B.Tech ek marathon hai sprint nahi. Aaj tumne jitna bhi padha, that counts and I am proud of you.",
    "Machines understand physics, but you understand perseverance. Keep going, future engineer sahiba 🚀",
    "Agar thermodynamics confused kare toh chill — Carnot cycle bhi ideal hota hai, perfect koi nahi hota!",
    "Bas thoda sa revision bacha hai. Apne pace pe chalo, tumhara competition sirf tumse hai 💫",
    "Tumhara future bahut bright hai, aur tumhari mehnat waste nahi jaayegi. Trust the process 💛",
    "Sone se pehle khud ko shabashi dena mat bhoolna. Proud of you today and always! 🌙"
  ]
};
