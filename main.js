/**
 * SILVIA EMULI_PORTFOLIO
 * Minimalist Totem Index, Negative Hover Band, Collision-Free Disaligned Previews (Logo + Key Visual),
 * Light/Night Mode Switcher, Who Am I & Contacts Overlay,
 * "social." Reference Layout for Project Pages with Original Portfolio Texts & 01-07 Process Flow
 */

document.addEventListener('DOMContentLoaded', () => {

  // =========================================================================
  // 1. COMPLETE PORTFOLIO ARCHIVE
  // =========================================================================
  const PROJECT_ORDER = ['curi', 'biboo', 'mia', 'sapizzedda'];

  const PROJECTS = {
    mia: {
      index: '03_04',
      title: 'MIA',
      category: '01_ SERVICE DESIGN & FIELD RESEARCH',
      context: 'Master Thesis _ 2026 _ Individual Project',
      staggerHero: ['MIA _ SERVICE', '&amp; DIGITAL', 'MOBILITY SERVICE', 'SYSTEM.'],
      keywords: ['Service Design', 'Field Research', 'Systems Thinking', 'Public Mobility'],
      logo: 'assets/logos/mia-logo.png',
      heroVisual: {
        src: 'assets/logos/mia-logo.png',
        tag: 'MIA BRAND LOGO',
        isLogo: true
      },
      stats: [
        { num: '2026', label: 'reference year' }
      ],
      overview:
        'MIA is a Product-Service System designed to improve first- and last-mile accessibility to public transportation in the Milan-Brianza area. It connects existing mobility services, public transport and a targeted mobility credit through an integrated service and digital experience.',
      challenge:
        'Improve access to public transportation in peri-urban areas, where first- and last-mile connections are often fragmented or insufficient, creating barriers to the use of public transport.',
      value:
        'Make public transport more accessible and easier to use by improving last-mile continuity and connecting fragmented mobility services into a more coherent experience.',
      offerings: {
        primary: {
          title: 'Adaptive Journey Planning & Reliability Intelligence',
          desc: 'Context-aware multimodal routing engine that prioritizes emotional reassurance, transfer continuity, and user-validated conditions over rigid static timetables.',
          points: [
            {
              type: 'does',
              label: '5-Layer Routing Engine',
              text: 'Algorithmic pipeline (Input, Filtering, Prioritization, Recommendation, Learning Loop) weighting safe transfers and real-time conditions.'
            },
            {
              type: 'does',
              label: 'Lightweight Trip Feedback',
              text: 'Contextual micro-prompts on station lighting, perceived safety, crowding, and transfer continuity.'
            },
            {
              type: 'does',
              label: 'User-Recommended Routes',
              text: 'Predictable journeys marked by collective traveler validation with minimal waiting uncertainty.'
            },
            {
              type: 'doesnt',
              label: 'What it replaces',
              text: 'Eliminates blind reliance on theoretical schedules and avoids unmonitored, stressful peri-urban transfer delays.'
            }
          ]
        },
        secondary: {
          items: [
            {
              title: 'Reassurance & Safety Support',
              tagline: 'Emotional trust & personal security',
              points: [
                'Persistent reassurance shield icon accessible in the same location across every app view.',
                'Hold 2 seconds to trigger instant safety support: 112 Where ARE U emergency call, Viola Walk Home companion, or Safe Ride live path sharing.'
              ]
            },
            {
              title: 'Behaviour Support & Mobility Dashboard',
              tagline: 'Habit tracking & tangible impact',
              points: [
                'Personal mobility dashboard tracking multi-modal travel patterns and milestones.',
                'Tangible impact indicators: visual quantification of CO2 saved (12kg) and money saved (€45).'
              ]
            }
          ]
        },
        touchpoint: {
          title: 'MIA Mobile App System · 12 Screen User Flow',
          subtitle: 'End-to-end trip planning, real-time reassurance overlay, feedback prompt & mobility dashboard.',
          hint: 'Drag horizontally or use arrows to scroll screens →',
          src: 'assets/mia/app-frames.png',
          aspect: 'is-mobile'
        }
      },
      processTimeline: {
        accentColor: '#dfff38',
        timeline: {
          duration: '6 Months',
          iterations: '4 Iterations',
          screens: '24+ Touchpoints'
        },
        role: ['Lead Service Designer', 'UX / UI & System Strategist'],
        phases: [
          {
            num: '01',
            title: 'RESEARCH & TERRITORY STRATEGY',
            offset: '0%',
            width: '38%',
            tags: ['Territory Mapping', 'Commuter Interviews (28)', 'Field Shadowing', 'JTBD Framework', 'Pain Point Synthesis']
          },
          {
            num: '02',
            title: 'SERVICE LOGIC & ARCHITECTURE',
            offset: '22%',
            width: '42%',
            tags: ['System Loop', '5-Layer Routing Logic', 'Touchpoint Matrix', 'Safety Hub Protocol', 'Service Blueprint']
          },
          {
            num: '03',
            title: 'DIGITAL UI & INTERACTION DESIGN',
            offset: '46%',
            width: '38%',
            tags: ['Information Architecture', 'Wireframing', 'Visual Design System', '12 Mobile Screens', 'Driver Terminal'],
            cursor: 'Silvia'
          },
          {
            num: '04',
            title: 'SIMULATION & VALIDATION',
            offset: '70%',
            width: '30%',
            tags: ['Usability Testing', 'Multimodal Simulation', 'Feedback Loop', 'Thesis Defense']
          }
        ]
      },
      touchpointScreens: [
        {
          chapter: '( a ) Onboarding & Profiling',
          title: 'Tailored Mobility Setup',
          desc: 'Traveler accessibility preferences, preferred walking distance, transfer safety criteria, and credit subscription.',
          icon: '⚡',
          badge: 'SCREEN 01',
          action: 'Select Commuter Profile',
          image: 'assets/mia/iphone-mockup.png'
        },
        {
          chapter: '( b ) Adaptive Routing',
          title: '5-Layer Journey Intelligence',
          desc: 'Real-time multi-modal routing weighting transfer continuity, station lighting, and collective passenger validation over static schedules.',
          icon: '🧭',
          badge: 'SCREEN 02',
          action: 'Calculate Reliable Route',
          image: null
        },
        {
          chapter: '( c ) In-Ride Experience',
          title: 'Live Journey Companion',
          desc: 'Real-time virtual stop alerts, transfer connection countdown, and effortless one-tap trip condition micro-feedback.',
          icon: '🚌',
          badge: 'SCREEN 03',
          action: 'Monitor Live Trip',
          image: null
        },
        {
          chapter: '( d ) Safety Hub & Support',
          title: 'Persistent Reassurance Shield',
          desc: 'Global reassurance trigger: hold 2 seconds for instant 112 emergency routing or Viola Walk Home companion accompaniment.',
          icon: '🛡️',
          badge: 'SCREEN 04',
          action: 'Activate Safety Shield',
          image: null
        }
      ],
      narrative: {
        title: 'FROM COMPLEXITY TO OPPORTUNITY',
        text: 'Given the scale and complexity of the project, I chose to synthesize the process through its seven key stages, highlighting the tools that shaped the final service and digital experience. The visuals shown throughout the following sections represent a selection of the project outputs.'
      },
      hoverVisual: {
        side: 'left',
        src: 'assets/mia/mia-phone-render-official.png',
        w: 190,
        h: 295,
        offset: { x: -40, y: -10 }
      },
      // Hero Hover Previews: Left = Project Logo, Right = Representative Project Image
      hoverPhotos: {
        left: { src: 'assets/logos/mia-logo.png', w: 160, h: 190 },
        right: { src: 'assets/mia/mia-phone-render-official.png', w: 240, h: 240 }
      },
      // Original 7-Stage Process Flow (01_ to 07_) in the "social." Bento Grid Layout
      // All 7 step cards in white (is-white-card), all visual/map/image containers in black
      bentoStages: [
        {
          type: 'card-and-visual',
          reverse: false,
          card: {
            num: '01',
            title: 'UNDERSTAND THE CONTEXT',
            white: true,
            tools: [
              'Desk Research',
              'Literature Review',
              'Market Research',
              'Trend Analysis',
              'Case Study Analysis',
              'Benchmarking'
            ]
          },
          visual: {
            src: 'assets/mia/territory-map.png',
            tag: 'TERRITORIAL CONTEXT _ MILAN & MONZA BRIANZA',
            darkInLightbox: true
          }
        },
        {
          type: 'card-and-personas',
          card: {
            num: '02',
            title: 'UNDERSTAND THE USER',
            white: true,
            tools: [
              'Survey',
              'User Interviews',
              'Personas',
              'User Journey Mapping',
              'Pain Point Mapping',
              'Insight Clustering'
            ]
          },
          personas: [
            {
              id: 'maria',
              btnLabel: 'Maria _ Age 52',
              src: 'assets/mia/persona-maria.png',
              tag: 'PERSONA 01 _ MARIA (AGE 52)'
            },
            {
              id: 'giulia',
              btnLabel: 'Giulia _ Age 21',
              src: 'assets/mia/persona-giulia.png',
              tag: 'PERSONA 02 _ GIULIA (AGE 21)'
            },
            {
              id: 'luca',
              btnLabel: 'Luca _ Age 24',
              src: 'assets/mia/persona-luca.png',
              tag: 'PERSONA 03 _ LUCA (AGE 24)'
            }
          ]
        },
        {
          type: 'card-and-visual',
          reverse: false,
          card: {
            num: '03',
            title: 'MAP THE SYSTEM',
            white: true,
            tools: [
              'Stakeholder Mapping',
              'Ecosystem Mapping',
              'Service Mapping',
              'Opportunity Mapping',
              'Problem Framing',
              'How Might We'
            ]
          },
          visual: {
            src: 'assets/mia/stakeholder-map.png',
            tag: 'STAKEHOLDER MAP'
          }
        },
        {
          type: 'card-and-visual',
          reverse: true,
          card: {
            num: '04',
            title: 'CO-DESIGN AND IDEATE',
            white: true,
            tools: [
              'Co-design Workshops x2',
              'Brainstorming',
              'Idea Prioritization',
              'Concept Development',
              'Scenario Building',
              'Low-fi Prototyping'
            ]
          },
          visual: {
            src: 'assets/mia/codesign-session.png',
            tag: 'CO-DESIGN SESSION'
          }
        },
        {
          type: 'card-and-dual-visuals',
          card: {
            num: '05',
            title: 'DESIGN THE SERVICE',
            white: true,
            tools: [
              'Offering Map',
              'User Journey',
              'Service Blueprint',
              'Service Architecture',
              'Governance Model',
              'Business Model',
              'Money Flow'
            ]
          },
          visuals: [
            {
              src: 'assets/mia/offering-map.png',
              tag: 'OFFERING MAP',
              darkInLightbox: true
            },
            {
              src: 'assets/mia/service-architecture.png',
              tag: 'SERVICE, FINANCIAL & DATA FLOW'
            }
          ],
          verticalScrollBoard: {
            src: 'assets/mia/maas-logic.png',
            tag: 'MAAS LOGIC _ CONCEPTUAL FLOW',
            hint: 'Scroll top to bottom or click to enlarge',
            darkInLightbox: true
          },
          journeyMaps: [
            {
              id: 'giulia',
              btnLabel: 'Giulia _ Collective Last-Mile',
              src: 'assets/mia/journey-giulia.png',
              tag: 'USER JOURNEY MAP _ GIULIA (COLLECTIVE LAST-MILE & SAFETY SUPPORT)'
            },
            {
              id: 'maria',
              btnLabel: 'Maria _ Fallback Logic',
              src: 'assets/mia/journey-maria.png',
              tag: 'USER JOURNEY MAP _ MARIA (SAFETY-ORIENTED WITH FALLBACK LOGIC)'
            },
            {
              id: 'luca',
              btnLabel: 'Luca _ Shared Car',
              src: 'assets/mia/journey-luca.png',
              tag: 'USER JOURNEY MAP _ LUCA (STRATEGIC CAR OWNER MAAS EXPERIENCE)'
            }
          ]
        },
        {
          type: 'card-and-wide-visual',
          card: {
            num: '06',
            title: 'DESIGN THE EXPERIENCE',
            white: true,
            tools: [
              'Information Architecture',
              'User Flows',
              'Wireframing',
              'UX/UI Design',
              'Interactive Prototyping'
            ]
          },
          visual: {
            src: 'assets/mia/wireframes-flow.png',
            tag: 'WIREFRAMES FLOW',
            darkInLightbox: true
          }
        },
        {
          type: 'card-and-personas',
          switcherTitle: 'TESTING, VALIDATION & ROADMAP',
          switcherHint: 'Select a validation output or click to enlarge',
          card: {
            num: '07',
            title: 'TEST AND ITERATE',
            white: true,
            tools: [
              'Field-Based Simulation',
              'Metro Piola Live Testing',
              'Flow Optimization',
              'UI Interaction Refinements',
              '4-Phase Rollout Roadmap',
              'Business Model Canvas'
            ]
          },
          personas: [
            {
              btnLabel: 'Field Simulation _ Piola Station',
              src: 'assets/mia/user-test.png',
              tag: 'FIELD-BASED USER TEST _ METRO PIOLA REAL-STREET USABILITY OBSERVATION'
            },
            {
              btnLabel: 'Roadmap _ 4 Rollout Phases',
              src: 'assets/mia/roadmap.png',
              tag: 'IMPLEMENTATION ROADMAP _ FROM INSTITUTIONAL ALIGNMENT TO ECOSYSTEM EXPANSION'
            },
            {
              btnLabel: 'Business Model Canvas',
              src: 'assets/mia/business-model-canvas.png',
              tag: 'BUSINESS MODEL CANVAS _ PUBLIC-PRIVATE MOBILITY ECOSYSTEM'
            }
          ]
        }
      ]
    },

    curi: {
      index: '01_04',
      title: 'CURÌ',
      category: '01_ SERVICE DESIGN · UX/UI FOCUS',
      context: 'Final Synthesis Studio _ 2025 _ Group Project',
      staggerHero: ['CURÌ _ WOMEN', 'IN STEM', 'CAREER', 'SERVICE.'],
      keywords: ['Service Design', 'UX/UI Systems', 'Digital Platform', 'AI Matching'],
      logo: 'assets/logos/curi-logo.png',
      heroVisual: {
        src: 'assets/logos/curi-logo.png',
        tag: 'CURÌ BRAND IDENTITY',
        isLogo: true
      },
      stats: [
        { num: '2025', label: 'reference year' }
      ],
      externalLink: {
        url: 'https://www.figma.com/proto/af6rUdkJgelslYveHODiqm/Final-Files?page-id=869%3A1630&node-id=1740-3117&p=f&viewport=-2306%2C-3188%2C0.16&t=efCvgMdvKMywhmQS-1&scaling=min-zoom&content-scaling=fixed&starting-point-node-id=1740%3A3117',
        label: 'Explore Figma Prototype',
        shortLabel: 'Live prototype'
      },
      overview:
        'Curì is a dual-sided digital service connecting post-graduate women in STEM with companies committed to inclusive workplaces, developed in partnership with Valore D.',
      challenge:
        'In Italy, only 18.2% of women students choose technical studies and 8.8% graduate in STEM, earning 27.8% less than men. Field research shows 60% feel less confident than male peers and 30% face impostor syndrome, while 70% of companies lack mentorship and bias-free hiring.',
      value:
        'Create a trusted bridge between women in STEM and inclusive employers, providing women with better access, preparation and transparency while encouraging companies to strengthen their DE&I practices. Partnering with Valore D, Curì unites photo-free AI matching, career coaching, and audited DE&I rankings.',
      offerings: {
        primary: {
          title: 'DE&I-Weighted Matching Platform',
          desc: 'A dual-sided digital service connecting women STEM graduates with certified inclusive employers through objective, bias-free competency matching.',
          points: [
            {
              type: 'does',
              label: 'Weighted Matching Engine',
              text: 'Ranks candidates and corporate opportunities by weighting technical skills, workplace culture criteria, and growth aspirations.'
            },
            {
              type: 'does',
              label: 'Objective Competency Profiles',
              text: 'Standardized blind application profiles stripping unconscious recruitment biases (age, personal background, photo).'
            },
            {
              type: 'does',
              label: 'Corporate DE&I Certification Audit',
              text: 'Transparent employer evaluation based on certified benchmarks (Valore D assessment, pay equity, parental leave, career advancement).'
            },
            {
              type: 'doesnt',
              label: 'What it replaces',
              text: 'Replaces superficial diversity marketing and opaque recruitment funnels with verified corporate equality benchmarks.'
            }
          ]
        },
        secondary: {
          items: [
            {
              title: 'Career Preparation & Empowerment (For Women)',
              tagline: 'Readiness, confidence & mentorship',
              points: [
                'Personalized skill improvement pathways and tailored mock interview simulations.',
                'Podcast "Scelte": inspirational stories and practical career strategies from senior women leaders in STEM.',
                'Ambassador Network: direct peer mentorship from experienced women in partner companies.'
              ]
            },
            {
              title: 'Corporate Enablement & Follow-Up (For Companies)',
              tagline: 'Workplace culture transformation & retention',
              points: [
                'Valore D Assessment report and tailored DE&I training programs for HR teams.',
                'Continuous post-hire feedback loops and candidate sentiment ratings to guide organizational retention.'
              ]
            }
          ]
        },
        touchpoint: {
          title: 'Curì Web Platform · Candidate & Employer Portals',
          subtitle: 'Interactive interfaces for DE&I matching, skills profile, and candidate-recruiter dashboard.',
          hint: 'Drag horizontally or use arrows to explore platform views →',
          src: 'assets/curi/website-screens.png',
          aspect: 'is-web'
        }
      },
      processTimeline: {
        accentColor: '#ff70a6',
        timeline: {
          duration: '5 Months',
          iterations: '3 Iterations',
          screens: '18+ Platform Screens'
        },
        role: ['Strategic Service Designer', 'Business & Product Designer'],
        phases: [
          {
            num: '01',
            title: 'ECOSYSTEM RESEARCH & BENCHMARKING',
            offset: '0%',
            width: '36%',
            tags: ['Gender Gap Analysis', 'STEM Student Interviews (35)', 'Corporate HR Audit', 'Valore D Criteria']
          },
          {
            num: '02',
            title: 'MATCHING LOGIC & BUSINESS MODEL',
            offset: '22%',
            width: '42%',
            tags: ['Weighted Matching Engine', 'Blind Profiling Logic', 'Revenue Architecture', 'Certification Standards']
          },
          {
            num: '03',
            title: 'DIGITAL PORTAL & DESIGN SYSTEM',
            offset: '46%',
            width: '38%',
            tags: ['Candidate Portal UI', 'Employer Audit Dashboard', 'Podcast Hub ("Scelte")', 'Component Library'],
            cursor: 'Silvia'
          },
          {
            num: '04',
            title: 'COMMUNITY PILOT & EVALUATION',
            offset: '70%',
            width: '30%',
            tags: ['Candidate User Testing', 'HR Partner Pilot', 'Impact Metrics', 'Final Platform Release']
          }
        ]
      },
      touchpointScreens: [
        {
          chapter: '( a ) Blind Candidate Profiling',
          title: 'Objective Competency Setup',
          desc: 'Standardized profile setup stripping unconscious gender and demographic biases to spotlight technical capabilities and growth aspirations.',
          icon: '🎓',
          badge: 'PORTAL 01',
          action: 'Build Blind Profile',
          image: 'assets/curi/website-macbook.png'
        },
        {
          chapter: '( b ) Weighted Matching Engine',
          title: 'Verified Opportunity Scoring',
          desc: 'Dynamic algorithm calculating affinity percentage between candidate skills and certified inclusive employer work environments.',
          icon: '✨',
          badge: 'PORTAL 02',
          action: 'Match Opportunities',
          image: null
        },
        {
          chapter: '( c ) Empowerment & Mentorship',
          title: '"Scelte" Hub & Ambassador Network',
          desc: 'Direct peer connection with senior women in STEM, tailored interview simulation, and podcast episodes.',
          icon: '🎙️',
          badge: 'PORTAL 03',
          action: 'Connect with Mentor',
          image: null
        },
        {
          chapter: '( d ) Corporate DE&I Audit',
          title: 'Certified Employer Dashboard',
          desc: 'Objective certification scoring workplace equality benchmarks: pay equity, maternity support, and women leadership representation.',
          icon: '📊',
          badge: 'PORTAL 04',
          action: 'View Company Audit',
          image: null
        }
      ],
      narrative: {
        title: 'HOW CURÌ WORKS _ SERVICE SYSTEM & LOGIC',
        text: 'An in-depth breakdown of Curì\'s operational ecosystem, dual candidate and employer flows, weighted matching algorithm, service blueprint, and sustainable business model.'
      },
      hoverVisual: {
        side: 'left',
        src: 'assets/curi/website-macbook.png',
        w: 330,
        h: 192,
        offset: { x: -28, y: -45 }
      },
      hoverPhotos: {
        left: { src: 'assets/logos/curi-logo.png', w: 225, h: 175 },
        right: { src: 'assets/curi/website-macbook.png', w: 295, h: 195 }
      },
      bentoStages: [
        {
          type: 'card-and-visual',
          reverse: false,
          card: {
            num: '01',
            title: 'THE INCLUSIVE ECOSYSTEM',
            white: true,
            tools: [
              'Candidate & Employer Articulation',
              'Valore D DE&I Certification Partnership',
              'Corporate Accountability Benchmark',
              'Peer-to-Peer Ambassador Network'
            ]
          },
          visual: {
            src: 'assets/curi/ecosystem-map.png',
            tag: 'CURÌ DUAL-STAKEHOLDER ECOSYSTEM MAP',
            darkInLightbox: true
          }
        },
        {
          type: 'card-and-personas',
          switcherTitle: 'USER FLOWS & PROFILE ARCHITECTURE',
          switcherHint: 'Select an interaction flow or profile structure to inspect',
          card: {
            num: '02',
            title: 'OPERATIONAL FLOWS & BIAS-FREE PROFILES',
            white: true,
            tools: [
              'Candidate Journey _ 6-Step Flow',
              'Company Flow _ Sourcing to Interview',
              'Objective Competency Profiles',
              'HR Co-Design Sorting Parameters'
            ]
          },
          personas: [
            {
              btnLabel: 'Candidate Application Flow',
              src: 'assets/curi/flow-applicants.png',
              tag: 'CANDIDATE INTERACTION FLOW _ FROM SIGN UP TO CONTINUOUS FEEDBACK'
            },
            {
              btnLabel: 'Employer Recruitment Flow',
              src: 'assets/curi/flow-companies.png',
              tag: 'COMPANY RECRUITMENT FLOW _ TALENT SOURCING TO INTERVIEW PLANNING'
            }
          ]
        },
        {
          type: 'card-and-visual',
          reverse: true,
          card: {
            num: '03',
            title: 'WEIGHTED MATCHING ALGORITHM',
            white: true,
            tools: [
              'Objective Competency Scoring',
              'DE&I Parameter Weighting',
              'Work-Life Balance Indices',
              'Bias-Free Fit Recommendations'
            ]
          },
          visual: {
            src: 'assets/curi/matching-algorithm.png',
            tag: 'HOW CURÌ WORKS _ WEIGHTED MATCHING ALGORITHM'
          }
        },
        {
          type: 'card-and-personas',
          switcherTitle: 'SERVICE BLUEPRINT & BUSINESS MODEL',
          switcherHint: 'Select a system blueprint or business model to inspect',
          card: {
            num: '04',
            title: 'BLUEPRINT & SUSTAINABILITY',
            white: true,
            tools: [
              'End-to-End Service Blueprint',
              'Frontstage & Backstage Orchestration',
              'Hybrid Organization Business Model (HOBMC)',
              'Candidate & Recruiter Journeys'
            ]
          },
          personas: [
            {
              btnLabel: 'End-to-End Service Blueprint',
              src: 'assets/curi/service-blueprint.png',
              tag: 'CURÌ SERVICE BLUEPRINT _ BEFORE, DURING & AFTER MATCHING'
            },
            {
              btnLabel: 'Hybrid Business Model (HOBMC)',
              src: 'assets/curi/business-model.png',
              tag: 'HYBRID ORGANIZATION BUSINESS MODEL CANVAS (HOBMC)'
            },
            {
              btnLabel: 'Candidate & Recruiter Journeys',
              src: 'assets/curi/user-journeys.png',
              tag: 'USER JOURNEYS STORYBOARD _ GIULIA & SARA'
            }
          ]
        }
      ]
    },

    navigatefm: {
      index: '03_06',
      title: 'NAVIGATEFM',
      category: '01_ SERVICE & DIGITAL PRODUCT DESIGN',
      context: 'Product Service System Design Studio 2 _ 2024 _ Group Project',
      staggerHero: ['<strong>NAVIGATE</strong>FM', 'HYBRID', 'EMPLOYEE', 'EXPERIENCE'],
      keywords: ['human resources (HR)', 'ux/ui', 'digital product', 'service design'],
      logo: 'assets/logos/navigatefm-logo.png',
      heroVisual: {
        src: 'assets/previews/navigatefm-desktop.jpg',
        tag: 'MYSPOT DESKTOP PLATFORM'
      },
      stats: [
        { num: '2024', label: 'reference year' }
      ],
      overview:
        'NavigateFM is an employee experience service designed for eFM to support newcomers from onboarding to everyday work. Integrated into the existing MySpot platform, it combines guided onboarding, peer support, networking and project management tools to strengthen connection, alignment and engagement.',
      challenge:
        'Hybrid work created gaps in connection and alignment between on-site and remote employees, while an inconsistent onboarding experience made it harder for newcomers to integrate.',
      value:
        'Create a continuous employee journey that helps newcomers feel supported from day one, build stronger connections and transition more easily into their everyday work.',
      offerings: {
        primary: {
          title: 'Hybrid Employee Experience & Guided Onboarding System',
          desc: 'An integrated multi-interface service for eFM’s MySpot platform guiding newcomers from day one to everyday hybrid collaboration.',
          points: [
            {
              type: 'does',
              label: 'Personalized Onboarding Path',
              text: 'Interactive step-by-step mobile roadmap covering company culture, space familiarization, and team introductions.'
            },
            {
              type: 'does',
              label: 'Cross-Device Alignment',
              text: 'Mobile companion for daily guidance coupled with desktop dashboard for project workflows and deliverables.'
            },
            {
              type: 'does',
              label: 'Milestone Feedback Checkpoints',
              text: 'Continuous structured check-ins at key integration phases to evaluate newcomer sentiment and progression.'
            },
            {
              type: 'doesnt',
              label: 'What it replaces',
              text: 'Eliminates passive PDF handbooks and overcomes isolation between remote and on-site hybrid team members.'
            }
          ]
        },
        secondary: {
          items: [
            {
              title: 'Dual Mentorship Support ("Get Supported")',
              tagline: 'Professional coaching & social onboarding',
              points: [
                'Mentor Guide: designated senior colleague for role clarification, skills development, and project review.',
                'Mate Guide: informal peer for office culture, company rituals, and everyday informal questions.'
              ]
            },
            {
              title: 'Network & Project Tracker ("Get Connected & Get Aligned")',
              tagline: 'Relational capital & team delivery',
              points: [
                'Colleagues Network: dynamic interactive directory discovering colleagues and teams across company silos.',
                'Desktop Project Tracker: milestone tracker keeping newcomers and managers aligned on tasks and expectations.'
              ]
            }
          ]
        },
        touchpoint: {
          title: 'NavigateFM Mobile Onboarding & MySpot Desktop',
          subtitle: 'Mobile onboarding flow (10 stages) & MySpot desktop project alignment dashboard.',
          hint: 'Drag horizontally or use arrows to explore mobile and desktop interfaces →',
          src: 'assets/navigatefm/mobile-frames.png',
          aspect: 'is-mobile',
          switcher: true,
          views: [
            {
              label: 'Mobile Onboarding (10 Screens)',
              src: 'assets/navigatefm/mobile-frames.png',
              tag: 'NAVIGATEFM _ MOBILE ONBOARDING FLOW',
              aspect: 'is-mobile'
            },
            {
              label: 'Desktop Dashboard (3 Views)',
              src: 'assets/navigatefm/desktop-screens.png',
              tag: 'NAVIGATEFM _ MYSPOT DESKTOP DASHBOARD',
              aspect: 'is-web'
            }
          ]
        }
      },
      processTimeline: {
        accentColor: '#38bdf8',
        timeline: {
          duration: '4 Months',
          iterations: '3 Iterations',
          screens: '22+ Hybrid Touchpoints'
        },
        role: ['Service & UX Designer', 'Design Researcher (eFM)'],
        phases: [
          {
            num: '01',
            title: 'DISCOVERY & WORKPLACE AUDIT',
            offset: '0%',
            width: '36%',
            tags: ['Newcomer Interviews (16)', 'Diary Studies', 'MySpot Platform Audit', 'Hybrid Friction Mapping']
          },
          {
            num: '02',
            title: 'SERVICE LOGIC & MENTORSHIP JOURNEY',
            offset: '22%',
            width: '42%',
            tags: ['Dual Mentorship Blueprint', 'Check-In Milestone Cadence', 'Cross-Device Information Architecture']
          },
          {
            num: '03',
            title: 'CROSS-DEVICE UI & DESIGN SYSTEM',
            offset: '46%',
            width: '38%',
            tags: ['Mobile Companion App', 'Desktop MySpot Module', 'Interactive Prototypes', 'UI Components'],
            cursor: 'Silvia'
          },
          {
            num: '04',
            title: 'EMPLOYEE PILOT & HANDOVER',
            offset: '70%',
            width: '30%',
            tags: ['Newcomer Trial Runs', 'Feedback Loops', 'Design Handoff to Dev Team']
          }
        ]
      },
      touchpointScreens: [
        {
          chapter: '( a ) Guided Mobile Onboarding',
          title: 'Day-One Roadmap & Spaces',
          desc: 'Interactive step-by-step mobile roadmap introducing company culture, office spatial navigation, and team rituals.',
          icon: '🚀',
          badge: 'APP 01',
          action: 'Start Onboarding Day 1',
          image: 'assets/navigatefm/desktop-screens.png'
        },
        {
          chapter: '( b ) Hybrid Collaboration Hub',
          title: 'Desk & Presence Alignment',
          desc: 'Smart desk reservation and team visibility synchronizing in-person office days with remote project workflows.',
          icon: '🏢',
          badge: 'APP 02',
          action: 'Book Hybrid Space',
          image: null
        },
        {
          chapter: '( c ) Dual Mentorship ("Get Supported")',
          title: 'Mentor & Mate Connection',
          desc: 'Designated Mentor Guide for professional mastery + informal Mate Guide for everyday social integration.',
          icon: '🤝',
          badge: 'APP 03',
          action: 'Chat with Guides',
          image: null
        },
        {
          chapter: '( d ) Milestone Progression Checkpoints',
          title: 'Integration Sentiment Tracker',
          desc: 'Continuous check-ins at key integration phases measuring confidence, belonging, and project autonomy.',
          icon: '📈',
          badge: 'APP 04',
          action: 'Log Milestone Feedback',
          image: null
        }
      ],
      narrative: {
        title: 'HOW NAVIGATEFM WORKS _ HYBRID EMPLOYEE EXPERIENCE',
        text: 'Integrated directly into eFM’s MySpot platform to guide newcomers from their first day into everyday cross-team collaboration.'
      },
      hoverPhotos: {
        left: { src: 'assets/logos/navigatefm-logo.png', w: 215, h: 190 },
        right: { src: 'assets/navigatefm/desktop-screens.png', w: 290, h: 180 }
      },
      bentoStages: [
        {
          type: 'card-and-visual',
          reverse: false,
          card: {
            num: '01',
            title: 'THE 4-PILLAR JOURNEY',
            white: true,
            tools: [
              'Get Onboard _ Personalized mobile roadmap',
              'Get Supported _ Work Mentor & Social Mate guidance',
              'Get Connected _ Company network across silos',
              'Get Aligned _ Shared project dashboard'
            ]
          },
          visual: {
            src: 'assets/navigatefm/service-journey.png',
            tag: 'NAVIGATEFM _ 5-STAGE ONBOARDING & SERVICE JOURNEY',
            darkInLightbox: false
          }
        },
        {
          type: 'card-and-visual',
          reverse: true,
          card: {
            num: '02',
            title: 'DESKTOP WORKSPACE & CHECKPOINTS',
            white: true,
            tools: [
              'Project Milestones & Task Deliverables',
              'Checkpoint Feedback Loops (1 to 5 ratings)',
              'Time Management & Priority Sync',
              'Hybrid Workplace Coordination'
            ]
          },
          visual: {
            src: 'assets/navigatefm/desktop-screens.png',
            tag: 'MYSPOT DESKTOP DASHBOARD _ PROJECT CHECKPOINTS & TASK TRACKER',
            darkInLightbox: false
          }
        }
      ]
    },

    biboo: {
      index: '02_04',
      title: 'BIBOO',
      category: '01_ SERVICE DESIGN · STARTUP & PRODUCT',
      context: 'Startup Course _ 2023 _ Group Project',
      staggerHero: ['BIBOO _ URBAN', 'BICYCLE', 'PARKING', 'STARTUP.'],
      keywords: ['Service Design', 'Startup Venture', 'Product Design', 'Business Strategy'],
      logo: 'assets/logos/biboo-logo-light.png',
      heroVisual: {
        src: 'assets/logos/biboo-logo-light.png',
        tag: 'BIBOO BRAND IDENTITY',
        isLogo: true
      },
      stats: [
        { num: '2023', label: 'reference year' }
      ],
      overview:
        'Biboo is a startup concept for a network of secure and bookable bicycle parking stations. The project combines physical urban infrastructure with a digital service, allowing cyclists to find, reserve and access protected parking spots across the city.',
      challenge:
        'Make everyday cycling more convenient by addressing bicycle theft and the lack of secure, accessible parking infrastructure in urban areas.',
      value:
        'An integrated physical and digital service that combines secure parking, advance booking and additional services such as e-bike charging within a scalable urban network.',
      offerings: {
        primary: {
          title: 'Smart Urban Bike Parking Network & In-App Reservation',
          desc: 'An integrated physical-digital system allowing cyclists to locate, pre-book, and safely lock their bicycles in modular city hubs.',
          points: [
            {
              type: 'does',
              label: 'Real-Time Station Booking',
              text: 'Find available bays along the commute and reserve guaranteed protected parking spots in advance.'
            },
            {
              type: 'does',
              label: 'Smart QR Access & Locking',
              text: 'Contactless smartphone unlock with integrated anti-theft sensors and automatic session billing.'
            },
            {
              type: 'doesnt',
              label: 'What it replaces',
              text: 'Eliminates street-side bicycle theft risks and the daily uncertainty of finding safe city center parking.'
            }
          ]
        },
        secondary: {
          items: [
            {
              title: 'Integrated Micro-Mobility Services',
              tagline: 'Charging & maintenance amenities',
              points: [
                'E-Bike Charging Points: dedicated power integration during parking sessions.',
                'Maintenance Tools & Air Pump: basic quick-fix self-service amenities at station hubs.'
              ]
            }
          ]
        },
        touchpoint: {
          title: 'Biboo Mobile Application · Find, Reserve & Unlock',
          subtitle: 'Map discovery, slot reservation, and QR-based automated station entry.',
          hint: 'Drag horizontally or click image to enlarge in deep-zoom viewer →',
          src: 'assets/previews/biboo-app.jpg',
          aspect: 'is-mobile'
        }
      },
      processTimeline: {
        accentColor: '#2dd4bf',
        timeline: {
          duration: '4 Months',
          iterations: '3 Iterations',
          screens: '14+ Mobile & Station Hubs'
        },
        role: ['Product Service System Designer', 'UX / UI Designer'],
        phases: [
          {
            num: '01',
            title: 'URBAN CYCLING & THEFT RESEARCH',
            offset: '0%',
            width: '36%',
            tags: ['Commuter Cyclist Surveys', 'Station Site Mapping', 'Theft Vulnerability Analysis']
          },
          {
            num: '02',
            title: 'MODULAR STATION & LOCKING LOGIC',
            offset: '22%',
            width: '42%',
            tags: ['Hardware-Software Architecture', 'QR Unlock Flow', 'Reservation Rules', 'Slot Management']
          },
          {
            num: '03',
            title: 'MOBILE APP & ACCESS UI',
            offset: '46%',
            width: '38%',
            tags: ['Station Finder Map', 'Quick Booking UI', 'Session Tracker', 'Design System'],
            cursor: 'Silvia'
          },
          {
            num: '04',
            title: 'PHYSICAL TESTING & VALIDATION',
            offset: '70%',
            width: '30%',
            tags: ['Physical Prototype Testing', 'QR Scan Reliability Trials', 'Final Handover']
          }
        ]
      },
      touchpointScreens: [
        {
          chapter: '( a ) Station Map & Real-Time Availability',
          title: 'Nearby Bay Discovery',
          desc: 'Instant GPS locator showing available bays, bike amenities, and live walking/cycling routes.',
          icon: '🚲',
          badge: 'APP 01',
          action: 'Find Nearest Hub',
          image: 'assets/previews/biboo-app.jpg'
        },
        {
          chapter: '( b ) In-App Slot Reservation',
          title: 'Guaranteed Safe Spot',
          desc: '15-minute hold reservation guaranteeing an accessible covered spot upon arrival.',
          icon: '⏱️',
          badge: 'APP 02',
          action: 'Reserve Bike Bay',
          image: null
        },
        {
          chapter: '( c ) Smart QR Unlock & Access',
          title: 'Contactless Station Entry',
          desc: 'Single-tap QR scanning unlocking the bay barrier with integrated theft alarm sensors.',
          icon: '📲',
          badge: 'APP 03',
          action: 'Scan & Unlock Bay',
          image: null
        },
        {
          chapter: '( d ) Parking Session & E-Amenities',
          title: 'Live Security Monitor',
          desc: 'Real-time session tracker, remote lock verification, e-bike battery charge status, and automated exit.',
          icon: '⚡',
          badge: 'APP 04',
          action: 'Monitor Parking Bay',
          image: null
        }
      ],
      narrative: {
        title: 'FROM PRODUCT TO SERVICE',
        text: 'Connecting modular physical parking stations with a seamless mobile booking and QR access experience.'
      },
      hoverVisual: {
        side: 'right',
        src: 'assets/biboo/station-phone-cutout.png',
        w: 340,
        h: 232,
        offset: { x: 40, y: -40 }
      },
      hoverPhotos: {
        left: { src: 'assets/logos/biboo-logo-light.png', w: 215, h: 190 },
        right: { src: 'assets/biboo/station-phone-cutout.png', w: 330, h: 225 }
      },
      bentoStages: [
        {
          type: 'card-and-visual',
          reverse: false,
          card: {
            num: '01',
            title: 'FIND, BOOK & PARK',
            white: true,
            tools: [
              'Find _ Locate nearest Biboo station',
              'Book _ Reserve spot & parking duration',
              'Ride _ Reach selected station',
              'Access _ Unlock spot via QR code',
              'Park _ Secure bicycle & e-bike charging'
            ]
          },
          visual: {
            src: 'assets/previews/biboo-app.jpg',
            tag: 'MOBILE APP & QR ACCESS'
          }
        }
      ]
    },

    sapizzedda: {
      offerings: {
        primary: {
          title: 'Sardinian Heritage & Urban Rebranding System',
          desc: 'A scalable brand ecosystem balancing authentic Sardinian tradition with a contemporary street-food attitude.',
          points: [
            {
              type: 'does',
              label: '"Piega. Prendi. Vai." Platform',
              text: 'Modular identity system translating takeaway gesture into iconic packaging and brand messaging.'
            },
            {
              type: 'does',
              label: 'Mannu Character Mascot',
              text: 'Illustrated brand mascot designed for playful, memorable engagement across retail and digital collateral.'
            },
            {
              type: 'doesnt',
              label: 'What it replaces',
              text: 'Replaces generic rustic pizzeria cliches with a vibrant, youthful urban brand identity.'
            }
          ]
        },
        secondary: {
          items: [
            {
              title: 'Urban Merchandising & Collaborations',
              tagline: 'Capsule streetwear & event assets',
              points: [
                'Limited edition tote bags, caps, and apparel.',
                'Popup food truck livery and event signage.'
              ]
            },
            {
              title: 'Narrative Digital Landing Page',
              tagline: 'Interactive web menu & brand storytelling',
              points: [
                'Responsive digital menu with online order links.',
                'Brand folklore archive detailing Sardinian dough traditions.'
              ]
            }
          ]
        },
        touchpoint: {
          title: 'Sa Pizzedda Digital Storyfront & Menu',
          subtitle: 'Responsive brand storytelling, pizza customization, and retail store finder.',
          src: 'assets/previews/sapizzedda-web.jpg'
        }
      },

      index: '04_04',
      title: 'SA PIZZEDDA',
      category: '02_ BRAND IDENTITY & ART DIRECTION',
      context: 'TerraViva Competitions _ 2026 _ Group Project',
      staggerHero: ['SA PIZZEDDA _', 'NEW BRAND', 'IDENTITY.'],
      keywords: ['Brand Identity', 'Art Direction', 'Visual Strategy', 'Packaging & Space'],
      logo: 'assets/logos/sapizzedda-pocket-logo.png',
      heroVisual: {
        src: 'assets/logos/sapizzedda-pocket-logo.png',
        tag: 'SA PIZZEDDA BRAND MARK',
        isLogo: true
      },
      externalLink: {
        url: 'https://sa-pizzedda.vercel.app/',
        label: 'Explore Prototype',
        shortLabel: 'Live prototype'
      },
      stats: [
        { num: '2026', label: 'project year' },
        { num: '5', label: 'touchpoints' },
        { num: 'Milan', label: 'urban context' }
      ],
      overview:
        'Developed for the TerraViva Brand Identity Competition, this project reimagines Sa Pizzedda’s visual identity, translating the brand’s Sardinian roots and distinctive personality into a bold, contemporary and scalable visual system.',
      challenge:
        'Redefine Sa Pizzedda’s identity by balancing its Sardinian heritage with its young, playful and urban character, creating a distinctive system able to support the brand’s future growth.',
      value:
        'A cohesive brand ecosystem designed to remain recognizable across different touchpoints, from packaging and physical spaces to digital communication, events and merchandise.',
      narrative: {
        title: 'CONCEPT & BRAND SYSTEM',
        text: 'Piega. Prendi. Vai. Translating Sardinian tradition into a bold, contemporary visual identity.'
      },
      hoverVisual: {
        side: 'right',
        src: 'assets/previews/sapizzedda-mascot-mockup.png',
        w: 310,
        h: 216,
        offset: { x: 50, y: -22 }
      },
      hoverPhotos: {
        left: { src: 'assets/logos/sapizzedda-logo.png', w: 225, h: 185 },
        right: { src: 'assets/previews/sapizzedda-merch.jpg', w: 280, h: 195 }
      },
      bentoStages: [
        {
          type: 'card-and-visual',
          reverse: false,
          card: {
            num: '01',
            title: 'BRAND IDENTITY & TOUCHPOINTS',
            white: true,
            tools: [
              'Piega. + Prendi. + Vai.',
              'Logo System & Mannu Character',
              'Merchandise & Collaborations',
              'Digital Narrative Landing Page'
            ]
          },
          visual: {
            src: 'assets/previews/sapizzedda-web.jpg',
            tag: 'WEBSITE LANDING PAGE'
          }
        }
      ]
    },

    mare: {
      offerings: {
        primary: {
          title: 'Artist Identity System & Release Art Direction',
          desc: 'A multidisciplinary visual direction translating acoustic vulnerability and electronic edge into a unified world.',
          points: [
            {
              type: 'does',
              label: 'Symbolic Star & Wordmark System',
              text: 'Fluid organic logo and star icon symbolizing artistic guidance and emotional resonance.'
            },
            {
              type: 'does',
              label: 'Limited Physical Vinyl Edition',
              text: 'Bespoke gatefold vinyl packaging featuring holographic foil detailing and textured lyric sleeve.'
            },
            {
              type: 'doesnt',
              label: 'What it replaces',
              text: 'Replaces conventional commercial music packaging with an intimate, bespoke collectible experience.'
            }
          ]
        },
        secondary: {
          items: [
            {
              title: 'Live Performance Stage Visuals',
              tagline: 'Immersive projection & motion assets',
              points: [
                'Generative motion typography synchronized to live setlist tracks.',
                'Abstract ocean-depth lighting palettes and atmosphere.'
              ]
            },
            {
              title: 'Digital Ecosystem & Spotify Canvases',
              tagline: 'Motion loops & artist social kit',
              points: [
                'Seamless looping vertical videos for track streaming.',
                'Single release press kit and social announcement templates.'
              ]
            }
          ]
        },
        touchpoint: {
          title: 'MARE Vinyl & Merch Universe',
          subtitle: 'Limited collectible releases, stage projection loops, and intimate fan touchpoints.',
          src: 'assets/previews/mare-merch.jpg'
        }
      },

      index: '06_06',
      title: 'MARE',
      category: '02_ ART DIRECTION & VISUAL DESIGN',
      context: 'Artist Identity _ 2026 _ Individual Project',
      staggerHero: ['<strong>MARE</strong> _ ARTIST', 'VISUAL', 'IDENTITY &amp;', 'DIRECTION'],
      keywords: ['Brand Identity', 'Visual Design', 'Music', 'Art Direction'],
      logo: 'assets/logos/mare-logo.png',
      heroVisual: {
        src: 'assets/previews/mare-merch.jpg',
        tag: 'MARE ARTIST IDENTITY'
      },
      stats: [
        { num: '2026', label: 'reference year' }
      ],
      overview:
        'MARE is an emerging Italian artist whose identity moves between intimacy and experimentation. The project develops a visual direction able to translate her musical personality across digital communication, live performances and physical touchpoints.',
      challenge:
        'Build a recognizable identity around the artist without relying on conventional music imagery, creating a visual language flexible enough to evolve with her music.',
      value:
        'A coherent visual world connecting MARE’s music, personality and presence across online and offline touchpoints.',
      narrative: {
        title: 'VISUAL WORLD & TOUCHPOINTS',
        text: 'Connecting MARE’s music and artistic persona across digital platforms, live visuals and physical releases.'
      },
      hoverPhotos: {
        left: { src: 'assets/logos/mare-logo.png', w: 215, h: 195 },
        right: { src: 'assets/previews/mare-merch.jpg', w: 290, h: 195 }
      },
      bentoStages: [
        {
          type: 'card-and-visual',
          reverse: false,
          card: {
            num: '01',
            title: 'IDENTITY SYSTEM & RELEASES',
            white: true,
            tools: [
              'Logo System _ Wordmark & Symbolic Star',
              'Typography _ Rouge Noir & Neue Montreal',
              'Digital Communication _ Web & Social',
              'Physical Merchandise _ Vinyl, CDs & Apparel'
            ]
          },
          visual: {
            src: 'assets/previews/mare-digital.jpg',
            tag: 'DIGITAL COMMUNICATION'
          }
        }
      ]
    }
  };

  // =========================================================================
  // 1.5. INTRO HORIZONTAL TICKER BANNER & GLITCH RE-ABSORPTION SEQUENCER
  // =========================================================================
  const introOverlay = document.getElementById('intro-ticker-overlay');
  const introStrip = document.getElementById('intro-ticker-strip');
  const totemListEl = document.getElementById('totem-list');
  const brandHeroNameEl = document.querySelector('.brand-hero-name');
  let isIntroActive = !!introOverlay;

  function finishIntro() {
    if (!isIntroActive) return;

    // Calculate absorption vector from strip center to Silvia Emuli_Portfolio text
    if (introStrip && brandHeroNameEl) {
      const stripRect = introStrip.getBoundingClientRect();
      const targetRect = brandHeroNameEl.getBoundingClientRect();

      const stripMidX = stripRect.left + stripRect.width / 2;
      const stripMidY = stripRect.top + stripRect.height / 2;

      const targetMidX = targetRect.left + targetRect.width / 2;
      const targetMidY = targetRect.top + targetRect.height / 2;

      const deltaX = Math.round(targetMidX - stripMidX);
      const deltaY = Math.round(targetMidY - stripMidY);

      introStrip.style.setProperty('--absorb-x', `${deltaX}px`);
      introStrip.style.setProperty('--absorb-y', `${deltaY}px`);
      introStrip.classList.add('is-absorbing');
    }

    // After collapse transition (~420ms), trigger impact pulse on logo & unlock totems
    setTimeout(() => {
      if (brandHeroNameEl) {
        brandHeroNameEl.classList.add('is-glitch-received');
        setTimeout(() => {
          brandHeroNameEl.classList.remove('is-glitch-received');
        }, 400);
      }

      if (introOverlay) {
        introOverlay.style.display = 'none';
      }

      if (totemListEl) {
        totemListEl.classList.remove('is-locked');
        totemListEl.classList.add('is-unlocked');
      }

      document.body.classList.remove('is-intro-playing');
      isIntroActive = false;
    }, 420);
  }

  if (introOverlay && introStrip) {
    // 1. Marquee scrolls right-to-left, glitch begins at 1200ms
    const glitchTimer = setTimeout(() => {
      introStrip.classList.add('is-glitching');
    }, 1200);

    // 2. Glitch collapses and re-absorbs into top logo at exactly 1.5 seconds (1500ms) as requested
    const absorbTimer = setTimeout(() => {
      finishIntro();
    }, 1500);

    // 3. User can click anywhere during the intro to skip immediately
    const dismissIntro = (e) => {
      if (e) {
        e.stopPropagation();
        e.preventDefault();
      }
      clearTimeout(glitchTimer);
      clearTimeout(absorbTimer);
      finishIntro();
    };
    introOverlay.addEventListener('click', dismissIntro);
    introStrip.addEventListener('click', dismissIntro);
  } else {
    document.body.classList.remove('is-intro-playing');
    isIntroActive = false;
    if (totemListEl) {
      totemListEl.classList.remove('is-locked');
      totemListEl.classList.add('is-unlocked');
    }
  }

  // =========================================================================
  // 2. COLLISION-FREE DISALIGNED / RANDOMIZED HOVER PHOTO POSITIONS ON HERO
  // =========================================================================
  const totemRows = document.querySelectorAll('.totem-row');
  const photoBoxLeft = document.getElementById('photo-box-left');
  const photoBoxRight = document.getElementById('photo-box-right');
  const photoImgLeft = document.getElementById('photo-img-left');
  const photoImgRight = document.getElementById('photo-img-right');

  let flipPattern = false;

  function chooseSafeTop(minY, maxY, forbiddenTop, forbiddenBottom, photoH, preferUpper) {
    const upperMax = forbiddenTop - photoH;
    const canFitAbove = upperMax >= minY;

    const lowerMin = forbiddenBottom;
    const lowerMax = maxY - photoH;
    const canFitBelow = lowerMax >= lowerMin;

    if (preferUpper && canFitAbove) {
      const span = Math.max(0, upperMax - minY);
      return Math.round(minY + span * (0.25 + Math.random() * 0.65));
    }
    if (!preferUpper && canFitBelow) {
      const span = Math.max(0, lowerMax - lowerMin);
      return Math.round(lowerMin + span * (0.15 + Math.random() * 0.65));
    }
    if (canFitAbove) {
      const span = Math.max(0, upperMax - minY);
      return Math.round(minY + span * (0.25 + Math.random() * 0.65));
    }
    if (canFitBelow) {
      const span = Math.max(0, lowerMax - lowerMin);
      return Math.round(lowerMin + span * (0.15 + Math.random() * 0.65));
    }
    return minY;
  }

  function showHoverPreview(rowEl) {
    const projectId = rowEl.getAttribute('data-project');
    const data = PROJECTS[projectId];
    if (!data) return;

    totemRows.forEach((r) => r.classList.remove('is-hovered'));
    rowEl.classList.add('is-hovered');
    if (totemListEl) totemListEl.classList.add('has-active-row');

    if (!photoBoxLeft || !photoBoxRight || !photoImgLeft || !photoImgRight) return;

    const vw = window.innerWidth;
    const vh = window.innerHeight;

    // Measure the text corridor for THIS specific hovered row
    // (Title and stacked discipline label on left)
    const rowTitle = rowEl.querySelector('.totem-big-title');
    const rowLabel = rowEl.querySelector('.totem-small-label');

    let rowTextLeft = vw * 0.5;
    let rowTextRight = vw * 0.5;

    if (rowTitle) {
      const tr = rowTitle.getBoundingClientRect();
      if (tr.width > 0) {
        rowTextLeft = Math.min(rowTextLeft, tr.left);
        rowTextRight = Math.max(rowTextRight, tr.right);
      }
    }
    if (rowLabel) {
      const lr = rowLabel.getBoundingClientRect();
      if (lr.width > 0 && lr.left > 0) {
        rowTextLeft = Math.min(rowTextLeft, lr.left);
      }
    }

    const TEXT_SAFETY_BUFFER = 36; // 36px clean gap from text
    const SCREEN_PADDING = 20;

    const availLeft = (rowTextLeft - TEXT_SAFETY_BUFFER) - SCREEN_PADDING;
    const availRight = (vw - SCREEN_PADDING) - (rowTextRight + TEXT_SAFETY_BUFFER);

    // Single-sided hover visual without logos (alternating per user mockup)
    const visual = data.hoverVisual;
    if (visual) {
      const isLeft = visual.side === 'left';
      const activeBox = isLeft ? photoBoxLeft : photoBoxRight;
      const inactiveBox = isLeft ? photoBoxRight : photoBoxLeft;
      const activeImg = isLeft ? photoImgLeft : photoImgRight;

      inactiveBox.classList.remove('is-visible');

      const avail = isLeft ? availLeft : availRight;
      if (avail < 80) {
        activeBox.classList.remove('is-visible');
        return;
      }

      activeImg.src = visual.src;
      activeImg.alt = `${data.title} key visual`;

      const isCutout = visual.src.toLowerCase().endsWith('.png');
      activeBox.classList.toggle('is-cutout-img', isCutout);
      activeBox.classList.toggle('is-rounded-photo', !isCutout);

      const maxW = Math.min(visual.w || 320, Math.floor(avail));
      const boxW = Math.max(160, maxW);
      const boxH = Math.round(boxW * ((visual.h || 200) / (visual.w || 320)));

      const rowRect = rowEl.getBoundingClientRect();
      const rowMidY = (rowRect.top + rowRect.bottom) / 2;
      const baseY = Math.round(rowMidY - (boxH / 2));
      const offsetX = visual.offset ? visual.offset.x : 0;
      const offsetY = visual.offset ? visual.offset.y : 0;

      let finalX = 0;
      if (isLeft) {
        const leftX = Math.round((rowTextLeft - TEXT_SAFETY_BUFFER) - boxW);
        finalX = Math.max(SCREEN_PADDING, Math.min(vw - SCREEN_PADDING - boxW, leftX + offsetX));
      } else {
        const rightX = Math.round(rowTextRight + TEXT_SAFETY_BUFFER);
        finalX = Math.max(SCREEN_PADDING, Math.min(vw - SCREEN_PADDING - boxW, rightX + offsetX));
      }
      const finalY = Math.max(25, Math.min(vh - boxH - 25, baseY + offsetY));

      activeBox.style.width = `${boxW}px`;
      activeBox.style.height = `${boxH}px`;
      activeBox.style.top = `${finalY}px`;
      activeBox.style.left = `${finalX}px`;
      activeBox.style.right = 'auto';
      activeBox.style.transform = 'none';

      activeBox.classList.add('is-visible');
      return;
    }

    // Fallback if visual not defined (legacy dual-box)
    if (availLeft < 90 || availRight < 90 || !data.hoverPhotos) {
      photoBoxLeft.classList.remove('is-visible');
      photoBoxRight.classList.remove('is-visible');
      return;
    }

    photoImgLeft.src = data.hoverPhotos.left.src;
    photoImgLeft.alt = `${data.title} logo`;
    photoImgRight.src = data.hoverPhotos.right.src;
    photoImgRight.alt = `${data.title} key visual`;

    const leftIsCutout = data.hoverPhotos.left.src.toLowerCase().endsWith('.png');
    photoBoxLeft.classList.toggle('is-cutout-img', leftIsCutout);
    photoBoxLeft.classList.toggle('is-rounded-photo', !leftIsCutout);

    const rightIsCutout = data.hoverPhotos.right.src.toLowerCase().endsWith('.png');
    photoBoxRight.classList.toggle('is-cutout-img', rightIsCutout);
    photoBoxRight.classList.toggle('is-rounded-photo', !rightIsCutout);

    const boxLeftW = Math.max(155, Math.min(305, Math.floor(availLeft * 0.85)));
    const boxLeftH = Math.round(boxLeftW * (210 / 250));
    const boxRightW = Math.max(180, Math.min(340, Math.floor(availRight)));
    const boxRightH = Math.round(boxRightW * (210 / 250));

    const leftX = Math.max(SCREEN_PADDING, Math.round((rowTextLeft - TEXT_SAFETY_BUFFER) - boxLeftW));
    const rightX = Math.min(vw - SCREEN_PADDING - boxRightW, Math.round(rowTextRight + TEXT_SAFETY_BUFFER));

    const rowRect = rowEl.getBoundingClientRect();
    const rowMidY = (rowRect.top + rowRect.bottom) / 2;
    const targetLeftY = Math.max(80, Math.min(vh - 85 - boxLeftH, Math.round(rowMidY - (boxLeftH / 2))));
    const targetRightY = Math.max(80, Math.min(vh - 85 - boxRightH, Math.round(rowMidY - (boxRightH / 2))));

    photoBoxLeft.style.width = `${boxLeftW}px`;
    photoBoxLeft.style.height = `${boxLeftH}px`;
    photoBoxLeft.style.top = `${targetLeftY}px`;
    photoBoxLeft.style.left = `${leftX}px`;
    photoBoxLeft.style.right = 'auto';
    photoBoxLeft.style.transform = 'none';

    photoBoxRight.style.width = `${boxRightW}px`;
    photoBoxRight.style.height = `${boxRightH}px`;
    photoBoxRight.style.top = `${targetRightY}px`;
    photoBoxRight.style.left = `${rightX}px`;
    photoBoxRight.style.right = 'auto';
    photoBoxRight.style.transform = 'none';

    photoBoxLeft.classList.add('is-visible');
    photoBoxRight.classList.add('is-visible');
  }

  function hideHoverPreviews() {
    totemRows.forEach((r) => r.classList.remove('is-hovered'));
    if (totemListEl) totemListEl.classList.remove('has-active-row');
    if (photoBoxLeft) {
      photoBoxLeft.classList.remove('is-visible');
      photoBoxLeft.style.transform = 'none';
    }
    if (photoBoxRight) {
      photoBoxRight.classList.remove('is-visible');
      photoBoxRight.style.transform = 'none';
    }
  }

  totemRows.forEach((row) => {
    row.addEventListener('mouseenter', () => showHoverPreview(row));
    row.addEventListener('mouseleave', () => hideHoverPreviews());
    row.addEventListener('focus', () => showHoverPreview(row));
    row.addEventListener('blur', () => hideHoverPreviews());

    row.addEventListener('click', () => {
      if (isIntroActive) {
        finishIntro();
      }
      const projectId = row.getAttribute('data-project');
      openProjectPage(projectId);
    });

    row.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        if (isIntroActive) {
          finishIntro();
        }
        const projectId = row.getAttribute('data-project');
        openProjectPage(projectId);
      }
    });
  });

    // =========================================================================
  // 3. LIGHT MODE / NIGHT MODE BUTTON
  // =========================================================================
  const contrastBtn = document.getElementById('contrast-toggle-btn');
  const contrastLabel = document.getElementById('contrast-label');

  if (contrastBtn && contrastLabel) {
    contrastBtn.addEventListener('click', () => {
      const html = document.documentElement;
      const current = html.getAttribute('data-theme') || 'light';
      const next = current === 'light' ? 'dark' : 'light';
      html.setAttribute('data-theme', next);
      contrastLabel.textContent = next === 'dark' ? 'Light Mode' : 'Night Mode';
    });
  }

  // =========================================================================
  // 4. "WHO AM I?" & "CONTACTS" OVERLAY CONTROLLER
  // =========================================================================
  const whoamiPage = document.getElementById('whoami-page');
  const projectPage = document.getElementById('project-page');
  const whoamiBtn = document.getElementById('whoami-btn');
  const contactsBtn = document.getElementById('contacts-btn');
  const closeWhoamiBtn = document.getElementById('close-whoami-btn');
  const homeLogoBtn = document.getElementById('home-logo-btn');

  const tabBtnWhoami = document.getElementById('tab-btn-whoami');
  const tabBtnContacts = document.getElementById('tab-btn-contacts');
  const panelWhoami = document.getElementById('panel-whoami');
  const panelContacts = document.getElementById('panel-contacts');
  const gotoContactsBtn = document.getElementById('goto-contacts-btn');
  const gotoWhoamiBtn = document.getElementById('goto-whoami-btn');
  const gotoProjectsBtn = document.getElementById('goto-projects-btn');
  const copyEmailBtn = document.getElementById('copy-email-btn');
  const copyEmailLabel = document.getElementById('copy-email-label');

  const whoamiSubbarTitle = document.getElementById('whoami-subbar-title');

  function switchWhoamiTab(tabName) {
    const isWhoami = tabName === 'whoami';

    // Top-right navigation banner: both buttons remain visible; active state highlights the current tab
    if (whoamiBtn && contactsBtn) {
      whoamiBtn.style.display = 'inline-flex';
      contactsBtn.style.display = 'inline-flex';
      whoamiBtn.classList.toggle('is-active', isWhoami);
      contactsBtn.classList.toggle('is-active', !isWhoami);
      if (isWhoami) {
        whoamiBtn.setAttribute('aria-current', 'page');
        contactsBtn.removeAttribute('aria-current');
      } else {
        contactsBtn.setAttribute('aria-current', 'page');
        whoamiBtn.removeAttribute('aria-current');
      }
    }

    if (whoamiSubbarTitle) {
      whoamiSubbarTitle.textContent = isWhoami ? ': WHO AM I' : ': CONTACTS';
    }

    if (tabBtnWhoami) {
      tabBtnWhoami.classList.toggle('is-active', isWhoami);
      tabBtnWhoami.setAttribute('aria-selected', isWhoami ? 'true' : 'false');
    }
    if (tabBtnContacts) {
      tabBtnContacts.classList.toggle('is-active', !isWhoami);
      tabBtnContacts.setAttribute('aria-selected', !isWhoami ? 'true' : 'false');
    }

    if (panelWhoami) panelWhoami.classList.toggle('is-active', isWhoami);
    if (panelContacts) panelContacts.classList.toggle('is-active', !isWhoami);
    if (whoamiPage) whoamiPage.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function openWhoamiPage(initialTab = 'whoami') {
    hideHoverPreviews();
    closeProjectPage();
    switchWhoamiTab(initialTab);
    document.body.classList.add('has-whoami-open');
    if (whoamiPage) {
      whoamiPage.classList.add('is-open');
      whoamiPage.setAttribute('aria-hidden', 'false');
    }
  }

  function closeWhoamiPage() {
    document.body.classList.remove('has-whoami-open');
    if (whoamiPage) {
      whoamiPage.classList.remove('is-open');
      whoamiPage.setAttribute('aria-hidden', 'true');
    }
    // Ensure both banner buttons remain visible and clear active state on homepage
    if (whoamiBtn) {
      whoamiBtn.style.display = 'inline-flex';
      whoamiBtn.classList.remove('is-active');
      whoamiBtn.removeAttribute('aria-current');
    }
    if (contactsBtn) {
      contactsBtn.style.display = 'inline-flex';
      contactsBtn.classList.remove('is-active');
      contactsBtn.removeAttribute('aria-current');
    }
  }

  if (whoamiBtn) {
    whoamiBtn.addEventListener('click', (e) => {
      e.preventDefault();
      closeProjectPage();

      if (whoamiPage && whoamiPage.classList.contains('is-open')) {
        if (panelContacts && panelContacts.classList.contains('is-active')) {
          switchWhoamiTab('whoami');
        } else {
          whoamiPage.scrollTo({ top: 0, behavior: 'smooth' });
        }
      } else {
        openWhoamiPage('whoami');
      }
    });
  }

  if (contactsBtn) {
    contactsBtn.addEventListener('click', (e) => {
      e.preventDefault();
      closeProjectPage();

      if (whoamiPage && whoamiPage.classList.contains('is-open')) {
        if (panelWhoami && panelWhoami.classList.contains('is-active')) {
          switchWhoamiTab('contacts');
        } else {
          whoamiPage.scrollTo({ top: 0, behavior: 'smooth' });
        }
      } else {
        openWhoamiPage('contacts');
      }
    });
  }

  if (closeWhoamiBtn) closeWhoamiBtn.addEventListener('click', closeWhoamiPage);
  if (tabBtnWhoami) tabBtnWhoami.addEventListener('click', () => switchWhoamiTab('whoami'));
  if (tabBtnContacts) tabBtnContacts.addEventListener('click', () => switchWhoamiTab('contacts'));
  if (gotoContactsBtn) gotoContactsBtn.addEventListener('click', () => switchWhoamiTab('contacts'));
  if (gotoWhoamiBtn) gotoWhoamiBtn.addEventListener('click', () => switchWhoamiTab('whoami'));

  if (gotoProjectsBtn) {
    gotoProjectsBtn.addEventListener('click', () => {
      closeWhoamiPage();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  const contactsGotoProjectsBtn = document.getElementById('contacts-goto-projects-btn');
  if (contactsGotoProjectsBtn) {
    contactsGotoProjectsBtn.addEventListener('click', () => {
      closeWhoamiPage();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  if (copyEmailBtn && copyEmailLabel) {
    copyEmailBtn.addEventListener('click', () => {
      navigator.clipboard.writeText('silvia.emuli@gmail.com').then(() => {
        copyEmailLabel.textContent = 'Copied!';
        copyEmailBtn.classList.add('is-copied');
        setTimeout(() => {
          copyEmailLabel.textContent = 'Copy';
          copyEmailBtn.classList.remove('is-copied');
        }, 2200);
      }).catch(() => {
        copyEmailLabel.textContent = 'silvia.emuli@gmail.com';
      });
    });
  }

  if (homeLogoBtn) {
    homeLogoBtn.addEventListener('click', (e) => {
      e.preventDefault();
      closeWhoamiPage();
      closeProjectPage();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // WHO AM I HERO PILLS: IN-PAGE JUMP TO SECTIONS BELOW
  const heroJumpPills = document.querySelectorAll('#ab-hero-pills-nav .ab-hero-pill-btn');
  heroJumpPills.forEach((pill) => {
    pill.addEventListener('click', (e) => {
      e.preventDefault();
      const targetSelector = pill.getAttribute('href') || pill.getAttribute('data-target');
      if (!targetSelector || !whoamiPage) return;
      const targetEl = document.querySelector(targetSelector);
      if (!targetEl) return;

      const pageRect = whoamiPage.getBoundingClientRect();
      const targetRect = targetEl.getBoundingClientRect();
      const targetScroll = whoamiPage.scrollTop + (targetRect.top - pageRect.top) - 30;

      whoamiPage.scrollTo({
        top: Math.max(0, targetScroll),
        behavior: 'smooth'
      });
    });
  });

  // =========================================================================
  // 5. "SOCIAL." REFERENCE LAYOUT FOR PROJECT PAGES + BENTO PROCESS FLOW
  // =========================================================================
  let currentProjectId = null;
  let revealObserver = null;

  const closeProjectBtn = document.getElementById('close-project-btn');
  const projNavIndex = document.getElementById('proj-nav-index');
  const projNavCategory = document.getElementById('proj-nav-category');
  const prevProjTop = document.getElementById('prev-proj-top');
  const nextProjTop = document.getElementById('next-proj-top');
  const caseStudyRoot = document.getElementById('project-case-study-root');

  // Lightbox elements with Deep Zoom (100% up to 400%)
  const lightboxModal = document.getElementById('lightbox-modal');
  const lightboxViewport = document.getElementById('lightbox-viewport');
  const lightboxCloseBtn = document.getElementById('lightbox-close-btn');
  const lightboxZoomInBtn = document.getElementById('lightbox-zoom-in');
  const lightboxZoomOutBtn = document.getElementById('lightbox-zoom-out');
  const lightboxZoomResetBtn = document.getElementById('lightbox-zoom-reset');
  const lightboxZoomLevel = document.getElementById('lightbox-zoom-level');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');

  let currentZoom = 1;
  let baseFitWidth = 0;

  function applyLightboxZoom(newZoom) {
    currentZoom = Math.min(4, Math.max(0.75, Math.round(newZoom * 100) / 100));
    if (baseFitWidth > 0) {
      lightboxImg.style.width = `${Math.round(baseFitWidth * currentZoom)}px`;
    }
    if (lightboxZoomLevel) {
      lightboxZoomLevel.textContent = `${Math.round(currentZoom * 100)}%`;
    }
    lightboxImg.classList.toggle('is-zoomed-max', currentZoom >= 3.5);
  }

  function computeBaseFitWidth() {
    const nw = lightboxImg.naturalWidth || 1200;
    const nh = lightboxImg.naturalHeight || 900;
    const availW = window.innerWidth * 0.88;
    const availH = (window.innerHeight - 96) * 0.86;
    const ratio = nw / nh;

    // For tall diagrams (like MaaS Logic), fit width generously so it's immediately readable
    if (ratio < 0.65) {
      baseFitWidth = Math.min(nw, Math.max(540, Math.round(availW * 0.56)));
    } else {
      const fitByW = availW;
      const fitByH = availH * ratio;
      baseFitWidth = Math.round(Math.min(nw, Math.max(fitByH, Math.min(fitByW, 1180))));
    }
    applyLightboxZoom(1);
  }

  function openLightbox(src, title, isDark) {
    lightboxImg.style.width = 'auto';
    lightboxImg.src = src;
    lightboxImg.alt = title;
    lightboxImg.classList.toggle('is-dark-surface', Boolean(isDark));
    lightboxCaption.textContent = title;
    lightboxModal.classList.add('is-open');
    lightboxModal.setAttribute('aria-hidden', 'false');

    if (lightboxImg.complete && lightboxImg.naturalWidth > 0) {
      computeBaseFitWidth();
    } else {
      lightboxImg.onload = () => computeBaseFitWidth();
    }
    if (lightboxViewport) {
      lightboxViewport.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    }
  }

  function closeLightbox() {
    lightboxModal.classList.remove('is-open');
    lightboxModal.setAttribute('aria-hidden', 'true');
  }

  lightboxCloseBtn.addEventListener('click', closeLightbox);
  if (lightboxZoomInBtn) {
    lightboxZoomInBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      applyLightboxZoom(currentZoom + 0.5);
    });
  }
  if (lightboxZoomOutBtn) {
    lightboxZoomOutBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      applyLightboxZoom(currentZoom - 0.5);
    });
  }
  if (lightboxZoomResetBtn) {
    lightboxZoomResetBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      applyLightboxZoom(1);
    });
  }

  // Click on image toggles zoom levels (100% -> 180% -> 280% -> 100%)
  lightboxImg.addEventListener('click', (e) => {
    e.stopPropagation();
    if (currentZoom < 1.7) {
      applyLightboxZoom(1.8);
    } else if (currentZoom < 2.7) {
      applyLightboxZoom(2.8);
    } else {
      applyLightboxZoom(1);
    }
  });

  if (lightboxViewport) {
    enableDragScroll(lightboxViewport);
    lightboxViewport.addEventListener('click', (e) => {
      if (e.target === lightboxViewport || e.target.id === 'lightbox-stage') {
        closeLightbox();
      }
    });
    lightboxViewport.addEventListener(
      'wheel',
      (e) => {
        if (e.ctrlKey || e.metaKey) {
          e.preventDefault();
          const delta = e.deltaY < 0 ? 0.25 : -0.25;
          applyLightboxZoom(currentZoom + delta);
        }
      },
      { passive: false }
    );
  }

  function setupScrollReveal() {
    if (revealObserver) {
      revealObserver.disconnect();
    }
    const items = caseStudyRoot.querySelectorAll('.reveal-item');
    revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
          }
        });
      },
      {
        root: projectPage,
        threshold: 0.08,
        rootMargin: '0px 0px -20px 0px'
      }
    );
    items.forEach((el) => revealObserver.observe(el));
  }

  function renderBentoStepCard(card) {
    const whiteClass = card.white ? 'is-white-card' : '';
    const toolsHtml = (card.tools || []).map((t) => `<span>${t}</span>`).join('');
    return `
      <article class="sa-bento-card ${whiteClass} reveal-item reveal-from-bottom">
        <div class="sa-bento-badge-row">
          <span class="sa-step-circle-badge">${card.num}</span>
          <span class="sa-bento-micro-tag">STAGE ${card.num}</span>
        </div>
        <div class="sa-bento-bottom">
          <h3 class="sa-bento-title">${card.title}</h3>
          <div class="sa-bento-tools-pills">${toolsHtml}</div>
        </div>
      </article>
    `;
  }

  function renderVisualCell(vis, extraClass = '') {
    if (!vis) return '';
    const darkFlag = vis.darkInLightbox ? 'true' : 'false';
    return `
      <figure class="sa-bento-visual-cell ${extraClass} zoomable-visual reveal-item reveal-from-bottom" data-src="${vis.src}" data-tag="${vis.tag}" data-dark="${darkFlag}">
        <img src="${vis.src}" alt="${vis.tag}" loading="lazy">
        <figcaption class="sa-visual-cell-caption">${vis.tag}</figcaption>
      </figure>
    `;
  }

  function renderBentoStageRow(stage) {
    if (stage.type === 'card-and-personas') {
      const personasList = stage.personas || [];
      const firstPersona = personasList[0] || { src: '', tag: '' };
      const swTitle = stage.switcherTitle || 'USER PERSONAS';
      const swHint = stage.switcherHint || 'Select a persona profile or click to enlarge';
      const personaTabsHtml = personasList
        .map(
          (p, idx) => `
            <button type="button" class="sa-journey-tab-btn ${idx === 0 ? 'is-active' : ''}" data-src="${p.src}" data-tag="${p.tag}" data-dark="${p.darkInLightbox ? 'true' : 'false'}">
              ${p.btnLabel || p.tag}
            </button>
          `
        )
        .join('');

      return `
        <div class="sa-bento-row-3col">
          ${renderBentoStepCard(stage.card)}
          <div class="sa-journey-bento-card reveal-item reveal-from-bottom">
            <div class="sa-journey-card-header">
              <div class="app-frames-title-group">
                <span class="app-frames-label">${swTitle}</span>
                <span class="app-frames-hint">${swHint}</span>
              </div>
              <div class="sa-journey-tabs">
                ${personaTabsHtml}
              </div>
            </div>
            <figure class="sa-journey-figure zoomable-visual" data-src="${firstPersona.src}" data-tag="${firstPersona.tag}" data-dark="${firstPersona.darkInLightbox ? 'true' : 'false'}">
              <img src="${firstPersona.src}" alt="${firstPersona.tag}" loading="lazy">
              <figcaption class="sa-visual-cell-caption">${firstPersona.tag}</figcaption>
            </figure>
          </div>
        </div>
      `;
    }

    if (stage.type === 'card-and-visual') {
      if (stage.reverse) {
        return `
          <div class="sa-bento-row-2col reverse">
            ${renderVisualCell(stage.visual)}
            ${renderBentoStepCard(stage.card)}
          </div>
        `;
      }
      return `
        <div class="sa-bento-row-2col">
          ${renderBentoStepCard(stage.card)}
          ${renderVisualCell(stage.visual)}
        </div>
      `;
    }

    if (stage.type === 'card-and-dual-visuals') {
      const dualVisHtml = (stage.visuals || []).map((v) => renderVisualCell(v)).join('');

      let extraRowHtml = '';
      if (stage.verticalScrollBoard || (stage.journeyMaps && stage.journeyMaps.length)) {
        let leftScrollBoardHtml = '';
        if (stage.verticalScrollBoard) {
          const vb = stage.verticalScrollBoard;
          const darkFlag = vb.darkInLightbox ? 'true' : 'false';
          leftScrollBoardHtml = `
            <div class="sa-vertical-scroll-bento reveal-item reveal-from-bottom">
              <div class="sa-vertical-scroll-header">
                <div class="app-frames-title-group">
                  <span class="app-frames-label">${vb.tag}</span>
                  <span class="app-frames-hint">${vb.hint || 'Scroll top to bottom'}</span>
                </div>
              </div>
              <div class="sa-vertical-scroller zoomable-visual" data-src="${vb.src}" data-tag="${vb.tag}" data-dark="${darkFlag}">
                <img src="${vb.src}" alt="${vb.tag}" loading="lazy">
              </div>
            </div>
          `;
        }

        let journeyCardHtml = '';
        if (stage.journeyMaps && stage.journeyMaps.length) {
          const firstJm = stage.journeyMaps[0];
          const jmTitle = stage.journeyTitle || 'USER JOURNEY MAPS';
          const jmHint = stage.journeyHint || 'Select a persona journey or click to enlarge';
          const firstDark = firstJm.darkInLightbox !== undefined ? (firstJm.darkInLightbox ? 'true' : 'false') : 'true';
          const tabsHtml = stage.journeyMaps
            .map(
              (jm, idx) => {
                const jmDark = jm.darkInLightbox !== undefined ? (jm.darkInLightbox ? 'true' : 'false') : 'true';
                return `
                  <button type="button" class="sa-journey-tab-btn ${idx === 0 ? 'is-active' : ''}" data-src="${jm.src}" data-tag="${jm.tag}" data-dark="${jmDark}">
                    ${jm.btnLabel}
                  </button>
                `;
              }
            )
            .join('');

          journeyCardHtml = `
            <div class="sa-journey-bento-card reveal-item reveal-from-bottom">
              <div class="sa-journey-card-header">
                <div class="app-frames-title-group">
                  <span class="app-frames-label">${jmTitle}</span>
                  <span class="app-frames-hint">${jmHint}</span>
                </div>
                <div class="sa-journey-tabs">
                  ${tabsHtml}
                </div>
              </div>
              <figure class="sa-journey-figure zoomable-visual" data-src="${firstJm.src}" data-tag="${firstJm.tag}" data-dark="${firstDark}">
                <img src="${firstJm.src}" alt="${firstJm.tag}" loading="lazy">
                <figcaption class="sa-visual-cell-caption">${firstJm.tag}</figcaption>
              </figure>
            </div>
          `;
        }

        const singleColClass = !stage.verticalScrollBoard ? 'is-single-col' : '';
        extraRowHtml = `
          <div class="sa-bento-row-stage05-extra ${singleColClass}">
            ${leftScrollBoardHtml}
            ${journeyCardHtml}
          </div>
        `;
      }

      return `
        <div class="sa-bento-row-3col">
          ${renderBentoStepCard(stage.card)}
          <div class="sa-dual-visuals-grid">
            ${dualVisHtml}
          </div>
        </div>
        ${extraRowHtml}
      `;
    }

    if (stage.type === 'card-and-wide-visual') {
      if (stage.logoSlide) {
        const ls = stage.logoSlide;
        const darkFlag = ls.darkInLightbox ? 'true' : 'false';
        const logoSlideHtml = `
          <div class="sa-vertical-scroll-bento reveal-item reveal-from-bottom">
            <div class="sa-vertical-scroll-header">
              <div class="app-frames-title-group">
                <span class="app-frames-label">${ls.tag}</span>
                <span class="app-frames-hint">${ls.hint || 'Scroll top to bottom'}</span>
              </div>
            </div>
            <div class="sa-vertical-scroller zoomable-visual" data-src="${ls.src}" data-tag="${ls.tag}" data-dark="${darkFlag}">
              <img src="${ls.src}" alt="${ls.tag}" loading="lazy">
            </div>
          </div>
        `;
        return `
          <div class="sa-bento-row-stage06">
            ${renderBentoStepCard(stage.card)}
            ${renderVisualCell(stage.visual, 'is-tall-visual')}
            ${logoSlideHtml}
          </div>
        `;
      }
      return `
        <div class="sa-bento-row-3col">
          ${renderBentoStepCard(stage.card)}
          ${renderVisualCell(stage.visual, 'is-tall-visual')}
        </div>
      `;
    }

    if (stage.type === 'card-and-horizontal-frames') {
      const hf = stage.horizontalFrames;
      return `
        <div class="sa-bento-row-3col">
          ${renderBentoStepCard(stage.card)}
          <div class="sa-frames-bento-wrap reveal-item reveal-from-bottom">
            <div class="app-frames-header">
              <div class="app-frames-title-group">
                <span class="app-frames-label">${hf.label}</span>
                <span class="app-frames-hint">${hf.hint}</span>
              </div>
            </div>
            <div class="sa-frames-viewport">
              <button type="button" class="sa-frames-side-arrow is-left" id="frames-side-left" aria-label="Scroll frames left">←</button>
              <div class="app-frames-scroller" id="app-frames-scroller">
                <img src="${hf.src}" alt="${hf.label}">
              </div>
              <button type="button" class="sa-frames-side-arrow is-right" id="frames-side-right" aria-label="Scroll frames right">→</button>
            </div>
          </div>
        </div>
      `;
    }

    return '';
  }

  function enableDragScroll(scroller) {
    if (!scroller) return;
    let isDown = false;
    let startX = 0;
    let startY = 0;
    let scrollLeft = 0;
    let scrollTop = 0;

    scroller.addEventListener('mousedown', (e) => {
      isDown = true;
      startX = e.pageX - scroller.offsetLeft;
      startY = e.pageY - scroller.offsetTop;
      scrollLeft = scroller.scrollLeft;
      scrollTop = scroller.scrollTop;
    });
    scroller.addEventListener('mouseleave', () => {
      isDown = false;
    });
    scroller.addEventListener('mouseup', () => {
      isDown = false;
    });
    scroller.addEventListener('mousemove', (e) => {
      if (!isDown) return;
      e.preventDefault();
      const x = e.pageX - scroller.offsetLeft;
      const y = e.pageY - scroller.offsetTop;
      const walkX = (x - startX) * 1.6;
      const walkY = (y - startY) * 1.6;
      scroller.scrollLeft = scrollLeft - walkX;
      scroller.scrollTop = scrollTop - walkY;
    });
  }

  function getProjectProcess7(projectId, data) {
    if (projectId === 'mia') {
      return [
        {
          num: '01',
          phase: 'RESEARCH',
          name: 'Field & Barrier Discovery',
          desc: 'Interviews with peri-urban commuters and accessibility audits across ATM and Trenord interchange hubs.',
          tags: ['Commuter Interviews', 'Mobility Audits', 'First-Last Mile Benchmarking']
        },
        {
          num: '02',
          phase: 'ANALYSIS',
          name: 'Archetypes & Commute CJM',
          desc: 'Mapping daily commuter routines (Maria) and evening traveler safety fears (Giulia) across peri-urban junctions.',
          tags: ['Maria & Giulia Personas', 'Journey Mapping', 'Safety Friction Points']
        },
        {
          num: '03',
          phase: 'STRATEGY',
          name: 'Offerings & Multimodal Value',
          desc: 'Formulating the 5-layer routing model, on-demand night shuttle integration, and targeted public mobility credits.',
          tags: ['Primary/Secondary Offerings', 'Mobility Credits', 'Actor Ecosystem']
        },
        {
          num: '04',
          phase: 'ARCHITECTURE',
          name: '5-Layer Routing Logic',
          desc: 'Algorithmic filtering, transfer reassurance rules, virtual stop triggers, and 112 emergency escalation flow.',
          tags: ['5-Layer Algorithm', 'Information Architecture', 'Emergency Protocol']
        },
        {
          num: '05',
          phase: 'WIREFRAMING',
          name: 'Interface Prototyping',
          desc: 'Low-fi screen layout iterations for trip planning, live in-ride companion tracking, and quick feedback prompts.',
          tags: ['Navigation Wireframes', 'In-Ride Companion UI', 'Component Layouts']
        },
        {
          num: '06',
          phase: 'UI DESIGN',
          name: 'Design System & Touchpoints',
          desc: 'High-contrast typography, night mode ergonomic token scale, Electric Lime accents, and interactive smartphone mockups.',
          tags: ['Design System', 'Electric Lime Tokens', 'Mobile App Mockups']
        },
        {
          num: '07',
          phase: 'TESTING',
          name: 'Validation & Delivery',
          desc: 'Field usability simulation sessions across Brianza train stations, user feedback loops, and final thesis delivery.',
          tags: ['Field Simulation', 'Heuristic Validation', 'Master Thesis Handover']
        }
      ];
    }

    if (projectId === 'curi') {
      return [
        {
          num: '01',
          phase: 'RESEARCH',
          name: 'STEM Gender Gap Audit',
          desc: 'Field interviews with women STEM graduates and HR leaders to uncover unconscious recruitment biases.',
          tags: ['STEM Talent Interviews', 'Corporate HR Audits', 'DE&I Benchmarking']
        },
        {
          num: '02',
          phase: 'ANALYSIS',
          name: 'Candidate & Recruiter CJM',
          desc: 'Mapping candidate drop-off points during technical hiring panels and recruiter evaluation blindspots.',
          tags: ['Elena & Laura Personas', 'Hiring Funnel Journey', 'Bias Clusters']
        },
        {
          num: '03',
          phase: 'STRATEGY',
          name: 'Blind Matching Proposition',
          desc: 'Designing the objective competency matrix and Valore D partnership corporate equality audit service.',
          tags: ['Blind Assessment Model', 'Valore D Certification', 'Business Blueprint']
        },
        {
          num: '04',
          phase: 'ARCHITECTURE',
          name: 'Matching Algorithm Flow',
          desc: 'Anonymous resume parsing, weighted skill scoring, and blinded interview pipeline architecture.',
          tags: ['Anonymous Screening Logic', 'Scorecard Matrix', 'Matching Engine']
        },
        {
          num: '05',
          phase: 'WIREFRAMING',
          name: 'Portal Wireframing',
          desc: 'Dual-dashboard wireframes for candidate skill self-assessment and employer blind applicant shortlisting.',
          tags: ['Candidate Portal UI', 'HR Dashboard Wireframes', 'Interaction Flows']
        },
        {
          num: '06',
          phase: 'UI DESIGN',
          name: 'Visual Brand & Web UI',
          desc: 'Trustworthy and empowering aesthetic using Coral accents, accessible editorial typography, and design tokens.',
          tags: ['Design System', 'Coral Accent Palette', 'Web Portal UI']
        },
        {
          num: '07',
          phase: 'TESTING',
          name: 'Co-Design & Pilot Trials',
          desc: 'Participatory testing sessions with enterprise HR teams and university STEM students to validate equity scorecards.',
          tags: ['Recruiter Testing', 'Usability Feedback', 'System Handover']
        }
      ];
    }

    if (projectId === 'navigatefm') {
      return [
        {
          num: '01',
          phase: 'RESEARCH',
          name: 'Hybrid Onboarding Research',
          desc: 'Analyzing new-hire isolation, office space navigation hurdles, and post-COVID enterprise onboarding friction.',
          tags: ['Newcomer Interviews', 'HR Lead Surveys', 'Spatial Benchmarking']
        },
        {
          num: '02',
          phase: 'ANALYSIS',
          name: 'First 30 Days Journey',
          desc: 'Identifying day 1 to day 30 friction milestones, social bonding gaps, and desk booking complexities.',
          tags: ['Matteo & Sara Personas', '30-Day Onboarding Journey', 'Drop-off Points']
        },
        {
          num: '03',
          phase: 'STRATEGY',
          name: 'Integrated Service Strategy',
          desc: 'Coupling interactive spatial desk booking with a dual mentorship model (Work Mentor + Social Buddy).',
          tags: ['Dual Mentorship Model', 'Spatial Booking Rules', 'Offering Architecture']
        },
        {
          num: '04',
          phase: 'ARCHITECTURE',
          name: 'Spatial & Milestone Logic',
          desc: 'Interactive office map routing, presence coordination logic, and autonomous integration check-in flows.',
          tags: ['Office Mapping Logic', 'Milestone Checklists', 'Team Alignment']
        },
        {
          num: '05',
          phase: 'WIREFRAMING',
          name: 'Cross-Device Wireframing',
          desc: 'Responsive wireframes for mobile check-ins and desktop floorplan reservation and team overview.',
          tags: ['Mobile Check-In', 'Desktop Floorplan UI', 'Wireframe Prototypes']
        },
        {
          num: '06',
          phase: 'UI DESIGN',
          name: 'Enterprise Design System',
          desc: 'Clean Cyan accents, high-contrast calendar widgets, intuitive iconography, and modular components.',
          tags: ['Cyan Design Tokens', 'Responsive UI Kit', 'Interactive Mockups']
        },
        {
          num: '07',
          phase: 'TESTING',
          name: 'Office Pilot Simulation',
          desc: 'Piloting floorplan booking and buddy interactions across corporate headquarters, integrating user feedback.',
          tags: ['Enterprise Testing', 'Sentiment Analytics', 'Final Delivery']
        }
      ];
    }

    if (projectId === 'biboo') {
      return [
        {
          num: '01',
          phase: 'RESEARCH',
          name: 'Urban Bike Theft Research',
          desc: 'Field surveys with urban bike commuters, analysis of municipal bike rack thefts, and station positioning criteria.',
          tags: ['Commuter Surveys', 'Theft Spot Mapping', 'Mobility Hub Audits']
        },
        {
          num: '02',
          phase: 'ANALYSIS',
          name: 'Cyclist Archetypes & Friction',
          desc: 'Defining everyday gravel and e-bike commuter needs around secure charging, theft anxiety, and subway connectivity.',
          tags: ['Marco & Chiara Personas', 'Commute Journey Map', 'Parking Friction']
        },
        {
          num: '03',
          phase: 'STRATEGY',
          name: 'Physical-Digital Blueprint',
          desc: 'Designing the modular urban hub hardware coupled with seamless in-app booking and micro-mobility amenities.',
          tags: ['Service Blueprint', 'Modular Station Design', 'Pricing Model']
        },
        {
          num: '04',
          phase: 'ARCHITECTURE',
          name: 'QR Unlock & Bay Logic',
          desc: 'Real-time GPS bay locator, 15-minute slot reservation hold, automated barrier unlock, and alarm sensors.',
          tags: ['QR Access Protocol', 'Slot Management', 'Theft Sensor Logic']
        },
        {
          num: '05',
          phase: 'WIREFRAMING',
          name: 'Mobile App Wireframing',
          desc: 'Low-fi screen flows for nearby bay discovery, slot reservation countdown, and live parking session timer.',
          tags: ['Map Discovery UI', 'Reservation Flow', 'Session Tracking']
        },
        {
          num: '06',
          phase: 'UI DESIGN',
          name: 'Station Branding & UI Kit',
          desc: 'High-visibility Emerald Green color system, rugged physical station iconography, and accessible mobile interfaces.',
          tags: ['Emerald UI Tokens', 'Station Signage', 'High-Fi App Screens']
        },
        {
          num: '07',
          phase: 'TESTING',
          name: 'Prototype Trials & Delivery',
          desc: 'Physical locking latch reliability trials, outdoor QR scanning under bright sunlight, and business pitch delivery.',
          tags: ['Hardware Testing', 'QR Scan Speed', 'Startup Pitch Deck']
        }
      ];
    }

    if (projectId === 'sapizzedda') {
      return [
        {
          num: '01',
          phase: 'RESEARCH',
          name: 'Heritage & Market Discovery',
          desc: 'Researching Sardinian culinary traditions and analyzing contemporary urban street food brand positioning.',
          tags: ['Tradition Research', 'Street Food Benchmarking', 'Audience Survey']
        },
        {
          num: '02',
          phase: 'ANALYSIS',
          name: 'Brand Archetypes & Ethos',
          desc: 'Defining the balance between Sardinian cultural authenticity and young, playful, fast-paced urban character.',
          tags: ['Brand Archetypes', 'Tone of Voice', 'Heritage Codes']
        },
        {
          num: '03',
          phase: 'STRATEGY',
          name: '"Piega. Prendi. Vai." Platform',
          desc: 'Articulating the core brand strategy, packaging modularity, and event/pop-up retail expansion model.',
          tags: ['Brand Strategy', 'Tagline Platform', 'Touchpoint Architecture']
        },
        {
          num: '04',
          phase: 'ARCHITECTURE',
          name: 'Identity System Architecture',
          desc: 'Creating the logo family, Mannu character mascot guidelines, and touchpoint hierarchy across channels.',
          tags: ['Logo Hierarchy', 'Mannu Mascot System', 'Channel Matrix']
        },
        {
          num: '05',
          phase: 'WIREFRAMING',
          name: 'Packaging & Web Wireframing',
          desc: 'Engineering folding pizza box dielines, sticker seals, menu hierarchy, and landing page storytelling.',
          tags: ['Packaging Dielines', 'Landing Page Wireframes', 'Menu Hierarchy']
        },
        {
          num: '06',
          phase: 'UI DESIGN',
          name: 'Visual Identity & Collateral',
          desc: 'Warm terracotta and sunny amber color system, bespoke typography, urban merchandise, and social templates.',
          tags: ['Color Palette', 'Merch Direction', 'Digital Web Layouts']
        },
        {
          num: '07',
          phase: 'TESTING',
          name: 'Competition Showcase & Handover',
          desc: 'Packaging physical mockups, TerraViva competition submission materials, and brand guideline delivery.',
          tags: ['Mockup Validation', 'Competition Presentation', 'Brand Book Handover']
        }
      ];
    }

    // Mare (Individual Project)
    return [
      {
        num: '01',
        phase: 'RESEARCH',
        name: 'Artist Sound & Persona Research',
        desc: 'Exploring MARE’s musical texture, lyrical themes, indie music landscapes, and emotional resonance.',
        tags: ['Lyrical Analysis', 'Music Landscape Benchmarking', 'Visual Moodboards']
      },
      {
        num: '02',
        phase: 'ANALYSIS',
        name: 'Aesthetic Tension & Synthesis',
        desc: 'Defining the conceptual duality between intimate acoustic vulnerability and electronic experimental edge.',
        tags: ['Visual Identity Archetypes', 'Conceptual Duality', 'Audience Mapping']
      },
      {
        num: '03',
        phase: 'STRATEGY',
        name: 'Release Ecosystem Strategy',
        desc: 'Connecting digital streaming platforms, live visual performances, limited physical vinyl, and fan merchandise.',
        tags: ['Release Blueprint', 'Channel Ecosystem', 'Art Direction Strategy']
      },
      {
        num: '04',
        phase: 'ARCHITECTURE',
        name: 'Visual Grammar & Star Symbol',
        desc: 'Designing the symbolic star motif, organic fluid typography, and motion guidelines for live stage projections.',
        tags: ['Star Motif System', 'Typographic Hierarchy', 'Motion Guidelines']
      },
      {
        num: '05',
        phase: 'WIREFRAMING',
        name: 'Physical & Digital Wireframing',
        desc: 'Gatefold vinyl sleeve dielines, Spotify canvas storyboard layouts, and artist microsite wireframing.',
        tags: ['Gatefold Dielines', 'Microsite Wireframes', 'Merch Store Layouts']
      },
      {
        num: '06',
        phase: 'UI DESIGN',
        name: 'Graphic Direction & Assets',
        desc: 'Deep abyssal navy and Electric Teal palette, high-contrast imagery, merchandise mockups, and typography tokens.',
        tags: ['Electric Teal Tokens', 'Vinyl Artwork', 'Merch Showcase Mockups']
      },
      {
        num: '07',
        phase: 'TESTING',
        name: 'Print Proofing & Release',
        desc: 'Physical print proofing of vinyl packaging, social release assets validation, and final handover.',
        tags: ['Print Proofing', 'Release Pack Delivery', 'Visual Identity Book']
      }
    ];
  }

  function renderProcessTimeline7(data, projectId) {
    const accent = (data.processTimeline && data.processTimeline.accentColor) || '#e9ff52';
    const stepsData = getProjectProcess7(projectId, data);

    const stepsHtml = stepsData.map((s, idx) => {
      const tagsHtml = (s.tags || []).map((t) => `<span class="sa-t7-tag">${t}</span>`).join('');
      return `
        <div class="sa-t7-step ${idx === 0 ? 'is-active' : ''}" data-step-index="${idx}">
          <div class="sa-t7-step-top">
            <span class="sa-t7-num">${s.num}</span>
            <span class="sa-t7-phase-pill">${s.phase}</span>
          </div>
          <div class="sa-t7-progress-bar"></div>
          <h4 class="sa-t7-name">${s.name}</h4>
          <div class="sa-t7-details">
            <p class="sa-t7-desc">${s.desc}</p>
            <div class="sa-t7-tags">
              ${tagsHtml}
            </div>
          </div>
        </div>
      `;
    }).join('');

    return `
      <div class="sa-timeline-7-container" style="--dp-accent: ${accent};">
        <div class="sa-timeline-7-strip" id="timeline-7-strip">
          ${stepsHtml}
        </div>
      </div>
    `;
  }

  function renderOfferingsAndTouchpoint(data) {
    const off = data.offerings;
    if (!off) return '';

    const primaryPoints = off.primary && off.primary.points ? off.primary.points : [];
    const primaryPillsHtml = primaryPoints.map((pt, i) => {
      const isNeg = pt.type === 'doesnt';
      return `
        <div class="sa-offering-pill-capsule" data-pill-id="p-${i}">
          <button type="button" class="sa-pill-btn ${isNeg ? 'is-negative' : 'is-primary'}" aria-expanded="false">
            <span class="sa-pill-icon">${isNeg ? '✕' : '✦'}</span>
            <span class="sa-pill-text-kw">${pt.label}</span>
            <span class="sa-pill-status-glyph">+</span>
          </button>
          <div class="sa-pill-drawer-content">
            <div class="sa-pill-drawer-box">
              <span class="sa-pill-tag">${isNeg ? 'WHAT IT REPLACES' : 'CORE CAPABILITY'}</span>
              <p class="sa-pill-desc">${pt.text}</p>
            </div>
          </div>
        </div>
      `;
    }).join('');

    const secondaryItems = off.secondary && off.secondary.items ? off.secondary.items : [];
    const secondaryPillsHtml = secondaryItems.map((item, i) => {
      return `
        <div class="sa-offering-pill-capsule" data-pill-id="s-${i}">
          <button type="button" class="sa-pill-btn is-secondary" aria-expanded="false">
            <span class="sa-pill-icon">✦</span>
            <span class="sa-pill-text-kw">${item.title}</span>
            <span class="sa-pill-status-glyph">+</span>
          </button>
          <div class="sa-pill-drawer-content">
            <div class="sa-pill-drawer-box">
              <span class="sa-pill-tag">${item.tagline || 'SECONDARY VALUE MULTIPLIER'}</span>
              <ul class="sa-pill-bullet-list">
                ${(item.points || []).map((p) => `<li>${p}</li>`).join('')}
              </ul>
            </div>
          </div>
        </div>
      `;
    }).join('');

    const tpSrc = (off.touchpoint && off.touchpoint.src) || (data.heroVisual && data.heroVisual.src) || 'assets/previews/mia-phone.jpg';
    const tpTitle = (off.touchpoint && off.touchpoint.title) || `${data.title} Digital Touchpoint`;
    const tpSubtitle = (off.touchpoint && off.touchpoint.subtitle) || 'Core interactive product render';

    return `
      <div class="sa-offerings-touchpoint-split">
        <!-- LEFT: INTERACTIVE KEYWORD PILLS (PRIMARY & SECONDARY) -->
        <div class="sa-offerings-pills-col">
          <!-- PRIMARY OFFERING -->
          <div class="sa-offering-group-card is-primary-group">
            <div class="sa-group-header">
              <span class="sa-group-badge is-primary-badge">PRIMARY OFFERING</span>
              <h3 class="sa-group-title">${off.primary.title}</h3>
              <p class="sa-group-sub">${off.primary.desc}</p>
            </div>
            <div class="sa-group-pills-row">
              ${primaryPillsHtml}
            </div>
          </div>

          <!-- SECONDARY OFFERINGS -->
          <div class="sa-offering-group-card is-secondary-group">
            <div class="sa-group-header">
              <span class="sa-group-badge is-secondary-badge">SECONDARY OFFERINGS</span>
              <p class="sa-group-sub">Value multipliers and ecosystem extensions.</p>
            </div>
            <div class="sa-group-pills-row">
              ${secondaryPillsHtml}
            </div>
          </div>
        </div>

        <!-- RIGHT: MAIN TOUCHPOINT GENERIC RENDER VIEWPORT -->
        <div class="sa-touchpoint-generic-col">
          <div class="sa-tp-generic-card">
            <div class="sa-tp-generic-topbar">
              <div>
                <span class="sa-tp-generic-pill">MAIN TOUCHPOINT</span>
                <h4 class="sa-tp-generic-title">${tpTitle}</h4>
                <p class="sa-tp-generic-subtitle">${tpSubtitle}</p>
              </div>
              <span class="sa-tp-generic-zoom-hint">CLICK TO ZOOM ↗</span>
            </div>
            <div class="sa-tp-generic-viewport zoomable-visual" data-src="${tpSrc}" data-tag="${tpTitle}">
              <img src="${tpSrc}" alt="${tpTitle}" class="sa-tp-generic-img">
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function renderBehanceUserflow(projectId) {
    if (projectId === 'mia') {
      return `
        <div class="bh-tree-wrap">
          <div class="bh-tree-node-start">START</div>
          <div class="bh-tree-connector"></div>
          <div class="bh-tree-node-start" style="background:#222;">ONBOARDING</div>
          <div class="bh-tree-connector"></div>
          <div class="bh-tree-branches">
            <div class="bh-tree-branch-row">
              <span class="bh-tree-branch-badge">ROUTE PLANNING</span>
              <div class="bh-tree-subnodes-list">
                <span class="bh-tree-leaf">destination search</span>
                <span class="bh-tree-leaf">5-layer algorithm</span>
                <span class="bh-tree-leaf">validated safe transfer</span>
                <span class="bh-tree-leaf">book ticket / shuttle</span>
              </div>
            </div>
            <div class="bh-tree-branch-row">
              <span class="bh-tree-branch-badge">IN-RIDE COMPANION</span>
              <div class="bh-tree-subnodes-list">
                <span class="bh-tree-leaf">live route tracking</span>
                <span class="bh-tree-leaf">virtual stop alert</span>
                <span class="bh-tree-leaf">crowding check</span>
                <span class="bh-tree-leaf">micro-feedback prompt</span>
              </div>
            </div>
            <div class="bh-tree-branch-row">
              <span class="bh-tree-branch-badge">SAFETY HUB</span>
              <div class="bh-tree-subnodes-list">
                <span class="bh-tree-leaf">persistent shield icon</span>
                <span class="bh-tree-leaf">hold 2 seconds</span>
                <span class="bh-tree-leaf">112 emergency call</span>
                <span class="bh-tree-leaf">viola walk home</span>
              </div>
            </div>
            <div class="bh-tree-branch-row">
              <span class="bh-tree-branch-badge">MOBILITY DASHBOARD</span>
              <div class="bh-tree-subnodes-list">
                <span class="bh-tree-leaf">journey history</span>
                <span class="bh-tree-leaf">co2 saved (12kg)</span>
                <span class="bh-tree-leaf">money saved (€45)</span>
                <span class="bh-tree-leaf">targeted credits</span>
              </div>
            </div>
          </div>
        </div>
      `;
    }

    if (projectId === 'curi') {
      return `
        <div class="bh-tree-wrap">
          <div class="bh-tree-node-start">START</div>
          <div class="bh-tree-connector"></div>
          <div class="bh-tree-node-start" style="background:#222;">ONBOARDING</div>
          <div class="bh-tree-connector"></div>
          <div class="bh-tree-branches">
            <div class="bh-tree-branch-row">
              <span class="bh-tree-branch-badge">CANDIDATE PORTAL</span>
              <div class="bh-tree-subnodes-list">
                <span class="bh-tree-leaf">blind profile setup</span>
                <span class="bh-tree-leaf">competency matrix</span>
                <span class="bh-tree-leaf">workplace culture filters</span>
              </div>
            </div>
            <div class="bh-tree-branch-row">
              <span class="bh-tree-branch-badge">MATCHING ENGINE</span>
              <div class="bh-tree-subnodes-list">
                <span class="bh-tree-leaf">weighted score</span>
                <span class="bh-tree-leaf">certified vacancies</span>
                <span class="bh-tree-leaf">anonymous interview</span>
              </div>
            </div>
            <div class="bh-tree-branch-row">
              <span class="bh-tree-branch-badge">EMPOWERMENT HUB</span>
              <div class="bh-tree-subnodes-list">
                <span class="bh-tree-leaf">"scelte" podcast</span>
                <span class="bh-tree-leaf">senior ambassador chat</span>
                <span class="bh-tree-leaf">skill roadmaps</span>
              </div>
            </div>
            <div class="bh-tree-branch-row">
              <span class="bh-tree-branch-badge">EMPLOYER AUDIT</span>
              <div class="bh-tree-subnodes-list">
                <span class="bh-tree-leaf">valore d audit</span>
                <span class="bh-tree-leaf">equity benchmark</span>
                <span class="bh-tree-leaf">retention monitor</span>
              </div>
            </div>
          </div>
        </div>
      `;
    }

    if (projectId === 'biboo') {
      return `
        <div class="bh-tree-wrap">
          <div class="bh-tree-node-start">START</div>
          <div class="bh-tree-connector"></div>
          <div class="bh-tree-node-start" style="background:#222;">ONBOARDING</div>
          <div class="bh-tree-connector"></div>
          <div class="bh-tree-branches">
            <div class="bh-tree-branch-row">
              <span class="bh-tree-branch-badge">HUB DISCOVERY</span>
              <div class="bh-tree-subnodes-list">
                <span class="bh-tree-leaf">real-time bay map</span>
                <span class="bh-tree-leaf">amenities filter (e-charge)</span>
                <span class="bh-tree-leaf">distance &amp; route ETA</span>
              </div>
            </div>
            <div class="bh-tree-branch-row">
              <span class="bh-tree-branch-badge">BAY RESERVATION</span>
              <div class="bh-tree-subnodes-list">
                <span class="bh-tree-leaf">15-minute hold slot</span>
                <span class="bh-tree-leaf">plug power option</span>
                <span class="bh-tree-leaf">digital parking pass</span>
              </div>
            </div>
            <div class="bh-tree-branch-row">
              <span class="bh-tree-branch-badge">SMART ACCESS</span>
              <div class="bh-tree-subnodes-list">
                <span class="bh-tree-leaf">qr code scan</span>
                <span class="bh-tree-leaf">automated latch unlock</span>
                <span class="bh-tree-leaf">anti-theft sensor arm</span>
              </div>
            </div>
            <div class="bh-tree-branch-row">
              <span class="bh-tree-branch-badge">SESSION &amp; RETURN</span>
              <div class="bh-tree-subnodes-list">
                <span class="bh-tree-leaf">live session timer</span>
                <span class="bh-tree-leaf">e-battery monitor</span>
                <span class="bh-tree-leaf">single-tap checkout</span>
              </div>
            </div>
          </div>
        </div>
      `;
    }

    if (projectId === 'sapizzedda') {
      return `
        <div class="bh-tree-wrap">
          <div class="bh-tree-node-start">START</div>
          <div class="bh-tree-connector"></div>
          <div class="bh-tree-node-start" style="background:#222;">ONBOARDING</div>
          <div class="bh-tree-connector"></div>
          <div class="bh-tree-branches">
            <div class="bh-tree-branch-row">
              <span class="bh-tree-branch-badge">BRAND STORY</span>
              <div class="bh-tree-subnodes-list">
                <span class="bh-tree-leaf">sardinian origins</span>
                <span class="bh-tree-leaf">tradition &amp; heritage</span>
                <span class="bh-tree-leaf">urban street ethos</span>
              </div>
            </div>
            <div class="bh-tree-branch-row">
              <span class="bh-tree-branch-badge">PIZZA EXPLORER</span>
              <div class="bh-tree-subnodes-list">
                <span class="bh-tree-leaf">piega variety</span>
                <span class="bh-tree-leaf">prendi recipe</span>
                <span class="bh-tree-leaf">vai fast pick</span>
              </div>
            </div>
            <div class="bh-tree-branch-row">
              <span class="bh-tree-branch-badge">POPUP &amp; HUBS</span>
              <div class="bh-tree-subnodes-list">
                <span class="bh-tree-leaf">food truck locator</span>
                <span class="bh-tree-leaf">event calendar</span>
                <span class="bh-tree-leaf">takeaway locker</span>
              </div>
            </div>
            <div class="bh-tree-branch-row">
              <span class="bh-tree-branch-badge">COMMUNITY &amp; MERCH</span>
              <div class="bh-tree-subnodes-list">
                <span class="bh-tree-leaf">mannu collection</span>
                <span class="bh-tree-leaf">capsule streetwear</span>
                <span class="bh-tree-leaf">collaborations</span>
              </div>
            </div>
          </div>
        </div>
      `;
    }

    if (projectId === 'mare') {
      return `
        <div class="bh-tree-wrap">
          <div class="bh-tree-node-start">START</div>
          <div class="bh-tree-connector"></div>
          <div class="bh-tree-node-start" style="background:#222;">ONBOARDING</div>
          <div class="bh-tree-connector"></div>
          <div class="bh-tree-branches">
            <div class="bh-tree-branch-row">
              <span class="bh-tree-branch-badge">DISCOGRAPHY</span>
              <div class="bh-tree-subnodes-list">
                <span class="bh-tree-leaf">single releases</span>
                <span class="bh-tree-leaf">spotify canvases</span>
                <span class="bh-tree-leaf">lyrics booklet</span>
              </div>
            </div>
            <div class="bh-tree-branch-row">
              <span class="bh-tree-branch-badge">LIVE CONCERTS</span>
              <div class="bh-tree-subnodes-list">
                <span class="bh-tree-leaf">tour dates</span>
                <span class="bh-tree-leaf">stage visual teaser</span>
                <span class="bh-tree-leaf">ticket booking</span>
              </div>
            </div>
            <div class="bh-tree-branch-row">
              <span class="bh-tree-branch-badge">VINYL STORE</span>
              <div class="bh-tree-subnodes-list">
                <span class="bh-tree-leaf">limited gatefold vinyl</span>
                <span class="bh-tree-leaf">holographic print</span>
                <span class="bh-tree-leaf">checkout pass</span>
              </div>
            </div>
            <div class="bh-tree-branch-row">
              <span class="bh-tree-branch-badge">VISUAL ARCHIVE</span>
              <div class="bh-tree-subnodes-list">
                <span class="bh-tree-leaf">backstage journal</span>
                <span class="bh-tree-leaf">intimate portraits</span>
                <span class="bh-tree-leaf">sonic moodboard</span>
              </div>
            </div>
          </div>
        </div>
      `;
    }

    // NavigateFM (HR Product)
    return `
      <div class="bh-tree-wrap">
        <div class="bh-tree-node-start">START</div>
        <div class="bh-tree-connector"></div>
        <div class="bh-tree-node-start" style="background:#222;">ONBOARDING</div>
        <div class="bh-tree-connector"></div>
        <div class="bh-tree-branches">
          <div class="bh-tree-branch-row">
            <span class="bh-tree-branch-badge">MOBILE ROADMAP</span>
            <div class="bh-tree-subnodes-list">
              <span class="bh-tree-leaf">day 1-30 guide</span>
              <span class="bh-tree-leaf">spatial navigator</span>
              <span class="bh-tree-leaf">team directory</span>
            </div>
          </div>
          <div class="bh-tree-branch-row">
            <span class="bh-tree-branch-badge">HYBRID DESK HUB</span>
            <div class="bh-tree-subnodes-list">
              <span class="bh-tree-leaf">space booking</span>
              <span class="bh-tree-leaf">presence alignment</span>
              <span class="bh-tree-leaf">office days check-in</span>
            </div>
          </div>
          <div class="bh-tree-branch-row">
            <span class="bh-tree-branch-badge">DUAL MENTORSHIP</span>
            <div class="bh-tree-subnodes-list">
              <span class="bh-tree-leaf">work mentor coach</span>
              <span class="bh-tree-leaf">social mate peer</span>
              <span class="bh-tree-leaf">1-on-1 check-ins</span>
            </div>
          </div>
          <div class="bh-tree-branch-row">
            <span class="bh-tree-branch-badge">MILESTONE TRACKER</span>
            <div class="bh-tree-subnodes-list">
              <span class="bh-tree-leaf">integration sentiment</span>
              <span class="bh-tree-leaf">autonomy score</span>
              <span class="bh-tree-leaf">feedback review</span>
            </div>
          </div>
        </div>
      </div>
    `;
  }


  // =========================================================================
  // UNIFIED EDITORIAL PROJECT HERO (MATCHING USER REFERENCE IMAGE)
  // Shared across all 4 projects: MIA, CURÌ, BIBOO, SA PIZZEDDA
  // =========================================================================
  function renderEditorialProjectHero(data, projectId) {
    const defaultLines = [data.title, 'SERVICE', '&amp; DIGITAL', 'SYSTEM.'];
    const rawLines = data.staggerHero && data.staggerHero.length ? data.staggerHero : defaultLines;
    const lines = rawLines
      .map((l) => l.replace(/<\/?strong>/gi, '').trim())
      .filter((l) => l.length > 0);

    // Ensure the last line ends with a period as shown in the reference image
    if (lines.length > 0 && !lines[lines.length - 1].endsWith('.')) {
      lines[lines.length - 1] = lines[lines.length - 1] + '.';
    }

    const titleLinesHtml = lines
      .map((line, i) => `<span class="stagger-line line-${i + 1}">${line}</span>`)
      .join('');

    const chipsHtml = (data.keywords || [])
      .map((kw) => `<span class="proj-hero-chip">${kw.toUpperCase()}</span>`)
      .join('');

    const visualSrc = data.heroVisual ? data.heroVisual.src : '';
    const visualTag = data.heroVisual ? data.heroVisual.tag : data.title;
    const isHeroLogo = !!(data.heroVisual && data.heroVisual.isLogo);

    const visualHtml = visualSrc
      ? `
        <div class="proj-hero-visual-col">
          <div class="proj-hero-visual-card ${isHeroLogo ? 'is-hero-logo' : ''} zoomable-visual" data-src="${visualSrc}" data-tag="${visualTag}" ${isHeroLogo ? 'data-dark="true"' : ''}>
            <img src="${visualSrc}" alt="${visualTag}" class="proj-hero-visual-img" />
          </div>
        </div>
      `
      : '';

    const ctaHtml = data.externalLink
      ? `
        <a href="${data.externalLink.url}" target="_blank" rel="noopener" class="proj-hero-cta-btn">
          <span class="proj-hero-cta-pill">${data.externalLink.shortLabel || 'Live prototype'}</span>
          <span class="proj-hero-cta-circle">↗</span>
        </a>
      `
      : '';

    return `
      <section class="project-editorial-hero">
        <div class="proj-hero-top-grid">
          <div class="proj-hero-title-col">
            <h1 class="proj-hero-stagger-title">
              ${titleLinesHtml}
            </h1>
          </div>
          ${visualHtml}
        </div>

        <div class="proj-hero-bottom-block">
          <div class="proj-hero-chips-row">
            ${chipsHtml}
          </div>
          <p class="proj-hero-context-line">${data.context}</p>
          ${ctaHtml ? `<div class="proj-hero-cta-wrap">${ctaHtml}</div>` : ''}
        </div>
      </section>
    `;
  }

  // =========================================================================
  // MIA CUSTOM EDITORIAL CASE STUDY (MATCHING USER REFERENCE MOCKUPS 1 & 2)
  // =========================================================================
  function renderMiaCustomPage(data, prevId, nextId) {
    const offeringsList = [
      {
        num: '01',
        title: 'Last-Mile Access Enablement',
        category: 'Primary Offering · Structural Access & Proximity',
        desc: 'Reframes the last mile not as an individual responsibility, but as a supported condition embedded directly within the journey. Reconnects access, proximity, and territorial coordination so users reach public transit nodes with reduced physical effort and uncertainty.',
        does: 'Facilitates first/last-mile access to public transport nodes through integrated territorial coordination.',
        replaces: 'Eliminates the isolating burden on commuters to solve fragmented suburban transfers on their own.'
      },
      {
        num: '02',
        title: 'Decision Support and Cognitive Mediation',
        category: 'Primary Offering · Journey Lifecycle Mediation',
        desc: 'Operates across the entire journey lifecycle, shifting interpretative burden away from the user by mediating complexity into clarity. Instead of multiplying choices, it helps users understand feasible routes without imposing rigid decisions.',
        does: 'Reduces cognitive load, broadens accessibility across diverse profiles, and creates a legible mobility experience.',
        replaces: 'Eliminates overwhelming choice proliferation, stressful route interpretation, and static timetable anxiety.'
      },
      {
        num: '03',
        title: 'Reliability Intelligence',
        category: 'Secondary Offering · Collective Lived Experience',
        desc: 'Delivers a collective learning dimension into the system where reliability emerges from lived experience and contextual feedback rather than fixed theoretical claims. Aggregated signals progressively tune route recommendations.',
        does: 'Iteratively refines transit reliability through aggregated traveler feedback and real-world continuity.',
        replaces: 'Replaces blind trust in rigid, unmonitored theoretical timetables with experiential proof.'
      },
      {
        num: '04',
        title: 'Reassurance and Continuity Support',
        category: 'Secondary Offering · Vulnerability & Visibility',
        desc: 'Addresses perceived vulnerability as a major barrier to transit adoption. Mediates instances of uncertainty by supporting spatial continuity, visibility, and access to assistance (contextual guidance, emergency escalation) during fragile night-time or peripheral phases.',
        does: 'Fosters autonomy, presence, and personal safety through contextual guidance and reassurance tools.',
        replaces: 'Removes the feeling of abandonment, disorientation, and isolation in suburban transit settings.'
      },
      {
        num: '05',
        title: 'Behaviour Reinforcement',
        category: 'Secondary Offering · Longitudinal Habit Continuity',
        desc: 'Addresses the temporal dimension of modal shift, preventing users from reverting to private cars when transit feels demanding. Makes individual effort visible through lightweight feedback and personal tracking without pressure or moral framing.',
        does: 'Reinforces progress and habit continuity through visual tracking indicators of time, cost, and ecological impact.',
        replaces: 'Prevents commuter drop-off back into habitual private car reliance after initial transit friction.'
      }
    ];

    const pillsHtml = offeringsList.map((off, idx) => `
      <div class="mia-offering-pill" data-pill="${idx}">
        <div class="mia-pill-top-row">
          <span class="mia-pill-title">${off.num} _ ${off.title}</span>
          <span class="mia-pill-badge-expand" aria-hidden="true">+</span>
        </div>
        <div class="mia-pill-drawer">
          <span class="mia-pill-category">${off.category}</span>
          <p class="mia-pill-desc">${off.desc}</p>
          <div class="mia-pill-bullets">
            <div class="mia-pill-bullet-item">
              <span class="mia-pill-bullet-label">Core capability:</span>
              <span>${off.does}</span>
            </div>
            <div class="mia-pill-bullet-item">
              <span class="mia-pill-bullet-label">What it replaces:</span>
              <span>${off.replaces}</span>
            </div>
          </div>
        </div>
      </div>
    `).join('');

    const timelineSteps = [
      {
        num: '01',
        phase: 'STAGE 01',
        nameShort: 'UNDERSTAND THE CONTEXT',
        title: 'UNDERSTAND THE CONTEXT',
        desc: 'Deep-dive analysis into the territorial mobility context, suburban transit habits, and emerging mobility trends across Milan and Monza-Brianza.',
        substeps: [
          'Desk Research',
          'Literature Review',
          'Market Research',
          'Trend Analysis',
          'Case Study Analysis',
          'Benchmarking'
        ]
      },
      {
        num: '02',
        phase: 'STAGE 02',
        nameShort: 'UNDERSTAND THE USER',
        title: 'UNDERSTAND THE USER',
        desc: 'Field research capturing real commuter archetypes, night-time safety considerations, and baseline travel friction in peri-urban territories.',
        substeps: [
          'Survey',
          'User Interviews',
          'Personas',
          'User Journey Mapping',
          'Pain Point Mapping',
          'Insight Clustering'
        ],
        isClickable: true,
        targetAnchor: 'mia-deliverable-02'
      },
      {
        num: '03',
        phase: 'STAGE 03',
        nameShort: 'MAP THE SYSTEM',
        title: 'MAP THE SYSTEM',
        desc: 'Framing institutional, public-private, and municipal relationships governing suburban transit and identifying strategic opportunity spaces.',
        substeps: [
          'Stakeholder Mapping',
          'Ecosystem Mapping',
          'Service Mapping',
          'Opportunity Mapping',
          'Problem Framing',
          'How Might We'
        ],
        isClickable: true,
        targetAnchor: 'mia-stakeholder-anchor'
      },
      {
        num: '04',
        phase: 'STAGE 04',
        nameShort: 'CO-DESIGN AND IDEATE',
        title: 'CO-DESIGN AND IDEATE',
        desc: 'Participatory sessions with commuters, transport operators, and local stakeholders to generate, prioritize, and prototype potential solutions.',
        substeps: [
          'Co-design Workshops x2',
          'Brainstorming',
          'Idea Prioritization',
          'Concept Development',
          'Scenario Building',
          'Low-fi Prototyping'
        ]
      },
      {
        num: '05',
        phase: 'STAGE 05',
        nameShort: 'DESIGN THE SERVICE',
        title: 'DESIGN THE SERVICE',
        desc: 'Defining the end-to-end multimodal service architecture, multi-scenario user journeys, and systemic governance model.',
        substeps: [
          'Offering Map',
          'User Journey',
          'Service Blueprint',
          'Service Architecture',
          'Governance Model',
          'Business Model',
          'Money Flow'
        ],
        isClickable: true,
        targetAnchor: 'mia-deliverable-05'
      },
      {
        num: '06',
        phase: 'STAGE 06',
        nameShort: 'DESIGN THE EXPERIENCE',
        title: 'DESIGN THE EXPERIENCE',
        desc: 'Crafting the digital application touchpoints: information architecture, systemic wireframes, visual design, and interactive prototype.',
        substeps: [
          'Information Architecture',
          'User Flows',
          'Wireframing',
          'UX/UI Design',
          'Interactive Prototyping'
        ],
        isDesign: true,
        isClickable: true,
        targetAnchor: 'mia-wireframes-anchor'
      },
      {
        num: '07',
        phase: 'STAGE 07',
        nameShort: 'TEST AND ITERATE',
        title: 'TEST AND ITERATE',
        desc: 'Real-world field usability observation at Metro Piola station, UI interaction refinements, and a 4-phase rollout roadmap.',
        substeps: [
          'Field-Based Simulation',
          'Metro Piola Live Testing',
          'Flow Optimization',
          'UI Interaction Refinements',
          '4-Phase Rollout Roadmap',
          'Business Model Canvas'
        ]
      }
    ];

    const cx = 440;
    const rx = 225; // circular disc radius X
    const ry = 62;  // circular disc radius Y (isometric projection)
    const t = 34;   // thicker discs as requested (34px)
    const startY = 510;
    const gap = 70;

    const slabsSvg = timelineSteps.map((s, i) => {
      const y = startY - i * gap;
      const isGlowing = !!s.isClickable; // All discs with links (02, 03, 06) glow just like level 06
      // Front cylindrical wall arc
      const wallD = `M ${cx - rx} ${y} A ${rx} ${ry} 0 0 0 ${cx + rx} ${y} L ${cx + rx} ${y + t} A ${rx} ${ry} 0 0 1 ${cx - rx} ${y + t} Z`;

      return `
        <g class="mia-slab-group ${isGlowing ? 'is-design-level is-clickable-level' : ''}" data-step-index="${i}" data-anchor="${s.targetAnchor || ''}" id="mia-slab-${i}" role="button" tabindex="0" aria-label="${s.title}">
          <g class="mia-slab-wave-inner">
            <!-- Cylindrical front wall (thick solid beveled edge) -->
            <path d="${wallD}" fill="${isGlowing ? 'url(#wallGradDesign)' : 'url(#wallGrad)'}" stroke="${isGlowing ? '#FF6B4A' : 'rgba(255,255,255,0.36)'}" stroke-width="${isGlowing ? '2.0' : '1.4'}" stroke-linejoin="round" class="mia-slab-wall" />
            
            <!-- Top elliptical surface (100% solid matte surface) -->
            <ellipse cx="${cx}" cy="${y}" rx="${rx}" ry="${ry}" fill="${isGlowing ? 'url(#topGradDesign)' : 'url(#topGrad)'}" stroke="${isGlowing ? '#FF6B4A' : 'rgba(255,255,255,0.46)'}" stroke-width="${isGlowing ? '2.4' : '1.6'}" class="mia-slab-top" />
            
            <!-- ONLY NUMBER AT THE CENTER OF FRONT RIM (01, 02, 03...) as requested -->
            <text x="${cx}" y="${y + ry + t * 0.65}" text-anchor="middle" font-family="var(--font-sans)" font-size="14" font-weight="800" fill="${isGlowing ? '#ffffff' : '#ffffff'}" letter-spacing="0.1em" class="mia-slab-num-text">${s.num}</text>
          </g>
          
          ${isGlowing ? `
            <!-- Floating Hover Callout Beside Clickable Blocks (placed on the LEFT so it does not overlap the side flyout) -->
            <g class="mia-design-hover-tag">
              <path d="M ${cx - rx} ${y} L ${cx - rx - 24} ${y}" stroke="#FF6B4A" stroke-width="1.2" stroke-dasharray="3,3" />
              <rect x="${cx - rx - 24 - 156}" y="${y - 17}" width="156" height="34" rx="17" fill="#20110c" stroke="#FF6B4A" stroke-width="1.2" />
              <text x="${cx - rx - 24 - 78}" y="${y + 4}" text-anchor="middle" font-family="var(--font-sans)" font-size="9" font-weight="800" fill="#FF9A7B" letter-spacing="0.06em">CLICK TO EXPLORE ↓</text>
            </g>
          ` : ''}
        </g>
      `;
    }).join('');

    const verticalTimelineHtml = `
      <div class="mia-vertical-timeline-wrap">
        
        <!-- Centered 3D Isometric Stack of 7 Matte Black Plexiglass Slabs (Bottom -> Top) -->
        <div class="mia-stack-3d-wrap">
          <svg class="mia-isometric-svg" viewBox="0 0 880 660" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <!-- Solid Opaque Gradients for Circular Slabs (100% Solid, No Transparency) -->
              <linearGradient id="topGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#32333b" stop-opacity="1" />
                <stop offset="100%" stop-color="#1e1f24" stop-opacity="1" />
              </linearGradient>
              <!-- Solid Warm Orange Tinted Opaque Disc for Design/Clickable Levels -->
              <linearGradient id="topGradDesign" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#4a251b" stop-opacity="1" />
                <stop offset="100%" stop-color="#24130e" stop-opacity="1" />
              </linearGradient>
              <!-- Solid Front Cylindrical Wall -->
              <linearGradient id="wallGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stop-color="#24252c" stop-opacity="1" />
                <stop offset="100%" stop-color="#141518" stop-opacity="1" />
              </linearGradient>
              <!-- Solid Front Cylindrical Wall for Clickable Levels -->
              <linearGradient id="wallGradDesign" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stop-color="#381b14" stop-opacity="1" />
                <stop offset="100%" stop-color="#1c0d0a" stop-opacity="1" />
              </linearGradient>
            </defs>
            
            ${slabsSvg}
          </svg>
        </div>

        <!-- Floating Side Flyout Details (Appears ONLY on hover) -->
        <aside class="mia-timeline-side-flyout" id="mia-timeline-side-flyout" aria-hidden="true">
          <div class="mia-flyout-card" id="mia-flyout-card">
            <div class="mia-flyout-header">
              <span class="mia-flyout-num" id="mia-flyout-num">06</span>
              <span class="mia-flyout-phase" id="mia-flyout-phase">DESIGN</span>
            </div>
            <h3 class="mia-flyout-title" id="mia-flyout-title">APPLICATION &amp; UI DESIGN</h3>
            <p class="mia-flyout-desc" id="mia-flyout-desc"></p>
            <div class="mia-flyout-substeps" id="mia-flyout-substeps"></div>
          </div>
        </aside>

      </div>
    `;

    const userFlowScreens = [
      {
        num: '01 / 05',
        title: 'Route Details',
        src: 'assets/mia/mia-screen-1.png',
        tag: '01. ROUTE DETAILS · MULTI-MODAL OVERVIEW'
      },
      {
        num: '02 / 05',
        title: 'Select Option',
        src: 'assets/mia/mia-screen-2.png',
        tag: '02. SELECT OPTION · LAST-MILE CONNECTIVITY'
      },
      {
        num: '03 / 05',
        title: 'Confirmed Route',
        src: 'assets/mia/mia-screen-3.png',
        tag: '03. CONFIRMED ROUTE · INTEGRATED CARPOOLING'
      },
      {
        num: '04 / 05',
        title: 'Carpooling Role',
        src: 'assets/mia/mia-screen-4.png',
        tag: '04. CARPOOLING · PASSENGER / DRIVER ROLE'
      },
      {
        num: '05 / 05',
        title: 'Carpooling Setup',
        src: 'assets/mia/mia-screen-5.png',
        tag: '05. CARPOOLING SETUP · VERIFICATION & START'
      }
    ];

    const screensHtml = userFlowScreens.map((sc) => `
      <div class="mia-userflow-phone-card zoomable-visual" data-src="${sc.src}" data-tag="${sc.tag}" data-dark="true">
        <img src="${sc.src}" alt="${sc.title}" class="mia-userflow-screen-img" />
        <div class="mia-userflow-screen-meta">
          <span class="mia-userflow-screen-num">${sc.num}</span>
          <div class="mia-userflow-screen-title">${sc.title}</div>
        </div>
      </div>
    `).join('');

    caseStudyRoot.innerHTML = `
      <div class="mia-custom-wrap mia-page-wrap">

        <!-- 1. UNIFIED EDITORIAL HERO SECTION -->
        ${renderEditorialProjectHero(data, 'mia')}

        <!-- BENTO CONTEXT CARDS -->
        <div class="mia-bento-grid" id="proj-case-content">
          <div class="mia-bento-card">
            <h3 class="mia-bento-title">THE CHALLENGE</h3>
            <p class="mia-bento-text">${data.challenge}</p>
          </div>
          <div class="mia-bento-card">
            <h3 class="mia-bento-title">STRATEGY &amp; VALUE</h3>
            <p class="mia-bento-text">${data.value}</p>
          </div>
        </div>

        <!-- 2. SERVICE OFFERING (IMAGE 1 MIDDLE) -->
        <section class="mia-offering-section">
          <div class="mia-sec-header right">
            <h2 class="mia-sec-title">service offering</h2>
            <p class="mia-sec-desc">5 integrated multi-modal offerings connecting suburban territories with seamless digital and physical touchpoints.</p>
          </div>

          <div class="mia-offering-layout">
            <div class="mia-offering-render-col">
              <div class="mia-offering-phone-wrap zoomable-visual" data-src="assets/mia/mia-phone-render-official.png" data-tag="MIA PHONE MOCKUP" data-dark="true">
                <img src="assets/mia/mia-phone-render-official.png" alt="MIA Mobile App Mockup" class="mia-offering-phone-img" />
              </div>
            </div>

            <div class="mia-offering-pills-col">
              ${pillsHtml}
            </div>
          </div>
        </section>

        <!-- 3. PROCESS TIMELINE (IMAGE 1 BOTTOM) -->
        <section class="mia-timeline-section" id="mia-timeline-section">
          <div class="mia-sec-header center">
            <h2 class="mia-sec-title">process timeline</h2>
            <p class="mia-sec-desc">Vertical 3D design process stack: from foundational territory research at the base to validated output at the top.</p>
          </div>

          <!-- Hint pill placed BEFORE the column of discs as requested -->
          <div class="mia-timeline-hint-box" id="mia-timeline-hint">
            <span class="mia-timeline-read-badge"><span class="mia-read-arrow">↑</span> READ BOTTOM TO TOP</span>
            <span class="mia-timeline-hint-divider" aria-hidden="true">|</span>
            <span class="mia-timeline-hint-dot"></span>
            <span id="mia-timeline-hint-text">Click the levels <strong style="color: #FF6B4A;">highlighted in orange</strong> to explore deliverables below</span>
          </div>

          ${verticalTimelineHtml}
        </section>

        <!-- 4. DELIVERABLES / OUTPUTS CONTAINER (HIDDEN UNTIL TIMELINE DISC CLICKED) -->
        <div class="mia-outputs-container" id="mia-outputs-container" aria-hidden="true">

          <!-- Group 06: Application & UI Design (Wireframes, Logo/Palette, Example User Flow) -->
          <div class="mia-deliverable-group" id="mia-deliverable-06" data-step="06">
            <!-- Part 1: Wireframes -->
            <section class="mia-output-block" id="mia-wireframes-anchor">
              <div class="mia-sec-header left">
                <h2 class="mia-sec-title">wireframes</h2>
                <p class="mia-sec-desc">Complete systemic screen architecture and navigational hierarchy linking 45+ wireframe states across multi-modal routing, fallback logic, and safety protocols.</p>
              </div>

              <div class="mia-wf-diagram-card zoomable-visual" data-src="assets/mia/wireframes-flow.png" data-tag="WIREFRAMES FLOW" data-dark="true">
                <img src="assets/mia/wireframes-flow.png" alt="Wireframes Flow Diagram" class="mia-wf-diagram-img" />
                <span class="mia-wf-diagram-caption">WIREFRAMES FLOW</span>
              </div>
            </section>

            <!-- Part 2: Logo and Palette -->
            <section class="mia-output-block">
              <div class="mia-sec-header right">
                <h2 class="mia-sec-title">logo and palette</h2>
                <p class="mia-sec-desc">An informal visual moodboard bringing together the core color palette, app icon explorations, and graphic details that set MIA's vibrant and friendly mood.</p>
              </div>

              <div class="mia-logo-palette-box zoomable-visual" data-src="assets/mia/mia-logo-palette-board.png" data-tag="MIA · VISUAL MOOD &amp; PALETTE" data-dark="true">
                <img src="assets/mia/mia-logo-palette-board.png" alt="MIA Visual Moodboard with App Icons and Color Palette" class="mia-brand-palette-img" />
              </div>
            </section>

            <!-- Part 3: Example User Flow -->
            <section class="mia-output-block">
              <div class="mia-userflow-header-row">
                <div class="mia-sec-header left" style="margin-bottom: 0;">
                  <h2 class="mia-sec-title">example user flow</h2>
                  <p class="mia-sec-desc">Key mobile journey: route selection, last-mile carpooling integration, role confirmation, and live travel companion escort.</p>
                </div>
                <div class="mia-userflow-nav-buttons">
                  <button type="button" class="mia-userflow-nav-btn" id="mia-flow-prev" aria-label="Previous screens">←</button>
                  <button type="button" class="mia-userflow-nav-btn" id="mia-flow-next" aria-label="Next screens">→</button>
                </div>
              </div>

              <div class="mia-userflow-strip-wrap">
                <div class="mia-userflow-scroll-track" id="mia-userflow-track" tabindex="0" role="region" aria-label="MIA Mobile App Complete User Flow">
                  <div class="mia-userflow-strip-item zoomable-visual" data-src="assets/mia/mia-userflow-strip.png" data-tag="MIA COMPLETE USER FLOW · 11 SCREENS" data-dark="true">
                    <img src="assets/mia/mia-userflow-strip.png" alt="MIA Mobile App Complete User Flow - 11 Screens" class="mia-userflow-panoramic-img" />
                  </div>
                </div>
              </div>
            </section>

            <div class="mia-return-timeline-row">
              <button type="button" class="mia-return-timeline-btn" data-return-timeline aria-label="Return to Process Timeline">
                <span class="mia-return-arrow">↑</span>
                <span>Back to Process Timeline</span>
              </button>
            </div>
          </div>

          <!-- Group 03: Map the System (Current Stakeholders + MIA Governance Blueprint) -->
          <div class="mia-deliverable-group" id="mia-deliverable-03" data-step="03">
            <section class="mia-output-block" id="mia-stakeholder-anchor">
              <div class="mia-sec-header right">
                <h2 class="mia-sec-title">stakeholder ecosystem</h2>
                <p class="mia-sec-desc">Mapping existing mobility operators across Milan, Common, and Monza, alongside the multi-stakeholder governance blueprint for the new MIA service.</p>
              </div>

              <div class="mia-stakeholder-tabs-container">
                <div class="mia-stakeholder-tabs-bar" role="tablist">
                  <button type="button" class="mia-stakeholder-tab-btn is-active" data-stakeholder="current" role="tab" aria-selected="true">
                    <span class="mia-stakeholder-tab-num">01</span>
                    <span class="mia-stakeholder-tab-name">Current Mobility Ecosystem (As-Is Operators)</span>
                  </button>
                  <button type="button" class="mia-stakeholder-tab-btn" data-stakeholder="new" role="tab" aria-selected="false">
                    <span class="mia-stakeholder-tab-num">02</span>
                    <span class="mia-stakeholder-tab-name">MIA Service Governance Map (To-Be Ecosystem)</span>
                  </button>
                </div>

                <!-- Tab 01: Current Stakeholders (Vertically Scrollable) -->
                <div class="mia-stakeholder-content-panel is-active" id="stakeholder-panel-current">
                  <div class="mia-stakeholder-box-wrap">
                    <div class="mia-stakeholder-scroll-window" tabindex="0" role="region" aria-label="Current Mobility Ecosystem Matrix">
                      <div class="zoomable-visual" data-src="assets/mia/current-stakeholders.png" data-tag="CURRENT MOBILITY OPERATORS · MILAN / COMMON / MONZA" data-dark="true">
                        <img src="assets/mia/current-stakeholders.png" alt="Current Mobility Stakeholders - Milan, Common, Monza" class="mia-stakeholder-scroll-img" loading="lazy" />
                      </div>
                    </div>
                    <div class="mia-stakeholder-bar-footer">
                      <span class="mia-stakeholder-scroll-hint">Scroll top to bottom or click to enlarge ↗</span>
                      <span class="mia-wf-diagram-caption" style="margin-top:0;">CURRENT MOBILITY ECOSYSTEM · MILAN, COMMON &amp; MONZA OPERATORS</span>
                    </div>
                  </div>
                </div>

                <!-- Tab 02: New Service Stakeholder Map -->
                <div class="mia-stakeholder-content-panel" id="stakeholder-panel-new">
                  <div class="mia-wf-diagram-card zoomable-visual" data-src="assets/mia/stakeholder-map.png" data-tag="MIA GOVERNANCE STAKEHOLDER MAP · TERRITORIAL ECOSYSTEM" data-dark="true">
                    <img src="assets/mia/stakeholder-map.png" alt="MIA Stakeholder Map and Territorial Governance Ecosystem" class="mia-stakeholder-diagram-img" />
                    <span class="mia-wf-diagram-caption">MIA SERVICE GOVERNANCE · MULTI-STAKEHOLDER ECOSYSTEM BLUEPRINT</span>
                  </div>
                </div>
              </div>
            </section>

            <div class="mia-return-timeline-row">
              <button type="button" class="mia-return-timeline-btn" data-return-timeline aria-label="Return to Process Timeline">
                <span class="mia-return-arrow">↑</span>
                <span>Back to Process Timeline</span>
              </button>
            </div>
          </div>

          <!-- Group 05: Service Architecture & To-Be User Journeys -->
          <div class="mia-deliverable-group" id="mia-deliverable-05" data-step="05">
            <!-- Part 1: Service User Journeys -->
            <section class="mia-output-block" id="mia-journeys-anchor">
              <div class="mia-sec-header left">
                <h2 class="mia-sec-title">service user journeys</h2>
                <p class="mia-sec-desc">To-be multimodal user journeys enabled by the MIA service ecosystem: personalized routing, reassurance fallback logic, and last-mile coordination for 3 commuter archetypes.</p>
              </div>

              <div class="mia-journeys-tabs-container">
                <div class="mia-journeys-tabs-bar" role="tablist">
                  <button type="button" class="mia-journey-tab-btn is-active" data-journey="luca" role="tab" aria-selected="true">
                    <span class="mia-journey-tab-num">01</span>
                    <span class="mia-journey-tab-name">Luca, 24 · Strategic Car Owner</span>
                  </button>
                  <button type="button" class="mia-journey-tab-btn" data-journey="maria" role="tab" aria-selected="false">
                    <span class="mia-journey-tab-num">02</span>
                    <span class="mia-journey-tab-name">Maria, 52 · Safety-Oriented with Fallback</span>
                  </button>
                  <button type="button" class="mia-journey-tab-btn" data-journey="giulia" role="tab" aria-selected="false">
                    <span class="mia-journey-tab-num">03</span>
                    <span class="mia-journey-tab-name">Giulia, 21 · Cost-Sensitive Student</span>
                  </button>
                </div>

                <!-- Journey 01: Luca -->
                <div class="mia-journey-content-panel is-active" id="journey-panel-luca">
                  <div class="mia-wf-diagram-card zoomable-visual" data-src="assets/mia/journey-luca.png" data-tag="SERVICE USER JOURNEY · LUCA (STRATEGIC CAR OWNER)" data-dark="true">
                    <img src="assets/mia/journey-luca.png" alt="Service User Journey Map - Luca, Strategic Car Owner" class="mia-journey-map-img" />
                    <span class="mia-wf-diagram-caption">LUCA, 24 · MAAS LAST-MILE EXPERIENCE</span>
                  </div>
                </div>

                <!-- Journey 02: Maria -->
                <div class="mia-journey-content-panel" id="journey-panel-maria">
                  <div class="mia-wf-diagram-card zoomable-visual" data-src="assets/mia/journey-maria.png" data-tag="SERVICE USER JOURNEY · MARIA (SAFETY-ORIENTED)" data-dark="true">
                    <img src="assets/mia/journey-maria.png" alt="Service User Journey Map - Maria, Safety-Oriented User" class="mia-journey-map-img" />
                    <span class="mia-wf-diagram-caption">MARIA, 52 · RELIABILITY &amp; SAFETY WITH FALLBACK LOGIC</span>
                  </div>
                </div>

                <!-- Journey 03: Giulia -->
                <div class="mia-journey-content-panel" id="journey-panel-giulia">
                  <div class="mia-wf-diagram-card zoomable-visual" data-src="assets/mia/journey-giulia.png" data-tag="SERVICE USER JOURNEY · GIULIA (COST-SENSITIVE)" data-dark="true">
                    <img src="assets/mia/journey-giulia.png" alt="Service User Journey Map - Giulia, Cost-Sensitive Student" class="mia-journey-map-img" />
                    <span class="mia-wf-diagram-caption">GIULIA, 21 · COLLECTIVE LAST-MILE &amp; SAFETY SUPPORT</span>
                  </div>
                </div>
              </div>
            </section>

            <!-- Part 2: MaaS Logic Prioritization Algorithm Flow Diagram (Vertically Scrollable) -->
            <section class="mia-output-block" id="mia-maaslogic-anchor" style="margin-top: 56px;">
              <div class="mia-sec-header right">
                <h2 class="mia-sec-title">maas logic &amp; prioritization algorithm</h2>
                <p class="mia-sec-desc">Conceptual flow diagram of MIA's recommendation engine: processing user feedback, implicit travel data, and operational signals across 5 sequential layers.</p>
              </div>

              <div class="mia-maaslogic-box-wrap">
                <div class="mia-maaslogic-scroll-window" tabindex="0" role="region" aria-label="MaaS Logic Prioritization Flow Diagram">
                  <div class="zoomable-visual" data-src="assets/mia/maas-logic.png" data-tag="MAAS LOGIC · 5-LAYER PRIORITIZATION &amp; LEARNING LOOP ALGORITHM" data-dark="true">
                    <img src="assets/mia/maas-logic.png" alt="MaaS Logic Conceptual Flow Diagram" class="mia-maaslogic-scroll-img" loading="lazy" />
                  </div>
                </div>
                <div class="mia-maaslogic-bar-footer">
                  <span class="mia-maaslogic-scroll-hint">Scroll top to bottom or click to enlarge ↗</span>
                  <span class="mia-wf-diagram-caption" style="margin-top:0;">MAAS LOGIC · 5-LAYER PRIORITIZATION &amp; LEARNING LOOP</span>
                </div>
              </div>
            </section>

            <div class="mia-return-timeline-row">
              <button type="button" class="mia-return-timeline-btn" data-return-timeline aria-label="Return to Process Timeline">
                <span class="mia-return-arrow">↑</span>
                <span>Back to Process Timeline</span>
              </button>
            </div>
          </div>

          <!-- Group 02: Understand the User (As-Is Journey Map + Personas + Final Insights) -->
          <div class="mia-deliverable-group" id="mia-deliverable-02" data-step="02">
            <!-- Part 1: As-Is Baseline Customer Journey Map -->
            <section class="mia-output-block" id="mia-as-is-journey-anchor">
              <div class="mia-sec-header left">
                <h2 class="mia-sec-title">as-is customer journey map</h2>
                <p class="mia-sec-desc">Baseline peri-urban mobility experience: analyzing user actions, thoughts, emotional dips, critical pain points, and systemic opportunities across 6 travel stages.</p>
              </div>

              <div class="mia-wf-diagram-card zoomable-visual" data-src="assets/mia/periurban-as-is-journey.png" data-tag="PERI-URBAN MILAN/BRIANZA · AS-IS CUSTOMER JOURNEY MAP" data-dark="true">
                <img src="assets/mia/periurban-as-is-journey.png" alt="Peri-Urban Milan/Brianza Customer Journey Map (As-Is Baseline)" class="mia-journey-map-img" loading="lazy" />
                <span class="mia-wf-diagram-caption">PERI-URBAN MILAN / BRIANZA · AS-IS CUSTOMER JOURNEY MAP</span>
              </div>
            </section>

            <!-- Part 2: Archetype Personas (Interactive Tabs, Scaled Down) -->
            <section class="mia-output-block" id="mia-personas-anchor" style="margin-top: 56px;">
              <div class="mia-sec-header right">
                <h2 class="mia-sec-title">commuter personas</h2>
                <p class="mia-sec-desc">3 commuter archetypes derived from quantitative surveys and field research across Monza-Brianza: mapping age, mobility resources, constraints, and safety perception.</p>
              </div>

              <div class="mia-personas-tabs-container">
                <div class="mia-personas-tabs-bar" role="tablist">
                  <button type="button" class="mia-persona-tab-btn is-active" data-persona="maria" role="tab" aria-selected="true">
                    <span class="mia-persona-tab-num">01</span>
                    <span class="mia-persona-tab-name">Maria, 52 · Risk-Averse &amp; Reassurance</span>
                  </button>
                  <button type="button" class="mia-persona-tab-btn" data-persona="giulia" role="tab" aria-selected="false">
                    <span class="mia-persona-tab-num">02</span>
                    <span class="mia-persona-tab-name">Giulia, 21 · Cost-Sensitive Student</span>
                  </button>
                  <button type="button" class="mia-persona-tab-btn" data-persona="luca" role="tab" aria-selected="false">
                    <span class="mia-persona-tab-num">03</span>
                    <span class="mia-persona-tab-name">Luca, 24 · Pragmatic Car Owner</span>
                  </button>
                </div>

                <!-- Persona 01: Maria -->
                <div class="mia-persona-content-panel is-active" id="persona-panel-maria">
                  <div class="mia-persona-card-wrap">
                    <div class="mia-wf-diagram-card zoomable-visual" data-src="assets/mia/persona-maria.png" data-tag="COMMUTER PERSONA · MARIA (AGE 52)" data-dark="true">
                      <img src="assets/mia/persona-maria.png" alt="Commuter Persona - Maria, Age 52" class="mia-persona-large-img" />
                      <span class="mia-wf-diagram-caption">MARIA, 52 · LOW-DENSITY MONZA-BRIANZA COMMUTER</span>
                    </div>
                  </div>
                </div>

                <!-- Persona 02: Giulia -->
                <div class="mia-persona-content-panel" id="persona-panel-giulia">
                  <div class="mia-persona-card-wrap">
                    <div class="mia-wf-diagram-card zoomable-visual" data-src="assets/mia/persona-giulia.png" data-tag="COMMUTER PERSONA · GIULIA (AGE 21)" data-dark="true">
                      <img src="assets/mia/persona-giulia.png" alt="Commuter Persona - Giulia, Age 21" class="mia-persona-large-img" />
                      <span class="mia-wf-diagram-caption">GIULIA, 21 · UNIVERSITY STUDENT IN BRIANZA</span>
                    </div>
                  </div>
                </div>

                <!-- Persona 03: Luca -->
                <div class="mia-persona-content-panel" id="persona-panel-luca">
                  <div class="mia-persona-card-wrap">
                    <div class="mia-wf-diagram-card zoomable-visual" data-src="assets/mia/persona-luca.png" data-tag="COMMUTER PERSONA · LUCA (AGE 24)" data-dark="true">
                      <img src="assets/mia/persona-luca.png" alt="Commuter Persona - Luca, Age 24" class="mia-persona-large-img" />
                      <span class="mia-wf-diagram-caption">LUCA, 24 · PERI-URBAN STRATEGIC CAR OWNER</span>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            <!-- Part 3: Final Research Insights (Reduced 50%) -->
            <section class="mia-output-block" id="mia-insights-anchor" style="margin-top: 56px;">
              <div class="mia-sec-header left">
                <h2 class="mia-sec-title">final research insights</h2>
                <p class="mia-sec-desc">4 strategic pillars synthesizing commuter behaviors: framing mobility as emotional uncertainty, the last mile as a tipping point, safety as a trust driver, and behavioral friction reduction.</p>
              </div>

              <div class="mia-insights-box-wrap">
                <div class="mia-wf-diagram-card zoomable-visual" data-src="assets/mia/final-insights.png" data-tag="FINAL RESEARCH INSIGHTS · 4 STRATEGIC PILLARS" data-dark="true">
                  <img src="assets/mia/final-insights.png" alt="Final Research Insights - 4 Strategic Pillars" class="mia-insights-img" loading="lazy" />
                  <span class="mia-wf-diagram-caption">FINAL RESEARCH INSIGHTS · 4 STRATEGIC MOBILITY LEVERS</span>
                </div>
              </div>
            </section>

            <div class="mia-return-timeline-row">
              <button type="button" class="mia-return-timeline-btn" data-return-timeline aria-label="Return to Process Timeline">
                <span class="mia-return-arrow">↑</span>
                <span>Back to Process Timeline</span>
              </button>
            </div>
          </div>

        </div>

        </div>

        <!-- FOOTER NAVIGATION -->
        <div class="bh-footer-nav">
          <button type="button" class="bh-footer-btn" id="mia-footer-prev-btn">
            <span class="bh-footer-arrow">←</span>
            <span>Previous: ${PROJECTS[prevId].title}</span>
          </button>
          <button type="button" class="bh-footer-btn" id="mia-footer-next-btn">
            <span>Next: ${PROJECTS[nextId].title}</span>
            <span class="bh-footer-arrow">→</span>
          </button>
        </div>

      </div>
    `;

    // Setup MIA interactive listeners
    // 1. Offering Pills: Hover and Click expansion
    const pills = caseStudyRoot.querySelectorAll('.mia-offering-pill');
    pills.forEach((pill) => {
      pill.addEventListener('mouseenter', () => {
        pills.forEach((p) => { if (p !== pill) p.classList.remove('is-active'); });
        pill.classList.add('is-active');
      });
      pill.addEventListener('mouseleave', () => {
        pill.classList.remove('is-active');
      });
      pill.addEventListener('click', (e) => {
        e.stopPropagation();
        pill.classList.toggle('is-active');
      });
    });

    // 2. Vertical 3D Isometric Timeline Interactions (Details appear on side ONLY on hover)
    const sideFlyout = document.getElementById('mia-timeline-side-flyout');
    const flyoutCard = document.getElementById('mia-flyout-card');
    const flyoutNum = document.getElementById('mia-flyout-num');
    const flyoutPhase = document.getElementById('mia-flyout-phase');
    const flyoutTitle = document.getElementById('mia-flyout-title');
    const flyoutDesc = document.getElementById('mia-flyout-desc');
    const flyoutSubsteps = document.getElementById('mia-flyout-substeps');

    function showFlyoutForStep(idx) {
      const step = timelineSteps[idx];
      if (!step) return;

      const isGlowing = !!step.isClickable;
      if (flyoutCard) {
        if (isGlowing) flyoutCard.classList.add('is-design-active');
        else flyoutCard.classList.remove('is-design-active');
      }

      if (flyoutNum) flyoutNum.textContent = step.num;
      if (flyoutPhase) flyoutPhase.textContent = step.phase;
      if (flyoutTitle) flyoutTitle.textContent = step.title;
      if (flyoutDesc) flyoutDesc.textContent = step.desc;

      if (flyoutSubsteps) {
        flyoutSubsteps.innerHTML = step.substeps.map((sub) => `
          <div class="mia-flyout-item">
            <span class="mia-flyout-dot"></span>
            <span>${sub}</span>
          </div>
        `).join('');
      }

      if (sideFlyout) {
        sideFlyout.classList.add('is-visible');
        sideFlyout.setAttribute('aria-hidden', 'false');
      }
    }

    function hideFlyout() {
      if (sideFlyout) {
        sideFlyout.classList.remove('is-visible');
        sideFlyout.setAttribute('aria-hidden', 'true');
      }
    }

    // 2.5 Deliverables Dynamic Activation System (Hidden until disc clicked)
    const outputsContainer = document.getElementById('mia-outputs-container');
    const deliverableGroups = caseStudyRoot.querySelectorAll('.mia-deliverable-group');
    const timelineHint = document.getElementById('mia-timeline-hint');

    function dismissHint() {
      if (timelineHint) {
        timelineHint.classList.add('is-dismissed');
      }
    }

    function activateDeliverable(stepNum) {
      if (!outputsContainer) return;

      // Dismiss the hint permanently once user interacts
      dismissHint();

      // 1. Reveal outputs container
      outputsContainer.classList.add('is-open');
      outputsContainer.setAttribute('aria-hidden', 'false');

      // 2. Set active deliverable group
      deliverableGroups.forEach((group) => {
        if (group.dataset.step === stepNum) {
          group.classList.add('is-active');
        } else {
          group.classList.remove('is-active');
        }
      });

      // 3. Smooth scroll down to the target deliverable
      setTimeout(() => {
        const scrollTarget = document.getElementById(`mia-deliverable-${stepNum}`) || outputsContainer;
        if (scrollTarget) {
          scrollTarget.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 60);
    }

    if (timelineHint) {
      timelineHint.addEventListener('click', () => {
        activateDeliverable('06');
      });
    }

    const slabs = caseStudyRoot.querySelectorAll('.mia-slab-group');
    slabs.forEach((slab) => {
      const idx = parseInt(slab.dataset.stepIndex, 10);
      const step = timelineSteps[idx];
      slab.addEventListener('mouseenter', () => {
        showFlyoutForStep(idx);
      });
      slab.addEventListener('mouseleave', () => {
        hideFlyout();
      });
      slab.addEventListener('click', () => {
        dismissHint();
        if (step && step.isClickable) {
          activateDeliverable(step.num);
        } else {
          showFlyoutForStep(idx);
        }
      });
    });

    // 3. User Flow Carousel scroll buttons
    const flowTrack = document.getElementById('mia-userflow-track');
    const flowPrev = document.getElementById('mia-flow-prev');
    const flowNext = document.getElementById('mia-flow-next');

    if (flowTrack && flowPrev && flowNext) {
      flowPrev.addEventListener('click', () => {
        flowTrack.scrollBy({ left: -480, behavior: 'smooth' });
      });
      flowNext.addEventListener('click', () => {
        flowTrack.scrollBy({ left: 480, behavior: 'smooth' });
      });

      // Mouse drag-to-scroll
      let isDown = false;
      let startX, scrollLeft;
      flowTrack.addEventListener('mousedown', (e) => {
        isDown = true;
        startX = e.pageX - flowTrack.offsetLeft;
        scrollLeft = flowTrack.scrollLeft;
      });
      window.addEventListener('mouseup', () => {
        isDown = false;
      });
      flowTrack.addEventListener('mousemove', (e) => {
        if (!isDown) return;
        e.preventDefault();
        const x = e.pageX - flowTrack.offsetLeft;
        const walk = (x - startX) * 1.5;
        flowTrack.scrollLeft = scrollLeft - walk;
      });
    }

    // 4. User Journey Tabs Switching
    const journeyTabs = caseStudyRoot.querySelectorAll('.mia-journey-tab-btn');
    const journeyPanels = caseStudyRoot.querySelectorAll('.mia-journey-content-panel');

    journeyTabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        const jId = tab.dataset.journey;
        journeyTabs.forEach((t) => {
          t.classList.remove('is-active');
          t.setAttribute('aria-selected', 'false');
        });
        journeyPanels.forEach((p) => p.classList.remove('is-active'));

        tab.classList.add('is-active');
        tab.setAttribute('aria-selected', 'true');
        const targetPanel = document.getElementById(`journey-panel-${jId}`);
        if (targetPanel) targetPanel.classList.add('is-active');
      });
    });

    // 4.1 Personas Tabs Switching
    const personaTabs = caseStudyRoot.querySelectorAll('.mia-persona-tab-btn');
    const personaPanels = caseStudyRoot.querySelectorAll('.mia-persona-content-panel');

    personaTabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        const pId = tab.dataset.persona;
        personaTabs.forEach((t) => {
          t.classList.remove('is-active');
          t.setAttribute('aria-selected', 'false');
        });
        personaPanels.forEach((p) => p.classList.remove('is-active'));

        tab.classList.add('is-active');
        tab.setAttribute('aria-selected', 'true');
        const targetPanel = document.getElementById(`persona-panel-${pId}`);
        if (targetPanel) targetPanel.classList.add('is-active');
      });
    });

    // 4.2 Stakeholder Tabs Switching
    const stakeholderTabs = caseStudyRoot.querySelectorAll('.mia-stakeholder-tab-btn');
    const stakeholderPanels = caseStudyRoot.querySelectorAll('.mia-stakeholder-content-panel');

    stakeholderTabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        const sId = tab.dataset.stakeholder;
        stakeholderTabs.forEach((t) => {
          t.classList.remove('is-active');
          t.setAttribute('aria-selected', 'false');
        });
        stakeholderPanels.forEach((p) => p.classList.remove('is-active'));

        tab.classList.add('is-active');
        tab.setAttribute('aria-selected', 'true');
        const targetPanel = document.getElementById(`stakeholder-panel-${sId}`);
        if (targetPanel) targetPanel.classList.add('is-active');
      });
    });

    // 5. Return to Timeline button handlers
    const returnBtns = caseStudyRoot.querySelectorAll('[data-return-timeline]');
    returnBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const timelineEl = document.getElementById('mia-timeline-section');
        if (timelineEl) {
          timelineEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });

    // 6. Zoomable visuals (Lightboxes)
    const zoomables = caseStudyRoot.querySelectorAll('.zoomable-visual');
    zoomables.forEach((el) => {
      el.addEventListener('click', (e) => {
        e.stopPropagation();
        const src = el.dataset.src || (el.querySelector('img') && el.querySelector('img').src);
        const tag = el.dataset.tag || 'DIAGRAM';
        const isDark = el.dataset.dark === 'true';
        if (src) openLightbox(src, tag, isDark);
      });
    });

    // 5. Footer navigation
    const footerPrev = document.getElementById('mia-footer-prev-btn');
    const footerNext = document.getElementById('mia-footer-next-btn');
    const footerIndex = document.getElementById('mia-footer-index-btn');

    if (footerPrev) footerPrev.addEventListener('click', () => openProjectPage(prevId));
    if (footerNext) footerNext.addEventListener('click', () => openProjectPage(nextId));
    if (footerIndex) footerIndex.addEventListener('click', closeProjectPage);

    // Hero CTA button smooth scroll
    const miaCtaBtn = caseStudyRoot.querySelector('.proj-hero-cta-btn[href="#proj-case-content"]');
    if (miaCtaBtn) {
      miaCtaBtn.addEventListener('click', (e) => {
        e.preventDefault();
        const target = document.getElementById('proj-case-content');
        if (target && projectPage) {
          const pageRect = projectPage.getBoundingClientRect();
          const targetRect = target.getBoundingClientRect();
          projectPage.scrollTo({
            top: projectPage.scrollTop + (targetRect.top - pageRect.top) - 30,
            behavior: 'smooth'
          });
        }
      });
    }

    // Open project overlay page
    projectPage.classList.add('is-open');
    projectPage.setAttribute('aria-hidden', 'false');
    projectPage.scrollTo({ top: 0, behavior: 'instant' });

    requestAnimationFrame(() => {
      setupScrollReveal();
    });
  }

  // =========================================================================
  // CURÌ CUSTOM UX/UI-CENTERED CASE STUDY
  // (1. Hero + Challenge/Value -> 2. Service Offering -> 3. Two Vertical Halves:
  //  Women in STEM vs Companies -> 4. Common Website Touchpoints & Key Schemas)
  // =========================================================================
  function renderCuriCustomPage(data, prevId, nextId) {
    const offeringsList = [
      {
        num: '01',
        title: 'Bias-Free AI Profile Matching',
        category: 'Core Offering · Women & Companies',
        desc: 'AI engine matching STEM graduates and inclusive employers via weighted parameters, without profile photos.',
        does: 'Computes transparent match scores and surfaces high-potential alternative profiles.',
        replaces: 'Unconscious visual bias, gendered job filters, and manual screening.'
      },
      {
        num: '02',
        title: 'Career Prep & 1-on-1 Mock Interviews',
        category: 'Primary Offering · For Women in STEM',
        desc: 'Personalized skill-gap roadmaps and 1-on-1 mock interviews with career consultants before company selection.',
        does: 'Builds interview readiness and bridges partial compatibility gaps.',
        replaces: 'The 60% confidence gap and 30% impostor syndrome in STEM graduates.'
      },
      {
        num: '03',
        title: '"Scelte" Podcast & Awareness Hub',
        category: 'Secondary Offering · For Women in STEM',
        desc: 'Open media hub with Valore D featuring the "Scelte" podcast, STEM role models, and networking events.',
        does: 'Delivers accessible awareness on workplace bias, equal pay, and career paths.',
        replaces: 'Rigid mandatory courses and lack of visible women STEM role models.'
      },
      {
        num: '04',
        title: 'Ambassador Mentorship & Follow-Up',
        category: 'Secondary Offering · For Women in STEM',
        desc: 'Direct peer mentorship from women placed via Curì, plus 3-month post-hire integration surveys.',
        does: 'Offers insider company culture checks and tracks real workplace retention.',
        replaces: 'Blind applications to unverified workplaces and post-hire isolation.'
      },
      {
        num: '05',
        title: 'Valore D DE&I Audit & Public Rating',
        category: 'Primary & Secondary · For STEM Companies',
        desc: 'Corporate bias training, semi-annual DE&I audits, and a public transparency ranking across 5 KPIs.',
        does: 'Certifies and benchmarks real corporate inclusivity and gender balance.',
        replaces: 'Self-declared DE&I badges and superficial pinkwashing.'
      }
    ];

    const pillsHtml = offeringsList.map((off, idx) => `
      <div class="mia-offering-pill" data-pill="${idx}">
        <div class="mia-pill-top-row">
          <span class="mia-pill-title">${off.num} _ ${off.title}</span>
          <span class="mia-pill-badge-expand" aria-hidden="true">+</span>
        </div>
        <div class="mia-pill-drawer">
          <span class="mia-pill-category">${off.category}</span>
          <p class="mia-pill-desc">${off.desc}</p>
          <div class="mia-pill-bullets">
            <div class="mia-pill-bullet-item">
              <span class="mia-pill-bullet-label">Core capability:</span>
              <span>${off.does}</span>
            </div>
            <div class="mia-pill-bullet-item">
              <span class="mia-pill-bullet-label">What it replaces:</span>
              <span>${off.replaces}</span>
            </div>
          </div>
        </div>
      </div>
    `).join('');

    const applicantScreens = [
      {
        num: '01',
        shortLabel: 'Sign up',
        title: 'Candidate Sign Up & Onboarding',
        src: 'assets/curi/app-screen-1.png',
        tag: 'APPLICANT FLOW 01 · CANDIDATE SIGN UP (WOMEN IN STEM)',
        desc: '100% free candidate portal in soft lavender with clear GDPR and privacy onboarding.'
      },
      {
        num: '02',
        shortLabel: 'Curriculum',
        title: 'Bias-Free Curriculum & Personal Pitch',
        src: 'assets/curi/app-screen-2.png',
        tag: 'APPLICANT FLOW 02 · BIAS-FREE CURRICULUM & PROFILE SETUP',
        desc: 'Photo-free profile builder capturing Education, Hard/Soft Skills, Languages, Work Mode, and Pitch.'
      },
      {
        num: '03',
        shortLabel: 'Matching',
        title: 'AI Job Matching & Improvement Path',
        src: 'assets/curi/app-screen-3.png',
        tag: 'APPLICANT FLOW 03 · AI JOB MATCHING & SKILL IMPROVEMENT SUGGESTIONS',
        desc: 'Shows compatibility scores (90%, 71%, 65%) plus targeted skill-gap courses for dream employers.'
      },
      {
        num: '04',
        shortLabel: 'Company check',
        title: 'Company Profile & DE&I Transparency',
        src: 'assets/curi/app-screen-4.png',
        tag: 'APPLICANT FLOW 04 · COMPANY PROFILE & DE&I INCLUSIVITY CHECK',
        desc: 'Displays verified employee ratings on Interview Difficulty (2.8/5) and Inclusivity Perception (4.5/5).'
      },
      {
        num: '05',
        shortLabel: 'HR Chat',
        title: 'Direct HR Chat & Interview Support',
        src: 'assets/curi/app-screen-5.png',
        tag: 'APPLICANT FLOW 05 · DIRECT HR MESSAGING & INTERVIEW COORDINATION',
        desc: 'Direct messaging channel to align with HR managers and book 1-on-1 mock interviews.'
      },
      {
        num: '06',
        shortLabel: 'Feedback',
        title: 'Post-Interview & Workplace Feedback',
        src: 'assets/curi/app-screen-6.png',
        tag: 'APPLICANT FLOW 06 · CONTINUOUS FEEDBACK COLLECTION',
        desc: '4-part survey after interviews and every 3 months post-hire to update company DE&I scores.'
      }
    ];

    const companyScreens = [
      {
        num: '01',
        shortLabel: 'Sign up',
        title: 'Corporate Sign Up & B2B Portal',
        src: 'assets/curi/comp-screen-1.png',
        tag: 'COMPANY FLOW 01 · CORPORATE SIGN UP (HR MANAGERS)',
        desc: 'Dedicated B2B onboarding portal for STEM employers after initial Valore D alignment.'
      },
      {
        num: '02',
        shortLabel: 'Company profile',
        title: 'Company Profile & Talent Dashboard',
        src: 'assets/curi/comp-screen-2.png',
        tag: 'COMPANY FLOW 02 · CORPORATE PROFILE & SAVED CANDIDATES DASHBOARD',
        desc: 'Central hub to manage corporate DE&I commitments, open roles, and saved candidates.'
      },
      {
        num: '03',
        shortLabel: 'Job position',
        title: 'Weighted Parameter Job Configurator',
        src: 'assets/curi/comp-screen-3.png',
        tag: 'COMPANY FLOW 03 · WEIGHTED JOB POSITION CONFIGURATOR',
        desc: 'Co-designed role builder where HR weights objective criteria instead of writing biased job ads.'
      },
      {
        num: '04',
        shortLabel: 'Job completed',
        title: 'Published Role & Active Criteria Tags',
        src: 'assets/curi/comp-screen-4.png',
        tag: 'COMPANY FLOW 04 · COMPLETED JOB POSITION & PARAMETER TAGS',
        desc: 'Consolidated view of a published STEM position with active parameter weights ready for matching.'
      },
      {
        num: '05',
        shortLabel: 'Matchings',
        title: 'Ranked Matches & Alternative Pool',
        src: 'assets/curi/comp-screen-5.png',
        tag: 'COMPANY FLOW 05 · RANKED CANDIDATE MATCHES & ALTERNATIVE PROFILES',
        desc: 'Lists top matches (90%, 82%, 70%) alongside high-potential alternative candidates.'
      },
      {
        num: '06',
        shortLabel: 'Plan interview',
        title: 'Candidate Chat & Interview Scheduler',
        src: 'assets/curi/comp-screen-6.png',
        tag: 'COMPANY FLOW 06 · DIRECT CANDIDATE CHAT & INTERVIEW SCHEDULER',
        desc: 'Integrated chat enabling HR teams to contact matched candidates and schedule interviews.'
      }
    ];

    const commonTouchpoints = [
      {
        num: '01',
        title: 'Homepage',
        subtitle: 'Showcase of the service',
        src: 'assets/curi/tp-1-homepage.png',
        tag: 'PUBLIC TOUCHPOINT 01 · SHOWCASE OF THE SERVICE · HOMEPAGE',
        desc: 'The homepage serves as the first point of interaction, clearly stating Curì’s mission to close the gender gap in STEM. Its intuitive layout presents platform offerings and key results to build transparency and user confidence.'
      },
      {
        num: '02',
        title: 'About Us & DE&I Value',
        subtitle: '4 Inclusion Pillars',
        src: 'assets/curi/tp-2-aboutus.png',
        tag: 'PUBLIC TOUCHPOINT 02 · ABOUT US & WHY DIVERSITY MATTERS',
        desc: 'Highlights the 4 proven benefits of diverse teams: Innovation, Performance, Reputation, Efficiency.'
      },
      {
        num: '03',
        title: 'DE&I Ranking 2024',
        subtitle: 'Valore D Leaderboard',
        src: 'assets/curi/tp-3-ranking.png',
        tag: 'PUBLIC TOUCHPOINT 03 · DE&I COMMITTED COMPANIES RANKING 2024',
        desc: 'Public corporate leaderboard scored across 5 audited diversity, retention, and pay-equity KPIs.'
      },
      {
        num: '04',
        title: 'Awareness & "Scelte"',
        subtitle: 'Podcast & Events',
        src: 'assets/curi/tp-4-awareness.png',
        tag: 'PUBLIC TOUCHPOINT 04 · AWARENESS HUB, PODCAST SCELTE & STEM EVENTS',
        desc: 'Features the "Scelte" podcast, gender-bias articles, and national STEM career events.'
      },
      {
        num: '05',
        title: 'Ambassadors Team',
        subtitle: 'Peer Community',
        src: 'assets/curi/tp-5-ambassadors.png',
        tag: 'PUBLIC TOUCHPOINT 05 · AMBASSADORS TEAM & PEER MENTORSHIP',
        desc: 'Connects applicants with women previously hired through Curì for candid peer mentorship.'
      }
    ];

    const keySchemas = [
      {
        badge: 'SCHEMA 01 · OFFERING ARCHITECTURE',
        title: 'Service Offering Map',
        desc: 'Complete hierarchy of Primary and Secondary offerings tailored for Women in STEM and STEM Companies.',
        src: 'assets/curi/offering-map.png',
        tag: 'CURÌ SERVICE OFFERING MAP · MAIN & SECONDARY OFFERINGS'
      },
      {
        badge: 'SCHEMA 02 · STAKEHOLDER NETWORK',
        title: 'Service Ecosystem Map',
        desc: 'Maps Internal, External, and Peripheral actors connecting women STEM talent, employers, and Valore D.',
        src: 'assets/curi/ecosystem-map.png',
        tag: 'CURÌ SERVICE ECOSYSTEM MAP · STAKEHOLDER NETWORK'
      },
      {
        badge: 'SCHEMA 03 · SYSTEM ORCHESTRATION',
        title: 'End-to-End Service Blueprint',
        desc: 'Maps Frontstage, Backstage AI, and Valore D processes before, during, and after matching.',
        src: 'assets/curi/service-blueprint.png',
        tag: 'SYSTEM SCHEMA 03 · CURÌ END-TO-END SERVICE BLUEPRINT'
      },
      {
        badge: 'SCHEMA 04 · MARKET POSITIONING',
        title: 'Competitive Benchmark Matrix',
        desc: 'Positions Curì as Italy\'s only platform uniting active AI matching, free candidate access, and DE&I audits.',
        src: 'assets/curi/benchmark-analysis.png',
        tag: 'SYSTEM SCHEMA 04 · COMPETITIVE BENCHMARK ANALYSIS'
      }
    ];

    const renderScreenColumn = (sideKey, sideOverline, sideTitle, screens, fullFlowSrc, fullFlowTag) => {
      const first = screens[0];
      const stepPillsHtml = screens.map((sc, i) => `
        <button type="button" class="curi-step-pill ${i === 0 ? 'is-active' : ''}" data-side="${sideKey}" data-index="${i}">
          ${sc.shortLabel}
        </button>
      `).join('');

      return `
        <div class="curi-vertical-half is-${sideKey}" id="curi-half-${sideKey}">
          <!-- Minimal Editorial Header -->
          <div class="curi-half-header">
            <div class="curi-half-badge-row">
              <div class="curi-half-title-stack">
                <span class="curi-half-overline">${sideOverline}</span>
                <h3 class="curi-half-title">${sideTitle}</h3>
              </div>
              <button type="button" class="curi-full-sheet-btn zoomable-visual" data-src="${fullFlowSrc}" data-tag="${fullFlowTag}">
                <span>Full 6-Screen Sheet</span>
                <span>↗</span>
              </button>
            </div>
          </div>

          <!-- Interactive 6-Step Selector Bar -->
          <div class="curi-step-pills-bar" role="tablist" aria-label="${sideTitle} UX Steps">
            ${stepPillsHtml}
          </div>

          <!-- Active Spotlight Screen Card -->
          <div class="curi-spotlight-card">
            <div class="curi-spotlight-visual zoomable-visual" id="curi-spotlight-visual-${sideKey}" data-src="${first.src}" data-tag="${first.tag}">
              <img src="${first.src}" alt="${first.title}" class="curi-spotlight-img" id="curi-spotlight-img-${sideKey}" />
              <span class="curi-zoom-pill-hint">Click to enlarge ↗</span>
            </div>
            <div class="curi-spotlight-info">
              <div class="curi-spotlight-title-row">
                <span class="curi-spotlight-step-num" id="curi-spotlight-num-${sideKey}">STEP ${first.num} / 06</span>
                <h4 class="curi-spotlight-title" id="curi-spotlight-title-${sideKey}">${first.title}</h4>
              </div>
              <p class="curi-spotlight-desc" id="curi-spotlight-desc-${sideKey}">${first.desc}</p>
            </div>
          </div>
        </div>
      `;
    };

    const leftHalfHtml = renderScreenColumn(
      'women',
      '01 _ CANDIDATE SIDE',
      'for women in stem',
      applicantScreens,
      'assets/curi/flow-applicants.png',
      'FOR WOMEN IN STEM · COMPLETE 6-SCREEN UX/UI INTERACTION FLOW'
    );

    const rightHalfHtml = renderScreenColumn(
      'companies',
      '02 _ COMPANY SIDE',
      'for stem companies',
      companyScreens,
      'assets/curi/flow-companies.png',
      'FOR STEM COMPANIES · COMPLETE 6-SCREEN UX/UI INTERACTION FLOW'
    );

    const commonTouchpointsHtml = commonTouchpoints.map((tp) => `
      <article class="curi-tp-card zoomable-visual" data-src="${tp.src}" data-tag="${tp.tag}">
        <div class="curi-tp-card-top">
          <span class="curi-tp-num">${tp.num}</span>
          <span class="curi-tp-zoom-icon">↗</span>
        </div>
        <div class="curi-tp-preview-wrap">
          <img src="${tp.src}" alt="${tp.title}" class="curi-tp-preview-img" loading="lazy" />
        </div>
        <div class="curi-tp-body">
          <span class="curi-tp-subtitle">${tp.subtitle}</span>
          <h3 class="curi-tp-title">${tp.title}</h3>
          <p class="curi-tp-desc">${tp.desc}</p>
        </div>
      </article>
    `).join('');

    const schemasHtml = keySchemas.map((sc) => `
      <article class="curi-schema-card zoomable-visual" data-src="${sc.src}" data-tag="${sc.tag}">
        <div class="curi-schema-img-box">
          <img src="${sc.src}" alt="${sc.title}" class="curi-schema-img" loading="lazy" />
          <span class="curi-schema-zoom-tag">CLICK TO ZOOM ↗</span>
        </div>
        <div class="curi-schema-content">
          <span class="curi-schema-badge">${sc.badge}</span>
          <h3 class="curi-schema-title">${sc.title}</h3>
          <p class="curi-schema-desc">${sc.desc}</p>
        </div>
      </article>
    `).join('');

    caseStudyRoot.innerHTML = `
      <div class="mia-custom-wrap curi-custom-wrap">

        <!-- 1. UNIFIED EDITORIAL HERO SECTION (WITH CURÌ LOGO) -->
        ${renderEditorialProjectHero(data, 'curi')}

        <!-- BENTO CONTEXT CARDS: THE CHALLENGE & STRATEGY & VALUE -->
        <div class="mia-bento-grid" id="proj-case-content">
          <div class="mia-bento-card">
            <h3 class="mia-bento-title">THE CHALLENGE</h3>
            <p class="mia-bento-text">${data.challenge}</p>
          </div>
          <div class="mia-bento-card">
            <h3 class="mia-bento-title">STRATEGY &amp; VALUE</h3>
            <p class="mia-bento-text">${data.value}</p>
          </div>
        </div>

        <!-- 2. SERVICE OFFERING: MACBOOK RENDER + 5 EXPANDABLE PILLS, FOLLOWED BY OPENABLE MAPS & PILL ALGORITHMIC FLOW -->
        <section class="mia-offering-section curi-offering-section">
          <div class="mia-sec-header right">
            <h2 class="mia-sec-title">service offering</h2>
            <p class="mia-sec-desc">5 dual-sided offerings connecting STEM women and inclusive employers with Valore D.</p>
          </div>

          <!-- Top Row: Main Computer Mockup on Left + 5 Offering Pills on Right -->
          <div class="mia-offering-layout curi-offering-top-layout">
            <div class="mia-offering-render-col curi-offering-macbook-col">
              <div class="curi-offering-macbook-wrap zoomable-visual" data-src="assets/curi/website-macbook.png" data-tag="CURÌ PLATFORM · MAIN DESKTOP TOUCHPOINT" data-dark="true">
                <img src="assets/curi/website-macbook.png" alt="Curì Platform on MacBook Pro" class="curi-offering-macbook-img" />
              </div>
            </div>

            <div class="mia-offering-pills-col">
              ${pillsHtml}
            </div>
          </div>
        </section>

        <!-- 3. TWO VERTICAL HALVES: DEDICATED UX/UI FOR WOMEN IN STEM vs. STEM COMPANIES -->
        <section class="curi-dual-ux-section" id="curi-dual-ux-section">
          <div class="mia-sec-header center">
            <h2 class="mia-sec-title">dual-sided ux/ui experience</h2>
            <p class="mia-sec-desc" style="margin: 0 auto; max-width: 780px;">Portal for women on the left and a weighted recruitment dashboard for companies on the right.</p>
          </div>

          <div class="curi-vertical-split-grid">
            ${leftHalfHtml}
            ${rightHalfHtml}
          </div>
        </section>

        <!-- 4. CURÌ AI MATCHING · ALGORITHMIC FLOW -->
        <section class="curi-algo-flow-section" id="curi-algo-flow-section">
          <!-- Connected Algorithmic Flow Schema (No Icons, Single Continuous Path, Interactive Step Insights) -->
          <div class="curi-hs-algo-box">
            <div class="curi-hs-header-grid">
              <h3 class="curi-hs-main-title">Curì AI Matching<br>Algorithmic Flow</h3>
              <p class="curi-hs-main-desc" id="curi-hs-dynamic-desc">The matching algorithm for Curì involves eight sequential stages. Point at any step along the path to read a brief insight.</p>
            </div>

            <div class="curi-hs-serpentine">
              <!-- SINGLE CONTINUOUS SERPENTINE PATH LINE (UNBROKEN FROM START TO END) -->
              <div class="curi-hs-continuous-track" aria-hidden="true">
                <div class="curi-hs-track-line is-line-1"></div>
                <div class="curi-hs-track-arc is-arc-right"></div>
                <div class="curi-hs-track-line is-line-2"></div>
                <div class="curi-hs-track-arc is-arc-left"></div>
                <div class="curi-hs-track-line is-line-3">
                  <svg class="curi-hs-track-end-arrow" viewBox="0 0 12 12" fill="none">
                    <polyline points="3,1.5 9.5,6 3,10.5" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/>
                  </svg>
                </div>
              </div>

              <!-- ROW 1: LEFT TO RIGHT (STAGES 1, 2, 3) -->
              <div class="curi-hs-row is-row-1">
                <!-- Stage 1 -->
                <div class="curi-hs-stage" tabindex="0" data-step="STEP 01 · INPUT DATA" data-insight="Collects photo-free candidate profiles (education, hard/soft skills, languages, preferences) and company role requirements.">
                  <span class="curi-hs-pill">Input Data</span>
                  <div class="curi-hs-step-popover" role="tooltip">
                    <span class="curi-hs-popover-num">STEP 01 · INPUT DATA</span>
                    <p class="curi-hs-popover-text">Collects photo-free candidate profiles (education, hard/soft skills, languages, preferences) and company role requirements.</p>
                  </div>
                </div>

                <!-- Stage 2 -->
                <div class="curi-hs-stage" tabindex="0" data-step="STEP 02 · NORMALIZE CRITERIA" data-insight="Standardizes education levels, technical skills, languages, and work-mode preferences into comparable objective metrics.">
                  <span class="curi-hs-pill">Normalize Criteria</span>
                  <div class="curi-hs-step-popover" role="tooltip">
                    <span class="curi-hs-popover-num">STEP 02 · NORMALIZE CRITERIA</span>
                    <p class="curi-hs-popover-text">Standardizes education levels, technical skills, languages, and work-mode preferences into comparable objective metrics.</p>
                  </div>
                </div>

                <!-- Stage 3 -->
                <div class="curi-hs-stage" tabindex="0" data-step="STEP 03 · ASSIGN WEIGHTS" data-insight="Companies assign priority weights to each criterion instead of publishing biased text job descriptions.">
                  <span class="curi-hs-pill">Assign Weights</span>
                  <div class="curi-hs-step-popover" role="tooltip">
                    <span class="curi-hs-popover-num">STEP 03 · ASSIGN WEIGHTS</span>
                    <p class="curi-hs-popover-text">Companies assign priority weights to each criterion instead of publishing biased text job descriptions.</p>
                  </div>
                </div>
              </div>

              <!-- ROW 2: RIGHT TO LEFT (EMPTY COL 1 + STAGE 5 + STAGE 4) -->
              <div class="curi-hs-row is-row-2">
                <div class="curi-hs-spacer-cell" aria-hidden="true"></div>

                <!-- Col 2: Stage 5 (Flowing Right to Left <-) -->
                <div class="curi-hs-stage" tabindex="0" data-step="STEP 05 · RANK CANDIDATES" data-insight="Orders candidates by compatibility percentage for each open role and highlights high-potential alternative profiles.">
                  <span class="curi-hs-pill">Rank Candidates</span>
                  <div class="curi-hs-step-popover" role="tooltip">
                    <span class="curi-hs-popover-num">STEP 05 · RANK CANDIDATES</span>
                    <p class="curi-hs-popover-text">Orders candidates by compatibility percentage for each open role and highlights high-potential alternative profiles.</p>
                  </div>
                </div>

                <!-- Col 3: Stage 4 (Flowing Right to Left <-) -->
                <div class="curi-hs-stage" tabindex="0" data-step="STEP 04 · WEIGHTED SCORES" data-insight="Computes weighted compatibility scores across all candidates and open STEM positions.">
                  <span class="curi-hs-pill">Weighted Scores</span>
                  <div class="curi-hs-step-popover" role="tooltip">
                    <span class="curi-hs-popover-num">STEP 04 · WEIGHTED SCORES</span>
                    <p class="curi-hs-popover-text">Computes weighted compatibility scores across all candidates and open STEM positions.</p>
                  </div>
                </div>
              </div>

              <!-- ROW 3: LEFT TO RIGHT (STAGES 6, 7, 8) -->
              <div class="curi-hs-row is-row-3">
                <!-- Stage 6 -->
                <div class="curi-hs-stage" tabindex="0" data-step="STEP 06 · MATCH ASSIGNMENT" data-insight="Pairs top-ranked candidates with matching STEM employers based on mutual compatibility thresholds.">
                  <span class="curi-hs-pill">Match Assignment</span>
                  <div class="curi-hs-step-popover" role="tooltip">
                    <span class="curi-hs-popover-num">STEP 06 · MATCH ASSIGNMENT</span>
                    <p class="curi-hs-popover-text">Pairs top-ranked candidates with matching STEM employers based on mutual compatibility thresholds.</p>
                  </div>
                </div>

                <!-- Stage 7 -->
                <div class="curi-hs-stage" tabindex="0" data-step="STEP 07 · RESOLVE CONFLICTS" data-insight="Iteratively resolves overlapping match assignments using each candidate's preferred employer ranking.">
                  <span class="curi-hs-pill">Resolve Conflicts</span>
                  <div class="curi-hs-step-popover" role="tooltip">
                    <span class="curi-hs-popover-num">STEP 07 · RESOLVE CONFLICTS</span>
                    <p class="curi-hs-popover-text">Iteratively resolves overlapping match assignments using each candidate's preferred employer ranking.</p>
                  </div>
                </div>

                <!-- Stage 8 -->
                <div class="curi-hs-stage" tabindex="0" data-step="STEP 08 · FINAL MATCHES" data-insight="Delivers verified matches to both workspaces, unlocking direct HR chat and personalized skill-gap suggestions.">
                  <span class="curi-hs-pill">Final Matches</span>
                  <div class="curi-hs-step-popover" role="tooltip">
                    <span class="curi-hs-popover-num">STEP 08 · FINAL MATCHES</span>
                    <p class="curi-hs-popover-text">Delivers verified matches to both workspaces, unlocking direct HR chat and personalized skill-gap suggestions.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <!-- 5. SERVICE TOUCHPOINT · WEBSITE AS A KEY TOUCHPOINT -->
        <section class="curi-common-tp-section" id="curi-common-tp-section">
          <div class="mia-sec-header left">
            <h2 class="mia-sec-title">website as a key touchpoint</h2>
            <p class="mia-sec-desc">Service Touchpoint 06 · Digital platform connecting women in STEM and DEI-committed companies.</p>
          </div>

          <div class="curi-touchpoint-intro-card">
            <div class="curi-touchpoint-intro-text">
              <p>Curì’s website serves as the core service touchpoint, connecting women in STEM with DEI-committed employers. It features dedicated personal spaces for applicants and HR managers, intuitive candidate matchmaking, audited corporate DEI rankings, and an ambassador community.</p>
            </div>
            <div class="curi-touchpoint-cta-row">
              <a href="${data.externalLink.url}" target="_blank" rel="noopener" class="curi-prototype-link-pill">
                <span>Interactive Figma prototype</span>
                <span class="curi-prototype-arrow">↗</span>
              </a>
            </div>
          </div>

          <!-- 5-Column Interactive Public Pages Cards -->
          <div class="curi-common-tp-grid">
            ${commonTouchpointsHtml}
          </div>
        </section>

        <!-- 6. SERVICE & SYSTEM TOOLS (OFFERING MAP, ECOSYSTEM MAP, BLUEPRINT, BENCHMARK) -->
        <section class="curi-schemas-section">
          <div class="mia-sec-header right">
            <h2 class="mia-sec-title">service &amp; system tools</h2>
            <p class="mia-sec-desc">Key architectural maps: Service Offering Map, Stakeholder Ecosystem Map, End-to-End Service Blueprint, and Competitive Benchmark.</p>
          </div>

          <div class="curi-schemas-grid">
            ${schemasHtml}
          </div>
        </section>

        <!-- FOOTER NAVIGATION (ONLY LEFT AND RIGHT BUTTONS) -->
        <div class="bh-footer-nav">
          <button type="button" class="bh-footer-btn" id="curi-footer-prev-btn">
            <span class="bh-footer-arrow">←</span>
            <span>Previous: ${PROJECTS[prevId].title}</span>
          </button>
          <button type="button" class="bh-footer-btn" id="curi-footer-next-btn">
            <span>Next: ${PROJECTS[nextId].title}</span>
            <span class="bh-footer-arrow">→</span>
          </button>
        </div>

      </div>
    `;

    // 1. Offering Pills: Hover and Click expansion (same as MIA)
    const pills = caseStudyRoot.querySelectorAll('.mia-offering-pill');
    pills.forEach((pill) => {
      pill.addEventListener('mouseenter', () => {
        pills.forEach((p) => { if (p !== pill) p.classList.remove('is-active'); });
        pill.classList.add('is-active');
      });
      pill.addEventListener('mouseleave', () => {
        pill.classList.remove('is-active');
      });
      pill.addEventListener('click', (e) => {
        e.stopPropagation();
        pill.classList.toggle('is-active');
      });
    });

    // 1b. Algorithmic Flow Steps: Sequential loop pulse that freezes on hover and resumes on leave
    const sortedAlgoStages = Array.from(caseStudyRoot.querySelectorAll('.curi-algo-flow-section .curi-hs-stage')).sort((a, b) => {
      const getNum = (el) => {
        const match = (el.getAttribute('data-step') || '').match(/\d+/);
        return match ? parseInt(match[0], 10) : 0;
      };
      return getNum(a) - getNum(b);
    });

    let currentPulseIndex = 0;
    let pulseTimer = null;
    let isUserHovering = false;

    function setPulseStep(index) {
      sortedAlgoStages.forEach((s, i) => {
        if (i === index) {
          s.classList.add('is-pulse-active');
        } else {
          s.classList.remove('is-pulse-active');
        }
      });
    }

    function advancePulseLoop() {
      if (isUserHovering || sortedAlgoStages.length === 0) return;
      if (!document.body.contains(caseStudyRoot)) {
        if (pulseTimer) clearInterval(pulseTimer);
        return;
      }
      currentPulseIndex = (currentPulseIndex + 1) % sortedAlgoStages.length;
      setPulseStep(currentPulseIndex);
    }

    if (sortedAlgoStages.length > 0) {
      setPulseStep(currentPulseIndex);
      if (pulseTimer) clearInterval(pulseTimer);
      pulseTimer = setInterval(advancePulseLoop, 750);

      sortedAlgoStages.forEach((stage, index) => {
        const activate = () => {
          isUserHovering = true;
          currentPulseIndex = index;
          setPulseStep(index);
          sortedAlgoStages.forEach((s) => s.classList.remove('is-active'));
          stage.classList.add('is-active');
        };

        const deactivate = () => {
          stage.classList.remove('is-active');
          isUserHovering = false;
        };

        stage.addEventListener('mouseenter', activate);
        stage.addEventListener('focus', activate);
        stage.addEventListener('mouseleave', deactivate);
        stage.addEventListener('blur', deactivate);
      });
    }

    // 2. Interactive Dual Vertical Halves (Women vs Companies screen switcher)
    const screenDataBySide = {
      women: applicantScreens,
      companies: companyScreens
    };

    function setActiveSideScreen(side, index) {
      const list = screenDataBySide[side];
      if (!list || !list[index]) return;
      const item = list[index];

      const visualEl = document.getElementById(`curi-spotlight-visual-${side}`);
      const imgEl = document.getElementById(`curi-spotlight-img-${side}`);
      const numEl = document.getElementById(`curi-spotlight-num-${side}`);
      const titleEl = document.getElementById(`curi-spotlight-title-${side}`);
      const descEl = document.getElementById(`curi-spotlight-desc-${side}`);

      if (visualEl) {
        visualEl.dataset.src = item.src;
        visualEl.dataset.tag = item.tag;
      }
      if (imgEl) {
        imgEl.src = item.src;
        imgEl.alt = item.title;
      }
      if (numEl) numEl.textContent = `STEP ${item.num} / 06`;
      if (titleEl) titleEl.textContent = item.title;
      if (descEl) descEl.textContent = item.desc;

      caseStudyRoot.querySelectorAll(`.curi-step-pill[data-side="${side}"]`).forEach((btn, idx) => {
        btn.classList.toggle('is-active', idx === index);
      });
      caseStudyRoot.querySelectorAll(`.curi-thumb-card[data-side="${side}"]`).forEach((card, idx) => {
        card.classList.toggle('is-active', idx === index);
      });
    }

    caseStudyRoot.querySelectorAll('.curi-step-pill').forEach((btn) => {
      const side = btn.dataset.side;
      const idx = parseInt(btn.dataset.index, 10);
      btn.addEventListener('click', () => setActiveSideScreen(side, idx));
      btn.addEventListener('mouseenter', () => setActiveSideScreen(side, idx));
    });

    caseStudyRoot.querySelectorAll('.curi-thumb-card').forEach((card) => {
      const side = card.dataset.side;
      const idx = parseInt(card.dataset.index, 10);
      card.addEventListener('mouseenter', () => setActiveSideScreen(side, idx));
      card.addEventListener('click', () => {
        setActiveSideScreen(side, idx);
        const item = screenDataBySide[side] && screenDataBySide[side][idx];
        if (item) openLightbox(item.src, item.tag, false);
      });
    });

    // 3. Zoomable visuals (Lightboxes)
    const zoomables = caseStudyRoot.querySelectorAll('.zoomable-visual');
    zoomables.forEach((el) => {
      el.addEventListener('click', (e) => {
        e.stopPropagation();
        const src = el.dataset.src || (el.querySelector('img') && el.querySelector('img').src);
        const tag = el.dataset.tag || 'CURÌ VISUAL';
        const isDark = el.dataset.dark === 'true';
        if (src) openLightbox(src, tag, isDark);
      });
    });

    // 4. Footer navigation
    const footerPrev = document.getElementById('curi-footer-prev-btn');
    const footerNext = document.getElementById('curi-footer-next-btn');
    if (footerPrev) footerPrev.addEventListener('click', () => openProjectPage(prevId));
    if (footerNext) footerNext.addEventListener('click', () => openProjectPage(nextId));

    // 5. Hero CTA button smooth scroll
    const curiCtaBtn = caseStudyRoot.querySelector('.proj-hero-cta-btn[href="#proj-case-content"]');
    if (curiCtaBtn) {
      curiCtaBtn.addEventListener('click', (e) => {
        e.preventDefault();
        const target = document.getElementById('proj-case-content');
        if (target && projectPage) {
          const pageRect = projectPage.getBoundingClientRect();
          const targetRect = target.getBoundingClientRect();
          projectPage.scrollTo({
            top: projectPage.scrollTop + (targetRect.top - pageRect.top) - 30,
            behavior: 'smooth'
          });
        }
      });
    }

    // Open project overlay page
    projectPage.classList.add('is-open');
    projectPage.setAttribute('aria-hidden', 'false');
    projectPage.scrollTo({ top: 0, behavior: 'instant' });

    requestAnimationFrame(() => {
      setupScrollReveal();
    });
  }

  // =========================================================================
  // BIBOO CUSTOM CASE STUDY (SAME EDITORIAL SYSTEM AS MIA & CURÌ)
  // 1. Hero + Challenge/Value  2. Service Offering  3. How it works (5 steps)
  // 4. Physical & digital touchpoints  5. Startup economics (cash)
  // =========================================================================
  function renderBibooCustomPage(data, prevId, nextId) {
    const offeringsList = [
      {
        num: '01',
        title: 'Modular Smart Station',
        category: 'Core Offering · Physical Infrastructure',
        desc: 'Covered modular stations with individual secure bays, designed to scale from a single unit to a full urban hub.',
        does: 'Protects bicycles from theft and weather with lockable individual spots.',
        replaces: 'Open street racks exposed to theft and vandalism.'
      },
      {
        num: '02',
        title: 'Booking & QR Access App',
        category: 'Core Offering · Digital Service',
        desc: 'Mobile app to find nearby stations, reserve a spot, choose the parking time, pay and unlock via QR code.',
        does: 'Guarantees a free, safe spot before reaching the destination.',
        replaces: 'The daily uncertainty of finding safe parking in the city center.'
      },
      {
        num: '03',
        title: 'E-Bike Charging',
        category: 'Secondary Offering · Added Service',
        desc: 'Integrated charging points that recharge e-bike batteries during the parking session.',
        does: 'Turns parking time into useful charging time.',
        replaces: 'Carrying heavy batteries home or to the office.'
      },
      {
        num: '04',
        title: 'Decathlon Repair Station',
        category: 'Partnership · Complementary Service',
        desc: 'Co-branded self-service repair corner with tools and air pump, developed with Decathlon.',
        does: 'Offers quick fixes on site and strengthens the business model.',
        replaces: 'Detours to bike shops for small maintenance tasks.'
      }
    ];

    const pillsHtml = offeringsList.map((off, idx) => `
      <div class="mia-offering-pill" data-pill="${idx}">
        <div class="mia-pill-top-row">
          <span class="mia-pill-title">${off.num} _ ${off.title}</span>
          <span class="mia-pill-badge-expand" aria-hidden="true">+</span>
        </div>
        <div class="mia-pill-drawer">
          <span class="mia-pill-category">${off.category}</span>
          <p class="mia-pill-desc">${off.desc}</p>
          <div class="mia-pill-bullets">
            <div class="mia-pill-bullet-item">
              <span class="mia-pill-bullet-label">Core capability:</span>
              <span>${off.does}</span>
            </div>
            <div class="mia-pill-bullet-item">
              <span class="mia-pill-bullet-label">What it replaces:</span>
              <span>${off.replaces}</span>
            </div>
          </div>
        </div>
      </div>
    `).join('');

    const flowSteps = [
      {
        num: '01',
        title: 'Find',
        insight: 'Locate nearby stations with live bay occupancy and e-bike compatibility filters.',
        text: 'The user opens the app and views real-time bay availability across city stations. Clear visual indicators show total capacity, free bays, and active e-bike fast chargers.'
      },
      {
        num: '02',
        title: 'Book',
        insight: 'Reserve a guaranteed spot in advance and select your intended parking duration.',
        text: 'Select stay duration (from 1 to 4 hours) with automatic bay assignment. Toggle optional e-bike charging before locking in the booking via contactless in-app payment.'
      },
      {
        num: '03',
        title: 'Ride',
        insight: 'Navigate to the station knowing a reserved locked pod is waiting.',
        text: 'Integrated in-app navigation routes the cyclist directly to the station. A live countdown holds the reserved bay, preventing street-side parking uncertainty.'
      },
      {
        num: '04',
        title: 'Access',
        insight: 'Unlock the individual motorized canopy in under 2 seconds with dynamic QR code.',
        text: 'Scan the station bay QR code or hold the smartphone nearby to unlock the designated individual pod. The canopy lifts automatically, illuminating the interior.'
      },
      {
        num: '05',
        title: 'Park',
        insight: 'Lock the bicycle securely and tap into integrated Decathlon repair tools.',
        text: 'Wheel the bicycle into the internal wheel clamp, plug in e-bike charging if selected, and close the lid. Access the adjacent Decathlon totem for maintenance and pressure checks.'
      }
    ];

    const flowHtml = flowSteps.map((st) => `
      <div class="biboo-flow-stage" tabindex="0" data-step="STEP ${st.num} · ${st.title.toUpperCase()}" data-insight="${st.insight}">
        <span class="curi-hs-pill biboo-flow-pill">${st.title}</span>
        <div class="curi-hs-step-popover biboo-step-popover" role="tooltip">
          <span class="curi-hs-popover-num">STEP ${st.num} · ${st.title.toUpperCase()}</span>
          <p class="curi-hs-popover-insight">${st.insight}</p>
          <p class="curi-hs-popover-text">${st.text}</p>
        </div>
      </div>
    `).join('<span class="biboo-flow-arrow" aria-hidden="true"></span>');

    const cashCharts = [
      {
        src: 'assets/biboo/chart-performance.png',
        badge: 'Performance',
        title: 'Economic Performance',
        desc: 'Costs, revenues, net profit and cumulative cash flow: steady positive trajectory for net profit, with cumulative cash flow recovering initial investments after year three.',
        tag: 'BIBOO · ECONOMIC PERFORMANCE · 5 YEARS'
      },
      {
        src: 'assets/biboo/chart-investment.png',
        badge: 'Investment',
        title: 'Investment & Cost Allocation',
        desc: 'Five-year capital allocation across partner equity, marketing, media, public land occupation permits, and power infrastructure (initial investment of 275,000 euros).',
        tag: 'BIBOO · INVESTMENT & COST BREAKDOWN · 5 YEARS'
      }
    ];

    const swotCards = [
      {
        code: 'S',
        title: 'Strengths',
        items: [
          'Complete vehicle security and anti-theft protection',
          'Advance bay reservation via mobile app',
          'Promotes personal bicycle ownership and sustainability',
          'Integrated smart charging for e-bikes',
          'On-site air compressor and quick repair tool totem',
          'Distributed network across strategic urban transit nodes'
        ]
      },
      {
        code: 'W',
        title: 'Weaknesses',
        items: [
          'Limited number of spots per modular station unit',
          'Modular racks occupy sidewalk and street space',
          'Fixed physical street infrastructure in city center',
          'Initial installation and grid connection capital costs'
        ]
      },
      {
        code: 'O',
        title: 'Opportunities',
        items: [
          'First-of-its-kind secure bookable parking solution on the market',
          'Progressive network expansion into new bike-friendly cities',
          'Municipal green mobility incentives and zero-emission grants',
          'Commercial brand partnerships and co-sponsorships'
        ]
      },
      {
        code: 'T',
        title: 'Threats',
        items: [
          'User preference for dockless free-floating bikesharing services',
          'Identical service offered by companies that integrate rental fleets',
          'Complex bureaucracy and lengthy permits for public ground occupation'
        ]
      }
    ];

    const swotHtml = `
      <div class="biboo-swot-card">
        <div class="biboo-swot-top-bar">
          <span class="curi-schema-badge">Strategic Analysis</span>
          <h3 class="biboo-swot-title">S.W.O.T. ANALYSIS</h3>
          <p class="biboo-swot-desc">Strategic evaluation of the Biboo model: core strengths, urban constraints, scaling opportunities, and competitive market threats.</p>
        </div>
        <div class="biboo-swot-grid">
          ${swotCards.map((c) => `
            <div class="biboo-swot-col is-${c.code.toLowerCase()}">
              <div class="biboo-swot-header">
                <span class="biboo-swot-badge">${c.code}</span>
                <span class="biboo-swot-col-title">${c.title}</span>
              </div>
              <ul class="biboo-swot-list">
                ${c.items.map((it) => `<li>${it}</li>`).join('')}
              </ul>
            </div>
          `).join('')}
        </div>
      </div>
    `;

    const cashChartsHtml = cashCharts.map((c) => `
      <article class="curi-schema-card biboo-chart-card zoomable-visual" data-src="${c.src}" data-tag="${c.tag}" data-dark="true">
        <div class="curi-schema-img-box biboo-chart-img-box">
          <img src="${c.src}" alt="${c.title}" class="curi-schema-img" loading="lazy" />
          <span class="curi-schema-zoom-tag">CLICK TO ZOOM ↗</span>
        </div>
        <div class="curi-schema-content">
          <span class="curi-schema-badge">${c.badge}</span>
          <h3 class="curi-schema-title">${c.title}</h3>
          <p class="curi-schema-desc">${c.desc}</p>
        </div>
      </article>
    `).join('');

    const cashKpis = [
      { value: '275.000 €', label: 'initial required investment' },
      { value: 'Always > 0', label: 'net profit trend (utile netto)' },
      { value: 'Year 4+', label: 'cumulative cash flow turns positive' },
      { value: '~1.4M €', label: 'projected revenue in year 5' }
    ];

    const cashKpisHtml = cashKpis.map((k) => `
      <div class="biboo-kpi">
        <span class="biboo-kpi-value">${k.value}</span>
        <span class="biboo-kpi-label">${k.label}</span>
      </div>
    `).join('');

    const bibooAppScreens = [
      {
        num: '01',
        shortLabel: '01. Welcome',
        title: 'Onboarding & Fast Access',
        src: 'assets/biboo/app-screen-1.png',
        tag: 'BIBOO APP 01 · ONBOARDING & FAST ACCESS',
        desc: '"Your bike, safe in the city." Introduces the three core steps (Find, Book, Park) with one-tap login via Google or Apple ID.'
      },
      {
        num: '02',
        shortLabel: '02. Active QR',
        title: 'Active Pass & Booking History',
        src: 'assets/biboo/app-screen-2.png',
        tag: 'BIBOO APP 02 · ACTIVE BOOKING & QR UNLOCK',
        desc: 'Live card for the ongoing reservation at Duomo showing remaining parking time (2 h 54 min), instant QR unlock, and one-tap repeat for past stations.'
      },
      {
        num: '03',
        shortLabel: '03. Stations',
        title: 'Station Search & Live Availability',
        src: 'assets/biboo/app-screen-3.png',
        tag: 'BIBOO APP 03 · STATION LIST & FILTERS',
        desc: 'Real-time bay availability across Duomo (3/10), Cadorna (5/10), Centrale (4/10) and Garibaldi (3/10), filterable by All, E-bike charging, or Nearest.'
      },
      {
        num: '04',
        shortLabel: '04. Live Map',
        title: 'Interactive Map & Station Sheet',
        src: 'assets/biboo/app-screen-4.png',
        tag: 'BIBOO APP 04 · GEOLOCATED MAP & STATION PREVIEW',
        desc: 'Urban map with live occupancy pins and a bottom sheet for the selected station showing free spots, e-bike badge, and direct booking CTA.'
      },
      {
        num: '05',
        shortLabel: '05. Checkout',
        title: 'Duration, E-Bike & Instant Payment',
        src: 'assets/biboo/app-screen-5.png',
        tag: 'BIBOO APP 05 · DURATION, E-BIKE TOGGLE & CHECKOUT',
        desc: 'Select stay duration (1 h to 4 h), toggle e-bike battery charging at the bay, and pay via PayPal, Satispay, or Card to receive the unlock QR code.'
      }
    ];

    const appStepPillsHtml = bibooAppScreens.map((sc, i) => `
      <button type="button" class="curi-step-pill biboo-app-pill ${i === 0 ? 'is-active' : ''}" data-index="${i}">
        ${sc.shortLabel}
      </button>
    `).join('');

    const appPhonesRowHtml = bibooAppScreens.map((sc, i) => `
      <div class="biboo-phone-card ${i === 0 ? 'is-active' : ''}" data-index="${i}" tabindex="0">
        <div class="biboo-phone-frame">
          <img src="${sc.src}" alt="${sc.title}" class="biboo-phone-img" loading="lazy" />
          <span class="biboo-phone-zoom-badge">↗</span>
        </div>
        <span class="biboo-phone-caption">${sc.shortLabel}</span>
      </div>
    `).join('');

    caseStudyRoot.innerHTML = `
      <div class="mia-custom-wrap curi-custom-wrap biboo-custom-wrap">

        <!-- 1. UNIFIED EDITORIAL HERO SECTION -->
        ${renderEditorialProjectHero(data, 'biboo')}

        <!-- BENTO CONTEXT CARDS: THE CHALLENGE & STRATEGY & VALUE -->
        <div class="mia-bento-grid" id="proj-case-content">
          <div class="mia-bento-card">
            <h3 class="mia-bento-title">THE CHALLENGE</h3>
            <p class="mia-bento-text">${data.challenge}</p>
          </div>
          <div class="mia-bento-card">
            <h3 class="mia-bento-title">STRATEGY &amp; VALUE</h3>
            <p class="mia-bento-text">${data.value}</p>
          </div>
        </div>

        <!-- 2. SERVICE OFFERING: STATION RENDER + 4 EXPANDABLE PILLS -->
        <section class="mia-offering-section biboo-offering-section">
          <div class="mia-sec-header right">
            <h2 class="mia-sec-title">service offering</h2>
            <p class="mia-sec-desc">A physical station and a digital app working together as a single urban service.</p>
          </div>

          <div class="mia-offering-layout biboo-offering-top-layout">
            <div class="mia-offering-render-col biboo-offering-render-col">
              <div class="biboo-offering-render-wrap zoomable-visual" data-src="assets/biboo/station-phone-cutout.png" data-tag="BIBOO · PHYSICAL &amp; DIGITAL INTEGRATION · STATION + APP" data-dark="false">
                <img src="assets/biboo/station-phone-cutout.png" alt="Biboo modular station with bicycle and booking smartphone" class="biboo-offering-render-img" />
              </div>
            </div>
            <div class="mia-offering-pills-col">
              ${pillsHtml}
            </div>
          </div>
        </section>

        <!-- 3. HOW IT WORKS: 5-STEP SERVICE JOURNEY -->
        <section class="biboo-flow-section">
          <div class="curi-hs-algo-box biboo-flow-box">
            <div class="curi-hs-header-grid">
              <h3 class="curi-hs-main-title">How Biboo<br>works</h3>
              <p class="curi-hs-main-desc" id="biboo-hs-dynamic-desc">From the app to the station in five steps. Point at any step to read a brief insight.</p>
            </div>
            <div class="biboo-flow-row">
              ${flowHtml}
            </div>
          </div>
        </section>

        <!-- 4. PHYSICAL & DIGITAL TOUCHPOINTS -->
        <section class="curi-dual-ux-section biboo-tp-section">
          <div class="mia-sec-header center">
            <h2 class="mia-sec-title">physical &amp; digital touchpoints</h2>
            <p class="mia-sec-desc">The mobile booking app, the modular parking station, and the urban network expansion.</p>
          </div>

          <!-- 5-Screen Interactive App Showcase -->
          <article class="curi-vertical-half biboo-digital-showcase">
            <div class="curi-half-header">
              <div class="curi-half-badge-row">
                <div class="curi-half-title-stack">
                  <h3 class="curi-half-title">booking app</h3>
                </div>
                <div class="biboo-step-pills-bar" role="tablist" aria-label="Biboo App Screens">
                  ${appStepPillsHtml}
                </div>
              </div>
            </div>

            <div class="biboo-phones-row">
              ${appPhonesRowHtml}
            </div>

            <div class="curi-spotlight-info biboo-app-info-bar">
              <div class="curi-spotlight-title-row">
                <span class="curi-spotlight-step-num" id="biboo-app-step-num">STEP ${bibooAppScreens[0].num} / 05</span>
                <h4 class="curi-spotlight-title" id="biboo-app-step-title">${bibooAppScreens[0].title}</h4>
              </div>
              <p class="curi-spotlight-desc" id="biboo-app-step-desc">${bibooAppScreens[0].desc}</p>
            </div>
          </article>

          <!-- 04 _ INDUSTRIAL & ARCHITECTURAL SPECS (GALLERY OF RENDERS) -->
          <div class="biboo-specs-grid">
            <article class="curi-tp-card zoomable-visual" data-src="assets/biboo/render-dimensions.png" data-tag="BIBOO · HARDWARE SPECS · DIMENSIONS & GROUND FOOTPRINT">
              <div class="curi-tp-card-top">
                <span class="curi-tp-num">01</span>
                <span class="curi-tp-zoom-icon">↗</span>
              </div>
              <div class="curi-tp-preview-wrap biboo-render-preview is-light">
                <img src="assets/biboo/render-dimensions.png" alt="Biboo bay dimensions: 2000mm length, 900mm width, 1350mm height" class="curi-tp-preview-img" loading="lazy" />
              </div>
              <div class="curi-tp-body">
                <span class="curi-tp-subtitle">Footprint &amp; Dimensions</span>
                <h3 class="curi-tp-title">2000 x 900 x 1350 mm</h3>
                <p class="curi-tp-desc">Ergonomic proportions tailored to city sidewalks, fitting any urban or trekking bike while minimizing street footprint.</p>
              </div>
            </article>

            <article class="curi-tp-card zoomable-visual" data-src="assets/biboo/render-decathlon-column.png" data-tag="BIBOO · DECATHLON REPAIR TOTEM · TOOLS & COMPRESSOR">
              <div class="curi-tp-card-top">
                <span class="curi-tp-num">02</span>
                <span class="curi-tp-zoom-icon">↗</span>
              </div>
              <div class="curi-tp-preview-wrap biboo-render-preview is-light">
                <img src="assets/biboo/render-decathlon-column.png" alt="Decathlon integrated maintenance column" class="curi-tp-preview-img" loading="lazy" />
              </div>
              <div class="curi-tp-body">
                <span class="curi-tp-subtitle">Service Hub Totem</span>
                <h3 class="curi-tp-title">Decathlon Repair Corner</h3>
                <p class="curi-tp-desc">Integrated vertical totem with lockable maintenance cabinet, emergency repair tools, pressure compressor, and QR assistance.</p>
              </div>
            </article>

            <article class="curi-tp-card zoomable-visual" data-src="assets/biboo/render-station-row.png" data-tag="BIBOO · MODULAR CLUSTER · 5+ BAYS ROW">
              <div class="curi-tp-card-top">
                <span class="curi-tp-num">03</span>
                <span class="curi-tp-zoom-icon">↗</span>
              </div>
              <div class="curi-tp-preview-wrap biboo-render-preview is-light">
                <img src="assets/biboo/render-station-row.png" alt="Modular station row configuration" class="curi-tp-preview-img" loading="lazy" />
              </div>
              <div class="curi-tp-body">
                <span class="curi-tp-subtitle">Urban Scalability</span>
                <h3 class="curi-tp-title">Linear Modular Expansion</h3>
                <p class="curi-tp-desc">Modular linear assembly allowing cities to scale from compact 3-bay micro-hubs to high-capacity 10-bay transport hub stations.</p>
              </div>
            </article>
          </div>
        </section>

        <!-- 5. STARTUP ECONOMICS (CASH) -->
        <section class="curi-schemas-section biboo-cash-section">
          <div class="mia-sec-header right">
            <h2 class="mia-sec-title">startup economics</h2>
            <p class="mia-sec-desc">Booking and parking fees as main revenue, supported by partnerships like Decathlon. Projections tested viability over five years.</p>
          </div>

          <div class="biboo-kpi-row">
            ${cashKpisHtml}
          </div>

          <div class="biboo-cash-grid">
            ${cashChartsHtml}
          </div>

          <!-- SWOT ANALYSIS -->
          ${swotHtml}
        </section>

        <!-- FOOTER NAVIGATION -->
        <div class="bh-footer-nav">
          <button type="button" class="bh-footer-btn" id="biboo-footer-prev-btn">
            <span class="bh-footer-arrow">←</span>
            <span>Previous: ${PROJECTS[prevId].title}</span>
          </button>
          <button type="button" class="bh-footer-btn" id="biboo-footer-next-btn">
            <span>Next: ${PROJECTS[nextId].title}</span>
            <span class="bh-footer-arrow">→</span>
          </button>
        </div>

      </div>
    `;

    // 1. Offering pills (hover/click expand, same as MIA & Curì)
    const pills = caseStudyRoot.querySelectorAll('.mia-offering-pill');
    pills.forEach((pill) => {
      pill.addEventListener('mouseenter', () => {
        pills.forEach((p) => { if (p !== pill) p.classList.remove('is-active'); });
        pill.classList.add('is-active');
      });
      pill.addEventListener('mouseleave', () => pill.classList.remove('is-active'));
      pill.addEventListener('click', (e) => {
        e.stopPropagation();
        pill.classList.toggle('is-active');
      });
    });

    // 1b. Flow Steps: Sequential loop pulse that freezes on hover and resumes on leave
    const sortedBibooStages = Array.from(caseStudyRoot.querySelectorAll('.biboo-flow-stage')).sort((a, b) => {
      const getNum = (el) => {
        const match = (el.getAttribute('data-step') || '').match(/\d+/);
        return match ? parseInt(match[0], 10) : 0;
      };
      return getNum(a) - getNum(b);
    });

    let bibooPulseIndex = 0;
    let bibooPulseTimer = null;
    let isBibooHovering = false;

    function setBibooPulseStep(index) {
      sortedBibooStages.forEach((s, i) => {
        if (i === index) {
          s.classList.add('is-pulse-active');
        } else {
          s.classList.remove('is-pulse-active');
        }
      });
    }

    function advanceBibooPulseLoop() {
      if (isBibooHovering || sortedBibooStages.length === 0) return;
      if (!document.body.contains(caseStudyRoot)) {
        if (bibooPulseTimer) clearInterval(bibooPulseTimer);
        return;
      }
      bibooPulseIndex = (bibooPulseIndex + 1) % sortedBibooStages.length;
      setBibooPulseStep(bibooPulseIndex);
    }

    if (sortedBibooStages.length > 0) {
      setBibooPulseStep(bibooPulseIndex);
      if (bibooPulseTimer) clearInterval(bibooPulseTimer);
      bibooPulseTimer = setInterval(advanceBibooPulseLoop, 750);

      sortedBibooStages.forEach((stage, index) => {
        const activate = () => {
          isBibooHovering = true;
          bibooPulseIndex = index;
          setBibooPulseStep(index);
          sortedBibooStages.forEach((s) => s.classList.remove('is-active'));
          stage.classList.add('is-active');
        };

        const deactivate = () => {
          stage.classList.remove('is-active');
          isBibooHovering = false;
        };

        stage.addEventListener('mouseenter', activate);
        stage.addEventListener('focus', activate);
        stage.addEventListener('mouseleave', deactivate);
        stage.addEventListener('blur', deactivate);
      });
    }

    // 2. Interactive 5-Screen App Showcase (Hover/Click switches active step & Clicking phone opens Lightbox)
    const appStepNumEl = document.getElementById('biboo-app-step-num');
    const appStepTitleEl = document.getElementById('biboo-app-step-title');
    const appStepDescEl = document.getElementById('biboo-app-step-desc');
    const appPills = caseStudyRoot.querySelectorAll('.biboo-app-pill');
    const appPhones = caseStudyRoot.querySelectorAll('.biboo-phone-card');

    function setActiveBibooScreen(index) {
      const item = bibooAppScreens[index];
      if (!item) return;
      if (appStepNumEl) appStepNumEl.textContent = `STEP ${item.num} / 05`;
      if (appStepTitleEl) appStepTitleEl.textContent = item.title;
      if (appStepDescEl) appStepDescEl.textContent = item.desc;
      appPills.forEach((btn, idx) => btn.classList.toggle('is-active', idx === index));
      appPhones.forEach((card, idx) => card.classList.toggle('is-active', idx === index));
    }

    appPills.forEach((btn) => {
      const idx = parseInt(btn.dataset.index, 10);
      btn.addEventListener('mouseenter', () => setActiveBibooScreen(idx));
      btn.addEventListener('click', () => setActiveBibooScreen(idx));
    });

    appPhones.forEach((card) => {
      const idx = parseInt(card.dataset.index, 10);
      card.addEventListener('mouseenter', () => setActiveBibooScreen(idx));
      card.addEventListener('focus', () => setActiveBibooScreen(idx));
      card.addEventListener('click', () => {
        setActiveBibooScreen(idx);
        const item = bibooAppScreens[idx];
        if (item) openLightbox(item.src, item.tag, true);
      });
    });

    // 2. Zoomable visuals
    caseStudyRoot.querySelectorAll('.zoomable-visual').forEach((el) => {
      el.addEventListener('click', (e) => {
        e.stopPropagation();
        const src = el.dataset.src || (el.querySelector('img') && el.querySelector('img').src);
        const tag = el.dataset.tag || 'BIBOO VISUAL';
        if (src) openLightbox(src, tag, el.dataset.dark === 'true');
      });
    });

    // 3. Footer navigation
    const footerPrev = document.getElementById('biboo-footer-prev-btn');
    const footerNext = document.getElementById('biboo-footer-next-btn');
    if (footerPrev) footerPrev.addEventListener('click', () => openProjectPage(prevId));
    if (footerNext) footerNext.addEventListener('click', () => openProjectPage(nextId));

    // 4. Hero CTA smooth scroll
    const ctaBtn = caseStudyRoot.querySelector('.proj-hero-cta-btn[href="#proj-case-content"]');
    if (ctaBtn) {
      ctaBtn.addEventListener('click', (e) => {
        e.preventDefault();
        const target = document.getElementById('proj-case-content');
        if (target && projectPage) {
          const pageRect = projectPage.getBoundingClientRect();
          const targetRect = target.getBoundingClientRect();
          projectPage.scrollTo({
            top: projectPage.scrollTop + (targetRect.top - pageRect.top) - 30,
            behavior: 'smooth'
          });
        }
      });
    }

    projectPage.classList.add('is-open');
    projectPage.setAttribute('aria-hidden', 'false');
    projectPage.scrollTo({ top: 0, behavior: 'instant' });
    requestAnimationFrame(() => setupScrollReveal());
  }

  function renderSapizzeddaCustomPage(data, prevId, nextId) {
    caseStudyRoot.innerHTML = `
      <div class="mia-custom-wrap curi-custom-wrap biboo-custom-wrap sapizzedda-custom-wrap">
        <!-- 1. UNIFIED EDITORIAL HERO SECTION -->
        ${renderEditorialProjectHero(data, 'sapizzedda')}

        <!-- BENTO CONTEXT CARDS: THE CHALLENGE & STRATEGY & VALUE -->
        <div class="mia-bento-grid" id="proj-case-content">
          <div class="mia-bento-card">
            <h3 class="mia-bento-title">THE CHALLENGE</h3>
            <p class="mia-bento-text">${data.challenge}</p>
          </div>
          <div class="mia-bento-card">
            <h3 class="mia-bento-title">STRATEGY &amp; VALUE</h3>
            <p class="mia-bento-text">${data.value}</p>
          </div>
        </div>

        <div class="bh-case-container">
          <!-- 2. CONCEPT: PIEGA · PRENDI · VAI -->
          <section class="sapizzedda-concept-banner-section">
            <div class="sapizzedda-concept-banner-wrap zoomable-visual" data-src="assets/sapizzedda/piega-prendi-vai-concept.png" data-tag="SA PIZZEDDA · PIEGA · PRENDI · VAI" data-dark="true">
              <img src="assets/sapizzedda/piega-prendi-vai-concept.png" alt="Piega. Prendi. Vai." class="sapizzedda-concept-banner-img" loading="lazy" />
            </div>
          </section>

          <!-- 3. DIGITAL STORYFRONT & PROTOTYPE (FEATURED WHITE CARD) -->
          <section class="curi-dual-ux-section sapizzedda-digital-section">
            <div class="mia-sec-header center">
              <h2 class="mia-sec-title">digital storyfront &amp; prototype</h2>
              <p class="mia-sec-desc">A narrative web experience bridging brand storytelling, pizza customization, and retail store location.</p>
            </div>

            <div class="sa-prototype-white-card">
              <div class="sa-prototype-white-card-grid">
                <div class="sa-prototype-visual-col zoomable-visual" data-src="assets/sapizzedda/sapizzedda-website-mockup-hq.png" data-tag="SA PIZZEDDA · DIGITAL STORYFRONT &amp; PROTOTYPE">
                  <img src="assets/sapizzedda/sapizzedda-website-mockup-hq.png" alt="Sa Pizzedda Website Prototype on MacBook and iPhone" class="sa-prototype-white-card-img" loading="lazy" />
                </div>
                <div class="sa-prototype-text-col">
                  <h3 class="sa-prototype-white-card-title">Interactive Web Narrative</h3>
                  <p class="sa-prototype-white-card-desc">
                    The homepage works as a dynamic portal that introduces Sa Pizzedda as a whole. Beyond pizza, it showcases the wider ecosystem: episodic brand storytelling, interactive slice explorer, event calendar, and real-time store coordinates.
                  </p>
                  <div class="sa-prototype-btn-wrap">
                    <a href="https://sa-pizzedda.vercel.app/" target="_blank" rel="noopener" class="sa-prototype-link-pill">
                      <span>website link</span>
                      <span class="sa-prototype-link-arrow">↗</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <!-- 4. VISUAL SYSTEM & CHARACTER (ZIGZAG LAYOUT) -->
          <section class="curi-schemas-section sapizzedda-visual-section">
            <div class="mia-sec-header center">
              <h2 class="mia-sec-title">visual system &amp; character</h2>
              <p class="mia-sec-desc">A flexible brand system balancing wood-carved traditional roots with contemporary urban street culture.</p>
            </div>

            <div class="sa-zigzag-list">
              <!-- ROW 1: TEXT LEFT, LOGO SYSTEM RIGHT -->
              <div class="sa-zigzag-row">
                <div class="sa-zigzag-col sa-zigzag-text-col">
                  <h3 class="sa-zigzag-title">Modular Logotype &amp; Pocket</h3>
                  <p class="sa-zigzag-desc">
                    Carved, heavyweight letterforms inspired by stone and craft, paired with the stitched pocket mark that scales effortlessly across street signage, packaging, and digital interfaces.
                  </p>
                </div>
                <div class="sa-zigzag-col sa-zigzag-media-col">
                  <div class="sa-zigzag-img-wrap zoomable-visual" data-src="assets/sapizzedda/sapizzedda-logo-system-hq.png" data-tag="SA PIZZEDDA · LOGOTYPE &amp; POCKET MARK SYSTEM">
                    <img src="assets/sapizzedda/sapizzedda-logo-system-hq.png" alt="Sa Pizzedda Logo System" class="sa-zigzag-img" loading="lazy" />
                  </div>
                </div>
              </div>

              <!-- ROW 2: MANNU LEFT, TEXT RIGHT -->
              <div class="sa-zigzag-row is-reversed">
                <div class="sa-zigzag-col sa-zigzag-media-col">
                  <div class="sa-zigzag-img-wrap zoomable-visual is-character" data-src="assets/sapizzedda/sapizzedda-mannu-hq.png" data-tag="SA PIZZEDDA · MANNU MASCOT" data-dark="true">
                    <img src="assets/sapizzedda/sapizzedda-mannu-hq.png" alt="Mannu Mascot Running with Slice" class="sa-zigzag-img sa-mannu-standalone-img" loading="lazy" />
                  </div>
                </div>
                <div class="sa-zigzag-col sa-zigzag-text-col">
                  <h3 class="sa-zigzag-title">Mannu: Heritage in Motion</h3>
                  <p class="sa-zigzag-desc">
                    A playful mascot reinterpreting Mamuthones folklore in a contemporary urban key. Communicating through gestures, silhouette, and movement, Mannu gives the brand an expressive, human presence.
                  </p>
                </div>
              </div>

              <!-- ROW 3: TEXT LEFT, PALETTE & TYPE RIGHT -->
              <div class="sa-zigzag-row">
                <div class="sa-zigzag-col sa-zigzag-text-col">
                  <h3 class="sa-zigzag-title">Color Palette &amp; Typography</h3>
                  <p class="sa-zigzag-desc">
                    Dharma Gothic E brings bold vertical attitude to headlines, balanced by IBM Plex Mono for technical clarity. The palette contrasts Tomato Red and Dark Jam with deep Carbon, Woodsmoke, and Seashell neutrals.
                  </p>
                </div>
                <div class="sa-zigzag-col sa-zigzag-media-col">
                  <div class="sa-zigzag-img-wrap zoomable-visual" data-src="assets/sapizzedda/p8-palette-typography.png" data-tag="SA PIZZEDDA · COLOR PALETTE &amp; TYPOGRAPHY">
                    <img src="assets/sapizzedda/p8-palette-typography.png" alt="Color Palette and Typography Specimen" class="sa-zigzag-img" loading="lazy" />
                  </div>
                </div>
              </div>
            </div>
          </section>

          <!-- 5. ECOSYSTEM TOUCHPOINTS (ZIGZAG LAYOUT) -->
          <section class="curi-schemas-section sapizzedda-tp-section">
            <div class="mia-sec-header center">
              <h2 class="mia-sec-title">ecosystem touchpoints</h2>
              <p class="mia-sec-desc">One identity, multiple expressions: from packaging and retail interiors to wearables and street mobility.</p>
            </div>

            <div class="sa-zigzag-list">
              <!-- ROW 1: MERCH LEFT, TEXT RIGHT -->
              <div class="sa-zigzag-row is-reversed">
                <div class="sa-zigzag-col sa-zigzag-media-col">
                  <div class="sa-zigzag-img-wrap zoomable-visual" data-src="assets/sapizzedda/sapizzedda-merch-hq.png" data-tag="SA PIZZEDDA · WEARABLES &amp; MERCHANDISING">
                    <img src="assets/sapizzedda/sapizzedda-merch-hq.png" alt="Sa Pizzedda Merchandising and Wearables" class="sa-zigzag-img" loading="lazy" />
                  </div>
                </div>
                <div class="sa-zigzag-col sa-zigzag-text-col">
                  <h3 class="sa-zigzag-title">Wearables &amp; Merchandising</h3>
                  <p class="sa-zigzag-desc">
                    Wearable and collectible items featuring the signature stitched pocket, extending the identity beyond food into street culture, apparel, and everyday lifestyle.
                  </p>
                </div>
              </div>

              <!-- ROW 2: TEXT LEFT, FOOD TRUCK RIGHT -->
              <div class="sa-zigzag-row">
                <div class="sa-zigzag-col sa-zigzag-text-col">
                  <h3 class="sa-zigzag-title">Mobile Food Truck &amp; Pop-Up</h3>
                  <p class="sa-zigzag-desc">
                    A mobile urban kitchen activating festivals, Milan Design Week, and cultural partnerships. Bringing hot folded pizza directly to street corners, it connects Sardinian origin to Milan's fast rhythm.
                  </p>
                </div>
                <div class="sa-zigzag-col sa-zigzag-media-col">
                  <div class="sa-zigzag-img-wrap zoomable-visual" data-src="assets/sapizzedda/sapizzedda-foodtruck-hq.png" data-tag="SA PIZZEDDA · MOBILE FOOD TRUCK">
                    <img src="assets/sapizzedda/sapizzedda-foodtruck-hq.png" alt="Sa Pizzedda Mobile Food Truck" class="sa-zigzag-img sa-foodtruck-img" loading="lazy" />
                  </div>
                </div>
              </div>

              <!-- ROW 3: INSTAGRAM LEFT, TEXT RIGHT -->
              <div class="sa-zigzag-row is-reversed">
                <div class="sa-zigzag-col sa-zigzag-media-col">
                  <div class="sa-zigzag-img-wrap zoomable-visual" data-src="assets/sapizzedda/sapizzedda-smartphones-hq.png" data-tag="SA PIZZEDDA · INSTAGRAM FEED &amp; DIGITAL PROTOTYPE">
                    <img src="assets/sapizzedda/sapizzedda-smartphones-hq.png" alt="Instagram Editorial Feed and Web Prototype on Smartphones" class="sa-zigzag-img sa-smartphones-img" loading="lazy" />
                  </div>
                </div>
                <div class="sa-zigzag-col sa-zigzag-text-col">
                  <h3 class="sa-zigzag-title">Instagram Feed &amp; Mobile Web</h3>
                  <p class="sa-zigzag-desc">
                    High-contrast flash street photography documenting spontaneous social moments and slice drops, paired with an interactive mobile-first digital experience.
                  </p>
                </div>
              </div>
            </div>
          </section>

          <!-- FOOTER NAVIGATION -->
          <div class="bh-footer-nav">
            <button type="button" class="bh-footer-btn" id="sapizzedda-footer-prev-btn">
              <span class="bh-footer-arrow">←</span>
              <span>Previous: ${PROJECTS[prevId].title}</span>
            </button>
            <button type="button" class="bh-footer-btn" id="sapizzedda-footer-next-btn">
              <span>Next: ${PROJECTS[nextId].title}</span>
              <span class="bh-footer-arrow">→</span>
            </button>
          </div>

        </div>
      </div>
    `;

    // Interactive event listeners
    caseStudyRoot.querySelectorAll('.zoomable-visual').forEach((el) => {
      el.addEventListener('click', (e) => {
        e.stopPropagation();
        const src = el.dataset.src || (el.querySelector('img') && el.querySelector('img').src);
        const tag = el.dataset.tag || 'SA PIZZEDDA VISUAL';
        if (src) openLightbox(src, tag, el.dataset.dark === 'true');
      });
    });

    const footerPrev = document.getElementById('sapizzedda-footer-prev-btn');
    const footerNext = document.getElementById('sapizzedda-footer-next-btn');
    if (footerPrev) footerPrev.addEventListener('click', () => openProjectPage(prevId));
    if (footerNext) footerNext.addEventListener('click', () => openProjectPage(nextId));

    const ctaBtn = caseStudyRoot.querySelector('.proj-hero-cta-btn[href="#proj-case-content"]');
    if (ctaBtn) {
      ctaBtn.addEventListener('click', (e) => {
        e.preventDefault();
        const target = document.getElementById('proj-case-content');
        if (target && projectPage) {
          const pageRect = projectPage.getBoundingClientRect();
          const targetRect = target.getBoundingClientRect();
          projectPage.scrollTo({
            top: projectPage.scrollTop + (targetRect.top - pageRect.top) - 30,
            behavior: 'smooth'
          });
        }
      });
    }

    projectPage.classList.add('is-open');
    projectPage.setAttribute('aria-hidden', 'false');
    projectPage.scrollTo({ top: 0, behavior: 'instant' });
    requestAnimationFrame(() => setupScrollReveal());
  }

  function openProjectPage(projectId) {
    const data = PROJECTS[projectId];
    if (!data) return;

    currentProjectId = projectId;
    hideHoverPreviews();
    closeWhoamiPage();
    document.body.classList.add('has-project-open');

    if (projNavIndex) projNavIndex.textContent = data.index;
    if (projNavCategory) projNavCategory.textContent = data.context;

    const currentIdx = PROJECT_ORDER.indexOf(projectId);
    const prevId = PROJECT_ORDER[(currentIdx - 1 + PROJECT_ORDER.length) % PROJECT_ORDER.length];
    const nextId = PROJECT_ORDER[(currentIdx + 1) % PROJECT_ORDER.length];

    if (prevProjTop) prevProjTop.onclick = () => openProjectPage(prevId);
    if (nextProjTop) nextProjTop.onclick = () => openProjectPage(nextId);

    if (projectId === 'mia') {
      renderMiaCustomPage(data, prevId, nextId);
      if (window.__portfolioLang === 'it' && window.translateElementToIt) window.translateElementToIt(caseStudyRoot);
      return;
    }
    if (projectId === 'curi') {
      renderCuriCustomPage(data, prevId, nextId);
      if (window.__portfolioLang === 'it' && window.translateElementToIt) window.translateElementToIt(caseStudyRoot);
      return;
    }
    if (projectId === 'biboo') {
      renderBibooCustomPage(data, prevId, nextId);
      if (window.__portfolioLang === 'it' && window.translateElementToIt) window.translateElementToIt(caseStudyRoot);
      return;
    }
    if (projectId === 'sapizzedda') {
      renderSapizzeddaCustomPage(data, prevId, nextId);
      if (window.__portfolioLang === 'it' && window.translateElementToIt) window.translateElementToIt(caseStudyRoot);
      return;
    }

    const offeringsAndTouchpointHtml = renderOfferingsAndTouchpoint(data);
    const processTimeline7Html = renderProcessTimeline7(data, projectId);
    const userflowHtml = renderBehanceUserflow(projectId);

    caseStudyRoot.innerHTML = `
      <div class="sa-page-wrap">

        <!-- 1. UNIFIED EDITORIAL HERO SECTION -->
        ${renderEditorialProjectHero(data, projectId)}

        <!-- EDITORIAL CASE STUDY SYSTEM (3 STREAMLINED SECTIONS ONLY) -->
        <div class="bh-case-container" id="proj-case-content">

          <!-- ( 01 ) CONTEXT & OFFERINGS -->
          <section class="bh-section" id="bh-context">
            <div class="bh-section-header">
              <span class="bh-num">( 01 )</span>
              <h2 class="bh-title">context &amp; offerings</h2>
              <p class="bh-header-desc">${data.overview}</p>
            </div>

            <!-- INVERTED CONTEXT CARDS: THE CHALLENGE & HOW IT WAS SOLVED (HIGH CONTRAST BIANCO SU NERO) -->
            <div class="sa-context-inverted-bento">
              <article class="sa-context-card is-problem">
                <div class="sa-context-badge-row">
                  <span class="sa-context-micro-tag">✦ THE CONTEXT &amp; PROBLEM</span>
                  <span class="sa-context-type-pill">THE CHALLENGE</span>
                </div>
                <h3 class="sa-context-title">Systemic Friction &amp; Barriers</h3>
                <p class="sa-context-desc">${data.challenge}</p>
              </article>

              <article class="sa-context-card is-solution">
                <div class="sa-context-badge-row">
                  <span class="sa-context-micro-tag">✦ THE RESOLUTION &amp; VALUE</span>
                  <span class="sa-context-type-pill">HOW IT WAS SOLVED</span>
                </div>
                <h3 class="sa-context-title">Strategic Value Engine</h3>
                <p class="sa-context-desc">${data.value}</p>
              </article>
            </div>

            <!-- OFFERINGS SHOWCASE WITH EXPANDABLE KEYWORD PILLS + MAIN TOUCHPOINT GENERIC RENDER -->
            ${offeringsAndTouchpointHtml}
          </section>

          <!-- ( 02 ) PROCESS: 7-POINT HORIZONTAL TIMELINE (LEFT TO RIGHT, SCREEN-FITTING, EXPANDABLE ON HOVER) -->
          <section class="bh-section" id="bh-process">
            <div class="bh-section-header">
              <span class="bh-num">( 02 )</span>
              <h2 class="bh-title">process</h2>
              <p class="bh-header-desc">Complete 7-step design timeline from initial problem framing to validated output. Hover or tap across the sequence to explore deliverables step-by-step.</p>
            </div>

            ${processTimeline7Html}
          </section>

          <!-- ( 03 ) DELIVERABLES: WIREFRAMES, BRAND RENDER PLACEHOLDER & SCROLLABLE USER FLOW -->
          <section class="bh-section" id="bh-outputs">
            <div class="bh-section-header">
              <span class="bh-num">( 03 )</span>
              <h2 class="bh-title">deliverables &amp; touchpoints</h2>
              <p class="bh-header-desc">Wireframing architecture, brand communication render placeholder, and end-to-end interactive user flow.</p>
            </div>

            <!-- 1. Wireframes -->
            <div class="sa-out-wireframing-block">
              <div class="sa-sub-header-bar">
                <span class="sa-sub-badge">03.1 _ INTERFACE WIREFRAMING</span>
                <h3 class="sa-sub-title">CORE SCENARIOS &amp; SCREEN LOGIC</h3>
              </div>
              <div class="bh-wireframing-split">
                <div class="bh-wireframe-grid-mini">
                  <div class="bh-wire-thumb"><div class="bh-wire-bar"></div><div class="bh-wire-box"></div><div class="bh-wire-bar" style="width: 60%;"></div></div>
                  <div class="bh-wire-thumb"><div class="bh-wire-bar"></div><div class="bh-wire-box"></div><div class="bh-wire-bar" style="width: 40%;"></div></div>
                  <div class="bh-wire-thumb"><div class="bh-wire-bar"></div><div class="bh-wire-box"></div><div class="bh-wire-bar" style="width: 70%;"></div></div>
                  <div class="bh-wire-thumb"><div class="bh-wire-bar"></div><div class="bh-wire-box"></div><div class="bh-wire-bar" style="width: 50%;"></div></div>
                  <div class="bh-wire-thumb"><div class="bh-wire-bar"></div><div class="bh-wire-box"></div><div class="bh-wire-bar" style="width: 80%;"></div></div>
                  <div class="bh-wire-thumb"><div class="bh-wire-bar"></div><div class="bh-wire-box"></div><div class="bh-wire-bar" style="width: 45%;"></div></div>
                  <div class="bh-wire-thumb"><div class="bh-wire-bar"></div><div class="bh-wire-box"></div><div class="bh-wire-bar" style="width: 65%;"></div></div>
                  <div class="bh-wire-thumb"><div class="bh-wire-bar"></div><div class="bh-wire-box"></div><div class="bh-wire-bar" style="width: 55%;"></div></div>
                </div>

                <div class="bh-wireframe-spotlight">
                  <div class="bh-spotlight-glow"></div>
                  <div class="bh-spotlight-screen">
                    <div class="bh-wire-bar" style="width: 40%;"></div>
                    <div class="bh-wire-box" style="margin: 8px 0; background: rgba(0,0,0,0.06);"></div>
                    <div class="bh-wire-bar" style="width: 80%;"></div>
                  </div>
                  <div class="bh-spotlight-screen is-main">
                    <div style="font-size: 0.65rem; font-weight: 800; text-align: center; margin-bottom: 6px;">${data.title} Interface</div>
                    <div class="bh-wire-box" style="margin: 6px 0; display: flex; align-items: center; justify-content: center; font-size: 0.65rem; font-weight: 700; color: #555; background: rgba(0,0,0,0.06);">Primary Workflow</div>
                    <div style="background-color: var(--dp-accent, #e9ff52); color: #080808; font-size: 0.6rem; font-weight: 800; padding: 6px; border-radius: 6px; text-align: center;">CONFIRM ACTION</div>
                  </div>
                  <div class="bh-spotlight-screen">
                    <div class="bh-wire-bar" style="width: 50%;"></div>
                    <div class="bh-wire-box" style="margin: 8px 0; background: rgba(0,0,0,0.06);"></div>
                    <div class="bh-wire-bar" style="width: 70%;"></div>
                  </div>
                </div>
              </div>
            </div>

            <!-- 2. Brand & Communication Render Placeholder -->
            <div class="sa-out-comm-block">
              <div class="sa-sub-header-bar">
                <span class="sa-sub-badge">03.2 _ BRAND &amp; COMMUNICATION SYSTEM</span>
                <h3 class="sa-sub-title">COMMUNICATION ARTIFACTS &amp; PHYSICAL TOUCHPOINTS</h3>
              </div>
              <div class="sa-comm-render-placeholder-box">
                <div class="sa-placeholder-inner">
                  <span class="sa-placeholder-badge">✦ RENDER PLACEHOLDER</span>
                  <div class="sa-placeholder-center-content">
                    <div class="sa-placeholder-icon-circle">
                      <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
                        <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>
                        <circle cx="8.5" cy="8.5" r="1.5"/>
                        <polyline points="21 15 16 10 5 21"/>
                      </svg>
                    </div>
                    <h4 class="sa-placeholder-heading">BRAND &amp; SYSTEM COMMUNICATION RENDER</h4>
                    <p class="sa-placeholder-text">Drop the final high-resolution render here: posters, print collateral, social campaign assets, station totems and physical touchpoints.</p>
                    <div class="sa-placeholder-chips-row">
                      <span>Physical Signage</span>
                      <span>Digital Campaigns</span>
                      <span>Brand Identity Assets</span>
                      <span>Spatial Touchpoints</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <!-- 3. User Flow (Horizontally scrollable from left to right) -->
            <div class="sa-out-userflow-block">
              <div class="sa-sub-header-bar">
                <div class="sa-sub-header-left">
                  <span class="sa-sub-badge">03.3 _ INTERACTIVE USER FLOW</span>
                  <h3 class="sa-sub-title">END-TO-END SCENARIO &amp; JOURNEY LOGIC</h3>
                </div>
                <div class="sa-userflow-scroll-hint">
                  <span>DRAG TO SCROLL ← →</span>
                </div>
              </div>
              <div class="bh-userflow-canvas" id="userflow-canvas-scroller">
                ${userflowHtml}
              </div>
            </div>
          </section>

        </div>

        <!-- BOTTOM PROJECT FOOTER NAVIGATION -->
        <div class="bh-footer-nav">
          <button type="button" class="bh-footer-btn" id="footer-prev-btn">
            <span class="bh-footer-arrow">←</span>
            <span>Previous: ${PROJECTS[prevId].title}</span>
          </button>
          <button type="button" class="bh-footer-btn" id="footer-next-btn">
            <span>Next: ${PROJECTS[nextId].title}</span>
            <span class="bh-footer-arrow">→</span>
          </button>
        </div>
      </div>
    `;

    // Attach click-to-expand pill accordion listeners
    caseStudyRoot.querySelectorAll('.sa-pill-btn').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        const capsule = btn.closest('.sa-offering-pill-capsule');
        if (!capsule) return;
        const isOpen = capsule.classList.contains('is-expanded');
        if (isOpen) {
          capsule.classList.remove('is-expanded');
          btn.setAttribute('aria-expanded', 'false');
          const glyph = btn.querySelector('.sa-pill-status-glyph');
          if (glyph) glyph.textContent = '+';
        } else {
          capsule.classList.add('is-expanded');
          btn.setAttribute('aria-expanded', 'true');
          const glyph = btn.querySelector('.sa-pill-status-glyph');
          if (glyph) glyph.textContent = '−';
        }
      });
    });

    // Attach hover & click on 7-step timeline
    const t7Strip = document.getElementById('timeline-7-strip');
    if (t7Strip) {
      const steps = t7Strip.querySelectorAll('.sa-t7-step');
      steps.forEach((step) => {
        step.addEventListener('mouseenter', () => {
          steps.forEach((s) => s.classList.remove('is-active'));
          step.classList.add('is-active');
        });
        step.addEventListener('click', () => {
          steps.forEach((s) => s.classList.remove('is-active'));
          step.classList.add('is-active');
        });
      });
    }

    // Attach horizontal drag-scroll on User Flow canvas
    const userflowScroller = document.getElementById('userflow-canvas-scroller');
    if (userflowScroller) {
      enableDragScroll(userflowScroller);
    }

    // Attach click-to-enlarge lightbox on all zoomable visuals
    caseStudyRoot.querySelectorAll('.zoomable-visual').forEach((fig) => {
      fig.addEventListener('click', () => {
        const src = fig.getAttribute('data-src');
        const tag = fig.getAttribute('data-tag');
        const isDark = fig.getAttribute('data-dark') === 'true';
        if (src) openLightbox(src, tag, isDark);
      });
    });

    // Attach Footer Navigation buttons
    const footerNextBtn = document.getElementById('footer-next-btn');
    const footerPrevBtn = document.getElementById('footer-prev-btn');

    if (footerNextBtn) {
      footerNextBtn.addEventListener('click', () => openProjectPage(nextId));
    }
    if (footerPrevBtn) {
      footerPrevBtn.addEventListener('click', () => openProjectPage(prevId));
    }

    // Hero CTA button smooth scroll
    const projCtaBtn = caseStudyRoot.querySelector('.proj-hero-cta-btn[href="#proj-case-content"]');
    if (projCtaBtn) {
      projCtaBtn.addEventListener('click', (e) => {
        e.preventDefault();
        const target = document.getElementById('proj-case-content');
        if (target && projectPage) {
          const pageRect = projectPage.getBoundingClientRect();
          const targetRect = target.getBoundingClientRect();
          projectPage.scrollTo({
            top: projectPage.scrollTop + (targetRect.top - pageRect.top) - 30,
            behavior: 'smooth'
          });
        }
      });
    }

    projectPage.classList.add('is-open');
    projectPage.setAttribute('aria-hidden', 'false');
    projectPage.scrollTo({ top: 0, behavior: 'instant' });

    requestAnimationFrame(() => {
      setupScrollReveal();
    });
  }

  function closeProjectPage() {
    projectPage.classList.remove('is-open');
    projectPage.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('has-project-open');
    currentProjectId = null;
  }

  if (closeProjectBtn) closeProjectBtn.addEventListener('click', closeProjectPage);

  // Escape key closes lightbox first, then active overlay page
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (lightboxModal.classList.contains('is-open')) {
        closeLightbox();
        return;
      }
      if (projectPage.classList.contains('is-open')) closeProjectPage();
      if (whoamiPage.classList.contains('is-open')) closeWhoamiPage();
    }
  });

  // =========================================================================
  // V2 3-ACT INTERACTIVE HOMEPAGE CONTROLLER
  // 1. Interactive 01/02/03 Pillars + Portrait Parallax + Top Navigation
  // 2. Scroll-Scrubbed Dark Manifesto + Delayed Editorial Popover Card
  // =========================================================================
  (function initV2Homepage() {
    const heroSection = document.getElementById('v2-hero');
    const portraitLayer = document.getElementById('v2-hero-portrait-layer');
    const preloader = document.getElementById('v2-preloader');
    const preloaderStage = document.getElementById('v2-preloader-stage');
    const preloaderExtrude = document.getElementById('v2-preloader-extrude');
    const preloaderPixelBg = document.getElementById('v2-preloader-pixel-bg');
    const homeLogoImg = document.querySelector('#home-logo-btn .logo-img');
    const cursorScrollPill = document.getElementById('v2-cursor-scroll-pill');
    let scrollPillReady = false;
    let showDefaultScrollPill = null;

    // --- CURSOR-FOLLOWING SCROLL PILL (DESKTOP) + BOTTOM FLOATING PILL (MOBILE/TOUCH) ---
    if (heroSection && cursorScrollPill) {
      const canHover = window.matchMedia && window.matchMedia('(hover: hover)').matches && window.innerWidth > 980;
      let pillTx = -200;
      let pillTy = -200;
      let pillCx = -200;
      let pillCy = -200;
      let pillVisible = false;
      let pillRafId = null;

      function updatePillLoop() {
        pillCx += (pillTx - pillCx) * 0.18;
        pillCy += (pillTy - pillCy) * 0.18;
        cursorScrollPill.style.transform =
          'translate3d(' + pillCx.toFixed(1) + 'px, ' + pillCy.toFixed(1) + 'px, 0)';
        if (pillVisible || Math.abs(pillTx - pillCx) > 0.3 || Math.abs(pillTy - pillCy) > 0.3) {
          pillRafId = requestAnimationFrame(updatePillLoop);
        } else {
          pillRafId = null;
        }
      }

      // Show pill immediately when intro completes (anchored bottom-center on touch/mobile, lower-left on desktop)
      showDefaultScrollPill = () => {
        if (heroScrollProgress >= 0.025 || window.scrollY > 24) return;
        if (!canHover) {
          pillVisible = true;
          cursorScrollPill.classList.add('is-visible');
          return;
        }
        pillTx = Math.max(40, Math.min(window.innerWidth * 0.14, 180));
        pillTy = window.innerHeight - 68;
        pillCx = pillTx;
        pillCy = pillTy;
        pillVisible = true;
        cursorScrollPill.style.transform =
          'translate3d(' + pillCx.toFixed(1) + 'px, ' + pillCy.toFixed(1) + 'px, 0)';
        cursorScrollPill.classList.add('is-visible');
      };

      window.addEventListener('scroll', () => {
        if (pillVisible && window.scrollY > 24) {
          pillVisible = false;
          cursorScrollPill.classList.remove('is-visible');
        }
      }, { passive: true });

      if (canHover) {
        heroSection.addEventListener('mousemove', (e) => {
          if (!scrollPillReady || heroScrollProgress >= 0.025 || window.scrollY > 24 || e.target.closest('button, a')) {
            if (pillVisible) {
              pillVisible = false;
              cursorScrollPill.classList.remove('is-visible');
            }
            return;
          }
          pillTx = e.clientX + 16;
          pillTy = e.clientY + 16;
          if (!pillVisible) {
            pillCx = pillTx;
            pillCy = pillTy;
            pillVisible = true;
            cursorScrollPill.classList.add('is-visible');
          }
          if (!pillRafId) {
            pillRafId = requestAnimationFrame(updatePillLoop);
          }
        }, { passive: true });

        heroSection.addEventListener('mouseleave', () => {
          pillVisible = false;
          cursorScrollPill.classList.remove('is-visible');
        });
      }
    }

    if (preloader) {
      const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduced) {
        preloader.classList.add('is-done');
        scrollPillReady = true;
        if (showDefaultScrollPill) showDefaultScrollPill();
      } else {
        document.body.classList.add('v2-is-preloading');

        if (preloaderExtrude) {
          const layers = 24;
          const depth = 22;
          for (let i = 0; i < layers; i++) {
            const t = i / (layers - 1);
            const z = (t - 0.5) * depth;
            const img = document.createElement('img');
            img.src = 'assets/logo-white.png';
            img.alt = '';
            img.className = 'v2-preloader-slice';
            img.style.transform = 'translateZ(' + z.toFixed(2) + 'px)';
            if (i === 0 || i === layers - 1) {
              img.style.filter = 'brightness(1)';
            } else {
              const shade = 0.38 + Math.sin(t * Math.PI) * 0.32;
              img.style.filter = 'brightness(' + shade.toFixed(2) + ')';
            }
            preloaderExtrude.appendChild(img);
          }
        }

        // Prepare pixel-dissolve canvas matching the hero's diagonal halftone matrix
        let pCtx = null;
        let pW = 0;
        let pH = 0;
        if (preloaderPixelBg && preloaderPixelBg.getContext) {
          const dpr = Math.min(window.devicePixelRatio || 1, 2);
          pW = window.innerWidth;
          pH = window.innerHeight;
          preloaderPixelBg.width = Math.floor(pW * dpr);
          preloaderPixelBg.height = Math.floor(pH * dpr);
          pCtx = preloaderPixelBg.getContext('2d');
          pCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
          pCtx.fillStyle = '#000000';
          pCtx.fillRect(0, 0, pW, pH);
        }

        // Step 1 -> 2 (2.10s = 3 spins x 0.7s): pixel-dissolve the black backdrop while logo holds at center for 0.5s
        window.setTimeout(() => {
          preloader.classList.add('is-dissolving');
          if (pCtx) {
            const cell = 18;
            const cols = Math.ceil(pW / cell) + 1;
            const rows = Math.ceil(pH / cell) + 1;
            const maxDiag = cols + rows;
            const startTs = performance.now();
            const dissolveMs = 520;

            function drawPixelDissolve(now) {
              const prog = Math.min(1, (now - startTs) / dissolveMs);
              pCtx.clearRect(0, 0, pW, pH);
              if (prog >= 1) return;

              pCtx.fillStyle = '#000000';
              for (let r = 0; r < rows; r++) {
                const offset = (r % 2 === 1) ? cell * 0.5 : 0;
                for (let c = 0; c < cols; c++) {
                  const diagNorm = (c + r) / maxDiag;
                  // Diagonal halftone wave + subtle organic jitter
                  const jitter = ((c * 37 + r * 73) % 11) * 0.015;
                  const localP = Math.max(0, Math.min(1, (prog * 1.65 - diagNorm * 0.55 - jitter) / 0.45));
                  const size = (1 - localP) * cell * 1.18;
                  if (size <= 0.6) continue;
                  const cx = c * cell + offset;
                  const cy = r * cell + cell * 0.5;
                  pCtx.beginPath();
                  pCtx.arc(cx, cy, size * 0.58, 0, Math.PI * 2);
                  pCtx.fill();
                }
              }
              requestAnimationFrame(drawPixelDissolve);
            }
            requestAnimationFrame(drawPixelDissolve);
          }
        }, 2100);

        // Step 3 (2.60s = 0.5s after spins finish): fly centered logo directly into top-left Home button
        window.setTimeout(() => {
          if (preloaderStage && homeLogoImg) {
            const fromRect = preloaderStage.getBoundingClientRect();
            const toRect = homeLogoImg.getBoundingClientRect();
            if (toRect.width > 0 && fromRect.width > 0) {
              const dx = (toRect.left + toRect.width * 0.5) - (fromRect.left + fromRect.width * 0.5);
              const dy = (toRect.top + toRect.height * 0.5) - (fromRect.top + fromRect.height * 0.5);
              const scale = toRect.height / fromRect.height;
              preloaderStage.style.transform =
                'translate3d(' + dx.toFixed(1) + 'px, ' + dy.toFixed(1) + 'px, 0) scale(' + scale.toFixed(4) + ')';
            }
          }
        }, 2600);

        // Step 4 (3.27s): seamless handoff to real Home button monogram + enable cursor scroll pill
        window.setTimeout(() => {
          document.body.classList.remove('v2-is-preloading');
          preloader.classList.add('is-done');
          scrollPillReady = true;
          if (showDefaultScrollPill) showDefaultScrollPill();
        }, 3270);
      }
    }
    const heroRunway = document.getElementById('v2-hero-runway');
    const heroPosterGrid = heroSection ? heroSection.querySelector('.v2-hero-poster-grid') : null;
    const heroLeftCol = heroSection ? heroSection.querySelector('.v2-hero-left') : null;
    const heroCanvasEl = document.getElementById('v2-hero-pixel-canvas');
    const scrollCue = document.getElementById('v2-scroll-cue');
    const pillarDeck = document.getElementById('v2-pillar-deck');
    const pillarProgress = document.getElementById('v2-pillar-progress');
    const pillarCards = pillarDeck ? Array.from(pillarDeck.querySelectorAll('.v2-pillar-card')) : [];
    const progressSegs = Array.from(document.querySelectorAll('#v2-pillar-progress .v2-pillar-progress-seg'));
    const heroWhoamiBtn = document.getElementById('v2-hero-whoami-btn');
    const topWhoamiBtn = document.getElementById('whoami-btn');
    const workBtn = document.getElementById('work-btn');
    let heroScrollProgress = 0;

    // --- ACT 1B: SCROLL-DRIVEN EDITORIAL CARD DECK (HERO EXITS UP -> 3 CENTERED CARDS ABOVE MANIFESTO) ---
    if (heroRunway && pillarDeck && pillarCards.length === 3) {
      let targetP = 0;
      let curP = 0;
      let deckRafId = null;

      function clamp01(v) {
        return v < 0 ? 0 : v > 1 ? 1 : v;
      }
      function easeOutCubic(t) {
        const c = clamp01(t);
        return 1 - Math.pow(1 - c, 3);
      }
      function easeInOutCubic(t) {
        const c = clamp01(t);
        return c < 0.5 ? 4 * c * c * c : 1 - Math.pow(-2 * c + 2, 3) / 2;
      }

      function computeRunwayProgress() {
        const rect = heroRunway.getBoundingClientRect();
        const maxScroll = Math.max(1, heroRunway.offsetHeight - window.innerHeight);
        return clamp01(-rect.top / maxScroll);
      }

      function applyDeckTransforms(p) {
        heroScrollProgress = p;

        if (window.innerWidth <= 980) {
          pillarCards.forEach((c) => {
            c.style.transform = '';
            c.style.opacity = '';
          });
          if (heroLeftCol) {
            heroLeftCol.style.transform = '';
            heroLeftCol.style.opacity = '';
          }
          if (portraitLayer) {
            portraitLayer.style.setProperty('--sx', '0px');
            portraitLayer.style.setProperty('--sy', '0px');
            portraitLayer.style.opacity = '';
          }
          if (heroCanvasEl) {
            heroCanvasEl.style.transform = '';
            heroCanvasEl.style.opacity = '';
          }
          return;
        }

        // Phase 0 (0.00): Clean hero on initial load (cards hidden)
        // Phase 1 (0.01 - 0.16): Card 1 rises gently into place on the first small scroll
        // Phase 2 (0.22 - 0.48): Card 2 slides up over Card 1 while hero scrolls upward
        // Phase 3 (0.48 - 0.72): Card 3 slides up over Card 2 as hero finishes exiting upward
        // Phase 4 (0.72 - 0.96): Clean black stage; all 3 cards fan out & center horizontally (1 | 2 | 3)
        const t1 = easeOutCubic((p - 0.01) / 0.15);
        const t2 = easeOutCubic((p - 0.22) / 0.26);
        const t3 = easeOutCubic((p - 0.48) / 0.24);
        const tSpread = easeInOutCubic((p - 0.72) / 0.24);

        // Hero backdrop, portrait & left title genuinely scroll up out of view (0vh -> -105vh)
        const heroExit = clamp01(p / 0.74);
        const exitPx = -heroExit * window.innerHeight * 1.05;
        const heroAlpha = clamp01(1 - Math.max(0, (heroExit - 0.65) / 0.35));

        // Keep the halftone pixel backdrop full-bleed behind the 3 open cards, softening gradually toward the end
        if (heroCanvasEl) {
          heroCanvasEl.style.transform = '';
          const canvasFade = 1 - tSpread * 0.55;
          heroCanvasEl.style.opacity = canvasFade.toFixed(3);
        }
        if (heroLeftCol) {
          heroLeftCol.style.transform = 'translate3d(0, ' + exitPx.toFixed(1) + 'px, 0)';
          heroLeftCol.style.opacity = heroAlpha.toFixed(3);
        }
        if (portraitLayer) {
          const restOffsetX = Math.min(200, window.innerWidth * 0.14);
          const tShift = easeOutCubic(p / 0.18);
          portraitLayer.style.setProperty('--sx', (restOffsetX * (1 - tShift)).toFixed(1) + 'px');
          portraitLayer.style.setProperty('--sy', exitPx.toFixed(1) + 'px');
          portraitLayer.style.opacity = heroAlpha.toFixed(3);
        }
        if (cursorScrollPill && p >= 0.025) {
          cursorScrollPill.classList.remove('is-visible');
        }
        if (pillarProgress) {
          pillarProgress.style.opacity = (t1 * Math.max(0, 1 - tSpread * 2.2)).toFixed(3);
        }

        // Compute exact pixel offsets so the 3 cards land dead-center inside the grid when fanned out
        const gridW = heroPosterGrid ? heroPosterGrid.offsetWidth : Math.min(window.innerWidth - 64, 1280);
        const cardW = pillarDeck.offsetWidth || 335;
        const gap = Math.min(28, Math.max(16, (gridW - cardW * 3) * 0.14));

        const dx0 = -(gridW * 0.5) - cardW * 0.5 - gap;
        const dx1 = -(gridW * 0.5) + cardW * 0.5;
        const dx2 = -(gridW * 0.5) + cardW * 1.5 + gap;

        const c0 = pillarCards[0];
        const c1 = pillarCards[1];
        const c2 = pillarCards[2];

        // Card 1: hidden at p=0, rises gently on first scroll, recedes slightly under Card 2, then glides to centered left slot
        const c0Y = (1 - t1) * 36;
        const c0Scale = (0.97 + t1 * 0.03) * (1 - t2 * 0.045 * (1 - tSpread));
        const c0Opacity = t1 * (1 - t2 * 0.42 * (1 - tSpread));
        c0.style.transform = 'translate3d(' + (dx0 * tSpread).toFixed(1) + 'px, ' + c0Y.toFixed(2) + '%, 0) scale(' + c0Scale.toFixed(4) + ')';
        c0.style.opacity = Math.max(c0Opacity, tSpread).toFixed(3);

        // Card 2: slides up from below over Card 1, recedes under Card 3, then glides to dead-center slot
        const c1Y = (1 - t2) * 112;
        const c1Scale = 1 - t3 * 0.045 * (1 - tSpread);
        const c1EnterOp = clamp01(t2 * 2.6);
        const c1Opacity = c1EnterOp * (1 - t3 * 0.42 * (1 - tSpread));
        c1.style.transform = 'translate3d(' + (dx1 * tSpread).toFixed(1) + 'px, ' + c1Y.toFixed(2) + '%, 0) scale(' + c1Scale.toFixed(4) + ')';
        c1.style.opacity = Math.max(c1Opacity, tSpread).toFixed(3);

        // Card 3: slides up from below over Card 2, then settles into centered right slot
        const c2Y = (1 - t3) * 112;
        const c2Opacity = clamp01(t3 * 2.6);
        c2.style.transform = 'translate3d(' + (dx2 * tSpread).toFixed(1) + 'px, ' + c2Y.toFixed(2) + '%, 0)';
        c2.style.opacity = Math.max(c2Opacity, tSpread).toFixed(3);

        pillarDeck.classList.toggle('is-spread', tSpread > 0.35);

        if (progressSegs.length === 3) {
          const allActive = tSpread > 0.35;
          const activeIdx = t3 > 0.45 ? 2 : t2 > 0.45 ? 1 : 0;
          progressSegs.forEach((seg, i) => {
            seg.classList.toggle('is-active', allActive || i === activeIdx);
          });
        }
      }

      function tickDeck() {
        curP += (targetP - curP) * 0.14;
        if (Math.abs(targetP - curP) < 0.0006) {
          curP = targetP;
          applyDeckTransforms(curP);
          deckRafId = null;
          return;
        }
        applyDeckTransforms(curP);
        deckRafId = requestAnimationFrame(tickDeck);
      }

      function scheduleDeckUpdate() {
        targetP = computeRunwayProgress();
        if (!deckRafId) {
          deckRafId = requestAnimationFrame(tickDeck);
        }
      }

      window.addEventListener('scroll', scheduleDeckUpdate, { passive: true });
      window.addEventListener('resize', () => {
        targetP = computeRunwayProgress();
        curP = targetP;
        applyDeckTransforms(curP);
      }, { passive: true });

      // Sideways trackpad swipe over the card deck smoothly advances/rewinds the stack & spread
      pillarDeck.addEventListener('wheel', (e) => {
        if (window.innerWidth <= 980) return;
        const horiz = Math.abs(e.deltaX) > Math.abs(e.deltaY) && Math.abs(e.deltaX) > 1;
        if (!horiz) return;
        e.preventDefault();
        window.scrollBy({ top: e.deltaX * 1.4, behavior: 'auto' });
      }, { passive: false });

      targetP = computeRunwayProgress();
      curP = targetP;
      applyDeckTransforms(curP);
    }

    // --- ACT 1C: SUBTLE PORTRAIT PARALLAX (DESKTOP ONLY) ---
    if (heroSection && portraitLayer) {
      heroSection.addEventListener('mousemove', (e) => {
        if (window.innerWidth <= 980) return;
        const rect = heroSection.getBoundingClientRect();
        const nx = ((e.clientX - rect.left) / Math.max(1, rect.width) - 0.5) * 2;
        const ny = ((e.clientY - rect.top) / Math.max(1, rect.height) - 0.5) * 2;
        portraitLayer.style.setProperty('--px', (nx * 6).toFixed(2) + 'px');
        portraitLayer.style.setProperty('--py', (ny * 3).toFixed(2) + 'px');
      });

      heroSection.addEventListener('mouseleave', () => {
        portraitLayer.style.setProperty('--px', '0px');
        portraitLayer.style.setProperty('--py', '0px');
      });
    }

    // --- ACT 1D: DENSE DIAGONAL HALFTONE PIXEL MATRIX CANVAS ---
    const pixelCanvas = document.getElementById('v2-hero-pixel-canvas');
    if (heroSection && pixelCanvas && pixelCanvas.getContext) {
      const ctx = pixelCanvas.getContext('2d');
      const STEP_X = 12;
      const STEP_Y = 10;
      const RADIUS = 135;
      const MAX_PUSH = 34;
      const SPRING = 0.14;
      const DAMPING = 0.76;
      const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      let width = 0;
      let height = 0;
      let dpr = 1;
      let cols = 0;
      let rows = 0;
      let ox = new Float32Array(0);
      let oy = new Float32Array(0);
      let vx = new Float32Array(0);
      let vy = new Float32Array(0);
      let mouseX = -9999;
      let mouseY = -9999;
      let pointerActive = false;
      let time = 0;
      let isHeroVisible = true;
      let pixelRafId = null;

      function resizePixelCanvas() {
        const rect = heroSection.getBoundingClientRect();
        width = Math.max(1, Math.floor(rect.width));
        height = Math.max(1, Math.floor(rect.height));
        dpr = Math.min(window.devicePixelRatio || 1, 2);

        pixelCanvas.width = Math.floor(width * dpr);
        pixelCanvas.height = Math.floor(height * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        cols = Math.ceil(width / STEP_X) + 2;
        rows = Math.ceil(height / STEP_Y) + 2;
        const count = cols * rows;
        ox = new Float32Array(count);
        oy = new Float32Array(count);
        vx = new Float32Array(count);
        vy = new Float32Array(count);
      }

      heroSection.addEventListener('mousemove', (e) => {
        const rect = heroSection.getBoundingClientRect();
        mouseX = e.clientX - rect.left;
        mouseY = e.clientY - rect.top;
        pointerActive = true;
      }, { passive: true });

      heroSection.addEventListener('mouseleave', () => {
        pointerActive = false;
      });

      function drawPixelFrame() {
        ctx.clearRect(0, 0, width, height);
        time += 0.014;

        const rSqLimit = RADIUS * RADIUS;
        const scrollRows = heroScrollProgress * 22;
        const rowIdxShift = Math.floor(scrollRows);
        const subRowShift = (scrollRows - rowIdxShift) * STEP_Y;

        for (let r = 0; r < rows; r++) {
          const wr = r + rowIdxShift;
          const hy = r * STEP_Y + STEP_Y * 0.5 - subRowShift;
          const rowOffsetX = (wr % 2 === 1) ? STEP_X * 0.5 : 0;

          for (let c = 0; c < cols; c++) {
            const hx = c * STEP_X + rowOffsetX;
            const idx = r * cols + c;

            // Elastic radial parting around the cursor (dots split & reassemble right behind it)
            let tx = 0;
            let ty = 0;
            if (pointerActive) {
              const dx = hx - mouseX;
              const dy = hy - mouseY;
              const distSq = dx * dx + dy * dy;
              if (distSq < rSqLimit && distSq > 0.01) {
                const dist = Math.sqrt(distSq);
                const falloff = 1 - dist / RADIUS;
                const push = falloff * falloff * MAX_PUSH;
                tx = (dx / dist) * push;
                ty = (dy / dist) * push;
              }
            }

            let nvx = (vx[idx] + (tx - ox[idx]) * SPRING) * DAMPING;
            let nvy = (vy[idx] + (ty - oy[idx]) * SPRING) * DAMPING;
            let nox = ox[idx] + nvx;
            let noy = oy[idx] + nvy;

            if (Math.abs(nox) < 0.03 && Math.abs(nvx) < 0.03 && tx === 0) {
              nox = 0;
              nvx = 0;
            }
            if (Math.abs(noy) < 0.03 && Math.abs(nvy) < 0.03 && ty === 0) {
              noy = 0;
              nvy = 0;
            }

            vx[idx] = nvx;
            vy[idx] = nvy;
            ox[idx] = nox;
            oy[idx] = noy;

            const cx = hx + nox;
            const cy = hy + noy;
            const disp = Math.min(1, Math.hypot(nox, noy) / 24);

            // Sweeping 45-degree diagonal halftone wave bands (drifting upward with scroll)
            const rawWave =
              Math.sin((c * 0.14 - wr * 0.16) + time) +
              Math.cos((c * 0.09 + wr * 0.11) - time * 0.65) * 0.75 +
              Math.sin((c + wr * 0.7) * 0.06 + time * 0.45) * 0.45;
            const wave = Math.max(0, Math.min(1, (rawWave + 2.2) / 4.4));

            const baseR = 0.65 + Math.pow(wave, 2.0) * 3.8;
            let rDot = Math.min(5.0, baseR + disp * 1.4);

            let rgb = '75, 75, 78';
            let alpha = 0.18 + wave * 0.3;

            if (wave < 0.35) {
              rgb = '75, 75, 78';
              alpha = 0.18 + wave * 0.3;
            } else if (wave < 0.68) {
              rgb = '178, 178, 182';
              alpha = 0.24 + wave * 0.34;
            } else {
              rgb = '242, 242, 244';
              alpha = Math.min(0.72, 0.42 + (wave - 0.68) * 1.1);
            }

            if (disp >= 0.05) {
              rgb = disp <= 0.55 ? '220, 220, 224' : '255, 255, 255';
              alpha = Math.min(0.95, alpha + disp * 0.52);
            }

            if (rDot < 0.35) continue;

            ctx.fillStyle = 'rgba(' + rgb + ', ' + alpha.toFixed(3) + ')';
            ctx.beginPath();
            ctx.arc(cx, cy, rDot, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }

      function animatePixels() {
        if (!isHeroVisible) {
          pixelRafId = null;
          return;
        }
        drawPixelFrame();
        pixelRafId = requestAnimationFrame(animatePixels);
      }

      function startPixelLoop() {
        if (prefersReducedMotion) {
          drawPixelFrame();
          return;
        }
        if (!pixelRafId && isHeroVisible) {
          pixelRafId = requestAnimationFrame(animatePixels);
        }
      }

      resizePixelCanvas();
      window.addEventListener('resize', () => {
        resizePixelCanvas();
        if (prefersReducedMotion) drawPixelFrame();
      });

      if ('IntersectionObserver' in window) {
        const obs = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            isHeroVisible = entry.isIntersecting;
            if (isHeroVisible) {
              startPixelLoop();
            } else if (pixelRafId) {
              cancelAnimationFrame(pixelRafId);
              pixelRafId = null;
            }
          });
        }, { threshold: 0.02 });
        obs.observe(heroSection);
      }

      startPixelLoop();
    }

    if (heroWhoamiBtn) {
      heroWhoamiBtn.addEventListener('click', () => {
        if (topWhoamiBtn) topWhoamiBtn.click();
      });
    }

    if (workBtn) {
      workBtn.addEventListener('click', () => {
        const hadOverlay = (projectPage && projectPage.classList.contains('is-open')) ||
                           (whoamiPage && whoamiPage.classList.contains('is-open'));
        if (projectPage && projectPage.classList.contains('is-open')) closeProjectPage();
        if (whoamiPage && whoamiPage.classList.contains('is-open')) closeWhoamiPage();
        const target = document.getElementById('v2-projects');
        if (target) {
          if (hadOverlay) {
            requestAnimationFrame(() => target.scrollIntoView({ behavior: 'smooth', block: 'start' }));
          } else {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }
      });
    }

    // --- ACT 2: SCROLL-SCRUBBED MANIFESTO + DELAYED EDITORIAL POPOVER ---
    const manifestoSection = document.getElementById('v2-manifesto');
    const manifestoTextEl = document.getElementById('v2-manifesto-text');
    const popoverEl = document.getElementById('v2-manifesto-popover');
    const popoverIdx = document.getElementById('v2-popover-idx');
    const popoverTitle = document.getElementById('v2-popover-title');
    const popoverBody = document.getElementById('v2-popover-body');

    let rebuildManifestoText = null;

    if (manifestoSection && manifestoTextEl) {
      const wrapWordsInNode = (node) => {
        if (node.nodeType === Node.TEXT_NODE) {
          const text = node.textContent;
          if (!text || !text.trim()) return;
          const frag = document.createDocumentFragment();
          const parts = text.split(/(\s+)/);
          parts.forEach((part) => {
            if (!part) return;
            if (/^\s+$/.test(part)) {
              frag.appendChild(document.createTextNode(part));
            } else {
              const span = document.createElement('span');
              span.className = 'v2-m-word';
              span.textContent = part;
              frag.appendChild(span);
            }
          });
          node.parentNode.replaceChild(frag, node);
        } else if (node.nodeType === Node.ELEMENT_NODE) {
          Array.from(node.childNodes).forEach(wrapWordsInNode);
        }
      };

      let allWords = [];
      let keySpans = [];
      let popoverDelayTimer = null;

      let ticking = false;
      function updateManifestoReveal() {
        ticking = false;
        const rect = manifestoSection.getBoundingClientRect();
        const vh = window.innerHeight || 800;
        const start = vh * 0.85;
        const end = vh * 0.22;
        const rawProgress = (start - rect.top) / Math.max(1, start - end);
        const progress = Math.max(0, Math.min(1, rawProgress));
        const litCount = Math.round(progress * allWords.length);

        allWords.forEach((w, idx) => {
          w.classList.toggle('is-lit', idx < litCount);
        });
      }

      function initManifestoWordsAndKeys() {
        Array.from(manifestoTextEl.childNodes).forEach(wrapWordsInNode);
        allWords = Array.from(manifestoTextEl.querySelectorAll('.v2-m-word'));
        keySpans = Array.from(manifestoTextEl.querySelectorAll('.v2-m-key'));

        keySpans.forEach((ks) => {
          ks.addEventListener('mouseenter', () => {
            if (popoverDelayTimer) clearTimeout(popoverDelayTimer);
            manifestoTextEl.classList.add('has-key-hover');
            keySpans.forEach((k) => k.classList.remove('is-key-active'));
            ks.classList.add('is-key-active');

            if (popoverEl) {
              popoverEl.classList.remove('is-visible');
              popoverDelayTimer = setTimeout(() => {
                if (popoverIdx) popoverIdx.textContent = ks.getAttribute('data-index') || '01';
                if (popoverTitle) popoverTitle.textContent = ks.getAttribute('data-title') || '';
                if (popoverBody) popoverBody.textContent = ks.getAttribute('data-note') || '';
                popoverEl.setAttribute('aria-hidden', 'false');
                popoverEl.classList.add('is-visible');
              }, 140);
            }
          });

          ks.addEventListener('mouseleave', () => {
            if (popoverDelayTimer) clearTimeout(popoverDelayTimer);
            manifestoTextEl.classList.remove('has-key-hover');
            ks.classList.remove('is-key-active');
            if (popoverEl) {
              popoverEl.classList.remove('is-visible');
              popoverEl.setAttribute('aria-hidden', 'true');
            }
          });
        });

        updateManifestoReveal();
      }

      rebuildManifestoText = (htmlStr) => {
        if (popoverDelayTimer) clearTimeout(popoverDelayTimer);
        manifestoTextEl.classList.remove('has-key-hover');
        if (popoverEl) {
          popoverEl.classList.remove('is-visible');
          popoverEl.setAttribute('aria-hidden', 'true');
        }
        manifestoTextEl.innerHTML = htmlStr;
        initManifestoWordsAndKeys();
      };

      initManifestoWordsAndKeys();

      window.addEventListener('scroll', () => {
        if (!ticking) {
          ticking = true;
          requestAnimationFrame(updateManifestoReveal);
        }
      }, { passive: true });

      window.addEventListener('resize', updateManifestoReveal);
    }

    // --- ACT 3: 3D CYLINDRICAL ROTATING CARD CAROUSEL + FLIP ---
    const carouselScene = document.getElementById('v2-carousel-scene');
    const carouselRing = document.getElementById('v2-carousel-ring');
    const closingContactBtn = document.getElementById('v2-closing-contact-btn');

    const carouselProjects = [
      {
        id: 'curi',
        num: '01',
        tag: 'SERVICE · UX/UI',
        label: 'The most challenging',
        title: 'CURÌ',
        desc: 'Dual-sided digital service connecting women in STEM with inclusive workplaces, with Valore D.',
        preview: 'assets/curi/website-macbook.png',
        contain: true
      },
      {
        id: 'biboo',
        num: '02',
        tag: 'PRODUCT · STARTUP',
        label: 'The one I loved most',
        title: 'BIBOO',
        desc: 'Startup concept for a network of secure, bookable urban bicycle parking stations.',
        preview: 'assets/biboo/station-phone-cutout.png',
        contain: true
      },
      {
        id: 'mia',
        num: '03',
        tag: 'SERVICE · RESEARCH',
        label: 'The hardest to frame',
        title: 'MIA',
        desc: 'First- and last-mile public mobility system for peri-urban transit in Milan-Brianza.',
        preview: 'assets/mia/mia-phone-render-official.png',
        contain: true
      },
      {
        id: 'sapizzedda',
        num: '04',
        tag: 'ART DIRECTION · BRAND',
        label: 'The most creative',
        title: 'SA PIZZEDDA',
        desc: 'Sardinian heritage street-food brand identity, visual system, and urban art direction.',
        preview: 'assets/sapizzedda/mannu-character-running.png',
        contain: true
      }
    ];

    if (carouselScene && carouselRing) {
      // Preload project preview images for instant flip reveal
      carouselProjects.forEach((p) => {
        const pre = new Image();
        pre.src = p.preview;
      });

      const slotsData = carouselProjects.concat(carouselProjects);
      const totalSlots = slotsData.length;
      const stepDeg = 360 / totalSlots;
      const prefersHover = window.matchMedia && window.matchMedia('(hover: hover)').matches;

      const slots = slotsData.map((proj, idx) => {
        const slotAngle = idx * stepDeg;
        const slotEl = document.createElement('div');
        slotEl.className = 'v2-carousel-slot';
        slotEl.style.setProperty('--slot-angle', slotAngle + 'deg');
        slotEl.setAttribute('data-project', proj.id);

        slotEl.innerHTML =
          '<div class="v2-card-flipper" tabindex="0" role="button" aria-label="Open project ' + proj.title + ': ' + proj.label + '">' +
            '<div class="v2-card-face is-front">' +
              '<div class="v2-card-front-top">' +
                '<span class="v2-card-front-num">' + proj.num + '</span>' +
                '<span class="v2-card-front-tag">' + proj.tag + '</span>' +
              '</div>' +
              '<p class="v2-card-front-label">' + proj.label + '</p>' +
              '<span class="v2-card-front-foot"><span>' + proj.title + '</span><span>↗</span></span>' +
            '</div>' +
            '<div class="v2-card-face is-back">' +
              '<div class="v2-card-back-media">' +
                '<img src="' + proj.preview + '" alt="' + proj.title + ' preview" class="v2-card-back-img' + (proj.contain ? ' is-contain' : '') + '" loading="eager" />' +
              '</div>' +
              '<div class="v2-card-back-body">' +
                '<div>' +
                  '<h3 class="v2-card-back-title">' + proj.title + '</h3>' +
                  '<p class="v2-card-back-desc">' + proj.desc + '</p>' +
                '</div>' +
                '<button type="button" class="v2-card-back-cta">Open case study <span aria-hidden="true">↗</span></button>' +
              '</div>' +
            '</div>' +
          '</div>';

        carouselRing.appendChild(slotEl);
        return { el: slotEl, flipper: slotEl.querySelector('.v2-card-flipper'), backBtn: slotEl.querySelector('.v2-card-back-cta'), angle: slotAngle, id: proj.id };
      });

      let currentAngle = 0;
      let targetAngle = 0;
      let isPointerDown = false;
      let didDrag = false;
      let isHovered = false;
      let isSceneVisible = true;
      let startX = 0;
      let startTargetAngle = 0;
      let wheelCooldown = 0;

      function clearAllFlips() {
        slots.forEach((s) => s.el.classList.remove('is-flipped'));
        isHovered = false;
      }

      function openCardProject(id) {
        clearAllFlips();
        openProjectPage(id);
      }

      if ('IntersectionObserver' in window) {
        const carouselObserver = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            isSceneVisible = entry.isIntersecting;
          });
        }, { threshold: 0.08 });
        carouselObserver.observe(carouselScene);
      }

      slots.forEach((slotObj) => {
        const { el, flipper, backBtn, id } = slotObj;

        el.addEventListener('mouseenter', () => {
          if (!prefersHover || didDrag || performance.now() < wheelCooldown || el.classList.contains('is-behind')) return;
          isHovered = true;
          el.classList.add('is-flipped');
        });

        el.addEventListener('mouseleave', () => {
          if (!prefersHover) return;
          el.classList.remove('is-flipped');
          isHovered = slots.some((s) => s.el.classList.contains('is-flipped'));
        });

        if (backBtn) {
          backBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            if (didDrag || el.classList.contains('is-behind')) return;
            openCardProject(id);
          });
        }

        if (flipper) {
          flipper.addEventListener('focus', () => {
            if (!el.classList.contains('is-behind')) {
              isHovered = true;
              el.classList.add('is-flipped');
            }
          });

          flipper.addEventListener('blur', () => {
            el.classList.remove('is-flipped');
            isHovered = slots.some((s) => s.el.classList.contains('is-flipped'));
          });

          flipper.addEventListener('click', (e) => {
            if (didDrag || el.classList.contains('is-behind')) return;
            const clickedBackCta = backBtn && (e.target === backBtn || backBtn.contains(e.target));
            if (!prefersHover && !clickedBackCta && !el.classList.contains('is-flipped')) {
              slots.forEach((s) => {
                if (s !== slotObj) s.el.classList.remove('is-flipped');
              });
              el.classList.add('is-flipped');
              isHovered = true;
              return;
            }
            openCardProject(id);
          });

          flipper.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              openCardProject(id);
            }
          });
        }
      });

      carouselScene.addEventListener('pointerdown', (e) => {
        if (window.innerWidth <= 780) return;
        if (e.button !== undefined && e.button !== 0 && e.pointerType === 'mouse') return;
        isPointerDown = true;
        didDrag = false;
        startX = e.clientX;
        startTargetAngle = targetAngle;
      });

      window.addEventListener('pointermove', (e) => {
        if (!isPointerDown) return;
        const dx = e.clientX - startX;
        if (!didDrag && Math.abs(dx) >= 10) {
          didDrag = true;
          carouselScene.classList.add('is-dragging');
          clearAllFlips();
        }
        if (didDrag) {
          targetAngle = startTargetAngle + dx * 0.28;
        }
      }, { passive: true });

      const endCarouselDrag = () => {
        if (!isPointerDown) return;
        isPointerDown = false;
        carouselScene.classList.remove('is-dragging');
        if (didDrag) {
          window.setTimeout(() => {
            didDrag = false;
          }, 60);
        }
      };

      window.addEventListener('pointerup', endCarouselDrag);
      window.addEventListener('pointercancel', endCarouselDrag);

      // Trackpad two-finger horizontal swipe scrolling directly on the carousel
      carouselScene.addEventListener('wheel', (e) => {
        const horiz = Math.abs(e.deltaX) > Math.abs(e.deltaY) && Math.abs(e.deltaX) > 1;
        const shiftedVert = e.shiftKey && Math.abs(e.deltaY) > 1;
        if (!horiz && !shiftedVert) return;

        e.preventDefault();
        const delta = horiz ? e.deltaX : e.deltaY;
        targetAngle -= delta * 0.22;
        wheelCooldown = performance.now() + 260;
        clearAllFlips();
      }, { passive: false });

      function animateCarousel() {
        if (window.innerWidth <= 780) {
          carouselRing.style.transform = '';
          slots.forEach((s) => s.el.classList.remove('is-behind'));
          requestAnimationFrame(animateCarousel);
          return;
        }
        if (isSceneVisible && !didDrag && !isHovered && performance.now() >= wheelCooldown) {
          targetAngle -= 0.045;
        }
        currentAngle += (targetAngle - currentAngle) * 0.1;
        carouselRing.style.transform = 'rotateY(' + currentAngle.toFixed(3) + 'deg)';

        slots.forEach((s) => {
          const rad = ((s.angle + currentAngle) * Math.PI) / 180;
          const facing = Math.cos(rad);
          const isBehind = facing < 0.22;
          s.el.classList.toggle('is-behind', isBehind);
          if (isBehind && s.el.classList.contains('is-flipped')) {
            s.el.classList.remove('is-flipped');
            if (isHovered) {
              isHovered = slots.some((other) => other.el.classList.contains('is-flipped'));
            }
          }
        });

        requestAnimationFrame(animateCarousel);
      }

      requestAnimationFrame(animateCarousel);
    }

    if (closingContactBtn) {
      closingContactBtn.addEventListener('click', () => {
        if (contactsBtn) contactsBtn.click();
      });
    }

    // Who am I: "Go up ↑" buttons smoothly scroll overlay back to top
    document.querySelectorAll('.ab-go-up-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (whoamiPage) {
          whoamiPage.scrollTo({ top: 0, behavior: 'smooth' });
        }
      });
    });

    // Who am I: click/tap toggle for the interactive 3D flip cards
    document.querySelectorAll('.ab-flip-card').forEach((card) => {
      card.addEventListener('click', () => {
        card.classList.toggle('is-flipped');
      });
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          card.classList.toggle('is-flipped');
        }
      });
    });

    // --- EN / IT BILINGUAL SWITCHER (STEP 1: HOME, ABOUT ME, CONTACTS) ---
    const langToggleBtn = document.getElementById('lang-toggle-btn');
    const I18N = {
      en: {
        navWork: 'Selected work',
        navAbout: 'About me',
        navContacts: 'Contacts',
        heroBio: "Hi, I'm <strong>Silvia Emuli</strong>.<br>Strategic Service &amp; Digital Product Designer.",
        scrollPill: '<span aria-hidden="true">↓</span> Scroll',
        pillarTitles: ['How I frame', 'How I collaborate', 'Where I thrive'],
        pillarCopies: [
          'I step back before jumping in. I need to see the full system, question the brief, and understand what is actually broken.',
          'I naturally work across boundaries, keeping teams, clients, and real-world constraints moving in the same direction.',
          'Complex challenges starting from zero, especially in spaces like Healthcare and Mobility where thoughtful design genuinely matters.'
        ],
        manifestoParts: ['Coming from ', ' I still care about ', ' balancing ', ' with ', ''],
        manifestoKeys: [
          {
            text: 'physical design into digital systems,',
            note: 'Trained in Industrial Design before moving into Product Service Systems, I keep strategy grounded in tangible reality.'
          },
          {
            text: 'how things work in real hands,',
            note: 'Whether it is a digital flow or a physical touchpoint, clarity only counts when someone actually uses it.'
          },
          {
            text: 'honest human needs',
            note: 'Listening closely to what genuinely helps people, without adding friction or over-designing.'
          },
          {
            text: 'constraints that actually hold up.',
            note: 'Checking viability, budgets, and partnerships so ideas survive outside a slide deck.'
          }
        ],
        postCta: 'About me <span aria-hidden="true">↗</span>',
        selectedWorkTitle: 'Selected work',
        carousel: {
          curi: {
            label: 'The most challenging',
            desc: 'Dual-sided digital service connecting women in STEM with inclusive workplaces, with Valore D.'
          },
          biboo: {
            label: 'The one I loved most',
            desc: 'Startup concept for a network of secure, bookable urban bicycle parking stations.'
          },
          mia: {
            label: 'The hardest to frame',
            desc: 'First- and last-mile public mobility system for peri-urban transit in Milan-Brianza.'
          },
          sapizzedda: {
            label: 'The most creative',
            desc: 'Sardinian heritage street-food brand identity, visual system, and urban art direction.'
          }
        },
        openCaseStudy: 'Open case study <span aria-hidden="true">↗</span>',
        closingHeading: 'Have a challenge<br>in mind?',
        closingCta: 'Contacts <span aria-hidden="true">↗</span>',
        aboutMeta: 'Based in Milan · Italian, English, Polish',
        aboutLead: "Hi, I'm <strong>Silvia</strong>. I studied at <strong>Politecnico di Milano</strong> (BSc in Industrial Design and MSc in Product Service System Design), and today I work across systems, digital products, and strategy. Before jumping into solutions, I like to sit with the mess for a moment, listen to what people actually struggle with, check what can realistically survive, and shape things that quietly work in everyday life, especially in <strong>Healthcare</strong> and <strong>Mobility</strong>.",
        pillSkills: 'Skills & tools',
        pillBeyond: 'Beyond design',
        skillsHeading: 'skills and tools',
        skillsSub: 'My strengths and my tools',
        skillsDesc: [
          'Breaking down complex, ambiguous briefs into clear root issues and structured design directions.',
          'Crafting intuitive digital flows, interfaces, and interactive prototypes shaped around real user behavior.',
          'Testing economic viability, partnerships, and trade-offs so ideas actually hold up outside a slide deck.',
          'Acting as the glue across multidisciplinary teams and stakeholders, turning complex choices into shared clarity.'
        ],
        beyondHeading: 'beyond design',
        beyondSub: 'Discover who I am outside of design',
        beyondDesc: [
          'Experimenting with my DJ controller, mixing tracks and discovering new genres to express creativity and switch off.',
          'Collaborating with emerging artists to shape visual identity, communication, and creative direction beyond traditional projects.',
          'Motorcycles and anything on two or four wheels first brought me into design, and still remain one of my strongest creative drives.'
        ],
        goUp: 'Go up',
        contactsTitle: 'GET IN TOUCH',
        copyLabel: 'Copy'
      },
      it: {
        navWork: 'Progetti',
        navAbout: 'Chi sono',
        navContacts: 'Contatti',
        heroBio: 'Ciao, sono <strong>Silvia Emuli</strong>.<br>Strategic Service &amp; Digital Product Designer.',
        scrollPill: '<span aria-hidden="true">↓</span> Scorri',
        pillarTitles: ['Approccio', 'Nel team', 'Dove do il meglio'],
        pillarCopies: [
          'Prima di passare alle soluzioni faccio un passo indietro: voglio vedere il sistema intero, mettere in discussione il brief e capire cosa non funziona davvero.',
          'Lavoro con naturalezza tra mondi diversi, tenendo team, clienti e vincoli reali allineati nella stessa direzione.',
          'Sfide complesse da costruire da zero, soprattutto in ambiti come Healthcare e Mobility dove un buon design fa davvero la differenza.'
        ],
        manifestoParts: ['Partendo dal ', ' mi sta ancora a cuore ', ' bilanciando ', ' con ', ''],
        manifestoKeys: [
          {
            text: 'design di prodotto fino ai sistemi digitali,',
            note: 'Formata in Industrial Design prima di passare al Product Service System Design, tengo la strategia ancorata alla realtà concreta.'
          },
          {
            text: 'come le cose funzionano nella realtà,',
            note: 'Che sia un flusso digitale o un touchpoint fisico, la chiarezza conta solo quando qualcuno lo usa davvero.'
          },
          {
            text: 'bisogni umani autentici',
            note: 'Ascoltare da vicino cosa aiuta davvero le persone, senza aggiungere attriti o progettare più del necessario.'
          },
          {
            text: 'vincoli che reggono davvero.',
            note: 'Verificare sostenibilità, budget e partnership affinché le idee sopravvivano fuori dalle slide.'
          }
        ],
        postCta: 'Chi sono <span aria-hidden="true">↗</span>',
        selectedWorkTitle: 'Progetti selezionati',
        carousel: {
          curi: {
            label: 'La sfida più grande',
            desc: 'Servizio digitale dual-sided che connette donne nelle discipline STEM con aziende inclusive, con Valore D.'
          },
          biboo: {
            label: 'Quello che ho amato di più',
            desc: 'Concept di startup per una rete di stazioni urbane sicure e prenotabili per il parcheggio bici.'
          },
          mia: {
            label: 'Il più complesso',
            desc: 'Sistema di mobilità pubblica di primo e ultimo miglio per il territorio Milano-Brianza.'
          },
          sapizzedda: {
            label: 'Il più creativo',
            desc: 'Identità visiva, sistema di brand e Art Direction urbana per uno street food della tradizione sarda.'
          }
        },
        openCaseStudy: 'Apri caso studio <span aria-hidden="true">↗</span>',
        closingHeading: 'Hai una sfida<br>in mente?',
        closingCta: 'Contatti <span aria-hidden="true">↗</span>',
        aboutMeta: 'Milano · Italiano, Inglese, Polacco',
        aboutLead: 'Ciao, sono <strong>Silvia</strong>. Ho studiato al <strong>Politecnico di Milano</strong> (Triennale in Industrial Design e Magistrale in Product Service System Design) e oggi lavoro tra sistemi, prodotti digitali e strategia. Prima di passare alle soluzioni, mi piace restare un momento dentro la complessità, ascoltare cosa frena davvero le persone, verificare cosa può sopravvivere nel mondo reale e dare forma a cose che funzionano con naturalezza nella vita di tutti i giorni, soprattutto in <strong>Healthcare</strong> e <strong>Mobility</strong>.',
        pillSkills: 'Skills & tools',
        pillBeyond: 'Oltre il design',
        skillsHeading: 'skills and tools',
        skillsSub: 'I miei punti di forza e gli strumenti che uso',
        skillsDesc: [
          'Scomporre brief complessi e ambigui per individuare il problema reale e tracciare direzioni progettuali chiare.',
          'Progettare flussi digitali intuitivi, interfacce e prototipi interattivi costruiti attorno ai comportamenti reali.',
          'Verificare sostenibilità economica, partnership e compromessi affinché le idee reggano fuori dalle slide.',
          'Fare da collante tra team multidisciplinari e stakeholder, trasformando decisioni complesse in chiarezza condivisa.'
        ],
        beyondHeading: 'oltre il design',
        beyondSub: 'Scopri chi sono fuori dal design',
        beyondDesc: [
          'Sperimento con la mia console da DJ, mixando tracce e scoprendo nuovi generi per esprimere creatività e staccare la mente.',
          'Collaboro con artisti emergenti per costruire identità visiva, comunicazione e direzione creativa oltre i progetti tradizionali.',
          'Le moto e tutto ciò che si muove su due o quattro ruote mi hanno portata nel design, e restano una delle mie più grandi spinte creative.'
        ],
        goUp: 'Torna su',
        contactsTitle: 'CONTATTI',
        copyLabel: 'Copia'
      }
    };

    function applyLanguage(lang) {
      const t = I18N[lang] || I18N.en;
      window.__portfolioLang = lang;
      document.documentElement.setAttribute('lang', lang);
      try { localStorage.setItem('portfolio_lang', lang); } catch (_) {}

      if (langToggleBtn) {
        langToggleBtn.querySelectorAll('.v2-lang-opt').forEach((opt) => {
          opt.classList.toggle('is-active', opt.getAttribute('data-lang') === lang);
        });
      }

      if (workBtn) workBtn.textContent = t.navWork;
      if (topWhoamiBtn) topWhoamiBtn.textContent = t.navAbout;
      if (contactsBtn) contactsBtn.textContent = t.navContacts;

      const heroBioEl = document.querySelector('.v2-poster-bio');
      if (heroBioEl) heroBioEl.innerHTML = t.heroBio;
      if (cursorScrollPill) cursorScrollPill.innerHTML = t.scrollPill;

      document.querySelectorAll('.v2-pillar-card').forEach((card, i) => {
        const h = card.querySelector('.v2-pillar-card-title');
        const p = card.querySelector('.v2-pillar-card-copy');
        if (h && t.pillarTitles[i]) h.textContent = t.pillarTitles[i];
        if (p && t.pillarCopies[i]) p.textContent = t.pillarCopies[i];
      });

      if (rebuildManifestoText) {
        const htmlManifesto =
          t.manifestoParts[0] +
          t.manifestoKeys.map((kd, i) => {
            const safeNote = kd.note.replace(/"/g, '&quot;');
            return '<span class="v2-m-key" data-index="0' + (i + 1) + '" data-note="' + safeNote + '">' + kd.text + '</span>' + (t.manifestoParts[i + 1] || '');
          }).join('');
        rebuildManifestoText(htmlManifesto);
      }

      if (heroWhoamiBtn) heroWhoamiBtn.innerHTML = t.postCta;

      const projHeading = document.querySelector('.v2-projects-title');
      if (projHeading) projHeading.textContent = t.selectedWorkTitle;

      document.querySelectorAll('.v2-carousel-slot').forEach((slotEl) => {
        const pid = slotEl.getAttribute('data-project');
        const cd = pid && t.carousel[pid];
        if (!cd) return;
        const frontLabel = slotEl.querySelector('.v2-card-front-label');
        const backDesc = slotEl.querySelector('.v2-card-back-desc');
        const backCta = slotEl.querySelector('.v2-card-back-cta');
        if (frontLabel) frontLabel.textContent = cd.label;
        if (backDesc) backDesc.textContent = cd.desc;
        if (backCta) backCta.innerHTML = t.openCaseStudy;
      });

      const closeH = document.querySelector('.v2-closing-heading');
      if (closeH) closeH.innerHTML = t.closingHeading;
      if (closingContactBtn) closingContactBtn.innerHTML = t.closingCta;

      const abMeta = document.querySelector('.ab-intro-meta');
      if (abMeta) abMeta.textContent = t.aboutMeta;
      const abLead = document.querySelector('.ab-intro-lead');
      if (abLead) abLead.innerHTML = t.aboutLead;

      const navPills = document.querySelectorAll('#ab-hero-pills-nav .pill-text');
      if (navPills[0]) navPills[0].textContent = t.pillSkills;
      if (navPills[1]) navPills[1].textContent = t.pillBeyond;

      const skillsH = document.querySelector('#ab-what-i-use .aim-section-heading');
      const skillsS = document.querySelector('#ab-what-i-use .ab-section-sub');
      if (skillsH) skillsH.textContent = t.skillsHeading;
      if (skillsS) skillsS.textContent = t.skillsSub;

      document.querySelectorAll('#ab-what-i-use .ab-flip-desc').forEach((el, i) => {
        if (t.skillsDesc[i]) el.textContent = t.skillsDesc[i];
      });

      const beyondH = document.querySelector('#ab-beyond-design .aim-section-heading');
      const beyondS = document.querySelector('#ab-beyond-design .ab-section-sub');
      if (beyondH) beyondH.textContent = t.beyondHeading;
      if (beyondS) beyondS.textContent = t.beyondSub;

      document.querySelectorAll('#ab-beyond-design .ab-flip-desc').forEach((el, i) => {
        if (t.beyondDesc[i]) el.textContent = t.beyondDesc[i];
      });

      document.querySelectorAll('.ab-go-up-btn .pill-text').forEach((el) => {
        el.textContent = t.goUp;
      });

      const cTitle = document.querySelector('.contacts-minimal-title');
      if (cTitle) cTitle.textContent = t.contactsTitle;
      const cCopy = document.getElementById('copy-email-label');
      if (cCopy && (cCopy.textContent === 'Copy' || cCopy.textContent === 'Copia')) {
        cCopy.textContent = t.copyLabel;
      }

      const lbReset = document.getElementById('lightbox-zoom-reset');
      const lbClose = document.getElementById('lightbox-close-btn');
      if (lbReset) lbReset.textContent = lang === 'it' ? 'Ripristina' : 'Reset';
      if (lbClose) lbClose.textContent = lang === 'it' ? 'Chiudi [ESC] ✕' : 'Close [ESC] ✕';

      // If a case study overlay is currently open, re-render it live in the new language keeping scroll position
      if (projectPage && projectPage.classList.contains('is-open') && currentProjectId) {
        const savedScroll = projectPage.scrollTop;
        openProjectPage(currentProjectId);
        projectPage.scrollTo({ top: savedScroll, behavior: 'instant' });
      }
    }

    if (langToggleBtn) {
      let savedLang = 'en';
      try {
        const stored = localStorage.getItem('portfolio_lang');
        if (stored === 'it' || stored === 'en') savedLang = stored;
      } catch (_) {}
      applyLanguage(savedLang);

      langToggleBtn.addEventListener('click', () => {
        const nextLang = (window.__portfolioLang || 'en') === 'en' ? 'it' : 'en';
        applyLanguage(nextLang);
      });
    }

    // --- SMART HEADROOM TOP BAR (HIDE ON SCROLL DOWN, REVEAL WITH FROSTED BACKDROP ON SCROLL UP) ---
    const topBarEl = document.getElementById('top-bar');
    if (topBarEl) {
      let lastWinY = window.scrollY || 0;
      let lastWhoamiY = 0;
      let lastProjY = 0;

      function updateSmartBar(currentY, prevY) {
        const delta = currentY - prevY;
        if (currentY <= 36) {
          topBarEl.classList.remove('is-hidden', 'is-scrolled');
          return currentY;
        }
        topBarEl.classList.add('is-scrolled');
        if (delta > 8 && currentY > 90) {
          topBarEl.classList.add('is-hidden');
        } else if (delta < -6) {
          topBarEl.classList.remove('is-hidden');
        }
        return currentY;
      }

      window.addEventListener('scroll', () => {
        if ((whoamiPage && whoamiPage.classList.contains('is-open')) || (projectPage && projectPage.classList.contains('is-open'))) return;
        lastWinY = updateSmartBar(window.scrollY || 0, lastWinY);
      }, { passive: true });

      if (whoamiPage) {
        whoamiPage.addEventListener('scroll', () => {
          lastWhoamiY = updateSmartBar(whoamiPage.scrollTop || 0, lastWhoamiY);
        }, { passive: true });
      }

      if (projectPage) {
        projectPage.addEventListener('scroll', () => {
          lastProjY = updateSmartBar(projectPage.scrollTop || 0, lastProjY);
        }, { passive: true });
      }
    }
  })();

});
