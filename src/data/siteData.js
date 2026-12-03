/**
 * BSA Packaging — Centralized Business Data & Configuration
 *
 * Edit this single file to update copy, contact numbers, technical specs,
 * media paths, client reviews, and form options without modifying components.
 */

export const siteData = {
  company: {
    name: "BSA Packaging",
    legalName: "BSA Packaging",
    badge: "GST Registered Flexible Packaging Specialist",
    gstin: "09ANYPB9514B1ZU",
    headquarters: "Greater Noida (West), Gautam Buddha Nagar, U.P.",
    serviceAreas: "Delhi NCR • Gujarat • Pan-India",
    address: {
      facility: "KHA-832, Khera Chauganpur",
      area: "Greater Noida (West), Gautam Buddha Nagar",
      state: "U.P.-201306",
      full: "KHA-832, Khera Chauganpur, Greater Noida (West), Gautam Buddha Nagar, U.P.-201306",
      mapQuery: "Gitanjali India Trevals, Khera Chauganpur, Greater Noida West, Uttar Pradesh 201306",
      landmark: "Right beside Gitanjali India Trevals & Golden Dream Vista",
      country: "India",
      googleMapsUrl: "https://maps.app.goo.gl/JaiadmsL8spYnFdc6",
      coordinates: {
        lat: 28.5509,
        lng: 77.4594
      }
    },
    contact: {
      phone: "+91 98682 26908",
      phoneRaw: "+919868226908",
      whatsappNumber: "919868226908",
      whatsappFormatted: "+91 98682 26908",
      whatsappDefaultText: "Hello BSA Packaging, I am inquiring about spout trading (own mould), spout fixing, or job work services. Please share quotation and sample details.",
      email: "inquiry@bsapackaging.com",
      salesEmail: "sales@bsapackaging.com",
      workingHours: "Mon – Sat: 9:00 AM – 7:00 PM IST"
    },
    web3FormsKey: "YOUR_WEB3FORMS_ACCESS_KEY_HERE"
  },

  hero: {
    preBadge: "Own-Mould Spout Trading & Pouch Sealing",
    title: "Own-Mould Spout Trading, Precision Fixing & Pan-India Job Work",
    subtitle: "Bulk spout supply from our own proprietary moulds, leak-proof hot & cold pouch sealing in Greater Noida (West), and on-site job work across Delhi NCR, Gujarat & Pan-India.",
    trustStrip: [
      { label: "Own-Mould Spouts", subtext: "In-house mould spout trading", highlight: "Direct Supply" },
      { label: "Hot + Cold Seal", subtext: "Zero-leak dual-press weld", highlight: "Precision" },
      { label: "GST Registered", subtext: "GSTIN: 09ANYPB9514B1ZU", highlight: "Verified B2B" },
      { label: "Pan-India Reach", subtext: "Delhi NCR • Gujarat • Nationwide", highlight: "On-Site Crew" }
    ],
    ctaPrimary: "Request Bulk Quote",
    ctaSecondary: "View Sample Pouches",
    ctaWhatsApp: "WhatsApp Us",
    showcaseImage: {
      src: "/assets/products/showroom-display.jpg",
      alt: "BSA Packaging Greater Noida sample showroom displaying sealed spouted pouches across FMCG, food, and homecare brands",
      caption: "Greater Noida (West) Showroom • 50+ Sealed Pouch Formats"
    }
  },

  factoryShowcase: {
    badge: "How Sealing Works",
    title: "Visualizing Our 2-Step Leak-Proof Welding",
    description: "Watch how our automated hot press and instant cold lock bond spout boats to laminated pouches without pinholes or leaks.",
    video: {
      videoUrl: "/assets/bsa-factory-tour.mp4",
      posterUrl: "/assets/bsa-factory-poster.jpg",
      badgeText: "Factory Floor Tour",
      duration: "0:45 Showcase",
      caption: "Automated pneumatic spout sealing lines running production batches in Greater Noida (West)."
    },
    metrics: [
      { value: "Own Mould", label: "Spout Trading", desc: "Consistent virgin PP/PE supply" },
      { value: "Hot Press", label: "Thermal Fusion", desc: "Calibrated high-temp weld" },
      { value: "100%", label: "Cold Lock", desc: "Leak-tested polymer seam" },
      { value: "30 Lakhs+", label: "Monthly Spout Fixing", desc: "Scalable contract capacity" }
    ],
    sealingSteps: [
      {
        step: "01",
        title: "High-Temp Hot Press",
        time: "Stage 01 • Heating",
        desc: "Heated jaws fuse the spout boat ribs into the pouch film.",
        badge: "Thermal Fusion"
      },
      {
        step: "02",
        title: "Instant Cold Press Lock",
        time: "Immediate Quench",
        desc: "Chilled clamp sets the polymer joint flat with zero pinholes.",
        badge: "Polymer Lock"
      },
      {
        step: "03",
        title: "Leak-Proof Finish",
        time: "Drop & Burst Checked",
        desc: "Ready for viscous sauces, juices, detergents, and transit.",
        badge: "Quality Checked"
      }
    ],
    weldProof: [
      {
        src: "/assets/products/spout-red-weld-boat.jpg",
        alt: "Macro view of multi-ribbed gridded spout weld boat base",
        title: "1. Gridded Weld Boat",
        desc: "Multi-ribbed boat channels melt cleanly under hot press."
      },
      {
        src: "/assets/products/pouch-silver-corner-weld.jpg",
        alt: "Close-up of white screw-cap spout welded cleanly onto the diagonal corner of a silver metallic barrier pouch",
        title: "2. Clean Corner Seal",
        desc: "Wrinkle-free weld on foil & laminated pouches."
      }
    ]
  },

  businessPillars: {
    badge: "3 Core Services",
    title: "Complete Spout Solutions for Every Plant",
    subtitle: "Buy spouts from our own moulds, outsource pouch sealing to our unit, or bring our team to your factory.",
    pillars: [
      {
        id: "spout-trading",
        tag: "01 • Spout Trading",
        title: "Own-Mould Spout Trading",
        subtitle: "Proprietary Moulds • Bulk Supply",
        badge: "Direct From Our Moulds",
        image: "/assets/products/spout-screw-cap-assembled.jpg",
        imageAlt: "Own-mould manufactured food-grade spout with ribbed screw cap",
        desc: "Now trading high-grade spouts produced with our own proprietary moulds in virgin PP/PE.",
        workflow: [
          { step: "1", title: "Pick Neck Size", desc: "8.5mm to 28mm diameters." },
          { step: "2", title: "Choose Closure", desc: "Screw-cap, flip-top, or anti-choke." },
          { step: "3", title: "Custom Colors", desc: "Natural, white, red, blue & custom." },
          { step: "4", title: "Pan-India Dispatch", desc: "Assembled or loose bulk cartons." }
        ],
        highlights: [
          "Consistent boat dimensions from our own moulds",
          "100% virgin food-grade PP / HDPE",
          "Ready bulk stock for fast dispatch"
        ],
        ctaText: "Order Bulk Spouts"
      },
      {
        id: "in-house",
        tag: "02 • In-House Fixing",
        title: "In-House Pouch Spout Fixing",
        subtitle: "Greater Noida (West) Unit",
        badge: "Zero Machine Capex",
        image: "/assets/products/pouch-silver-corner-weld.jpg",
        imageAlt: "In-house heat-sealed spouted silver foil pouch",
        desc: "Send your empty pouches to us—we supply spouts, seal them with dual-press precision, and ship back.",
        workflow: [
          { step: "1", title: "Send Pouches", desc: "Ship printed or plain pouches." },
          { step: "2", title: "Add Our Spouts", desc: "Matched mm neck & color." },
          { step: "3", title: "Hot + Cold Seal", desc: "Automated leak-proof weld." },
          { step: "4", title: "Ready to Fill", desc: "Boxed & dispatched back." }
        ],
        highlights: [
          "No sealing machine investment needed",
          "Clean food-grade batch handling",
          "Fast NCR & North India turnaround"
        ],
        ctaText: "Book In-House Fixing"
      },
      {
        id: "on-site",
        tag: "03 • On-Site Job Work",
        title: "Pan-India On-Site Job Work",
        subtitle: "Our Crew at Your Factory",
        badge: "Zero Transit Damage",
        image: "/assets/products/pouches-fmcg-homecare.jpg",
        imageAlt: "High-volume FMCG spouted pouches sealed via contract job work",
        desc: "For high-volume runs, our trained technicians operate directly inside your plant anywhere in India.",
        workflow: [
          { step: "1", title: "Share Schedule", desc: "Confirm volume & location." },
          { step: "2", title: "Crew Mobilizes", desc: "Operators & tooling arrive." },
          { step: "3", title: "On-Floor Sealing", desc: "Beside your filling line." },
          { step: "4", title: "Direct Filling", desc: "Zero two-way freight cost." }
        ],
        highlights: [
          "Active across Gujarat & Delhi NCR",
          "Eliminates interstate freight & scuffing",
          "Dedicated floor supervisor & QC"
        ],
        ctaText: "Book On-Site Crew"
      }
    ]
  },

  spoutCatalog: {
    badge: "Spout Inventory",
    title: "Spouts & Supply Configurations",
    subtitle: "Available via our own-mould spout trading and ready for in-house or on-site sealing.",
    types: [
      {
        id: "screw-cap",
        name: "Standard Screw-Cap Spouts",
        tag: "Own-Mould & Imported",
        image: "/assets/products/spout-screw-cap-assembled.jpg",
        imageAlt: "White ribbed screw-cap spout with tamper-evident ring and translucent multi-ribbed canoe weld boat",
        highlight: "Tamper-Evident Ring",
        description: "Multi-thread screw cap with break-away tamper ring for sauces, pastes, detergents, and oils.",
        specs: [
          { label: "Neck Sizes", value: "8.5mm, 10mm, 15mm, 16mm, 20mm, 22mm, 28mm" },
          { label: "Material", value: "Virgin Food-Grade HDPE / PP (Own Mould)" },
          { label: "Colors", value: "White, Natural, Red, Blue, Yellow, Custom" },
          { label: "Films", value: "PET/PE, Foil, Kraft/PE, BOPP" }
        ],
        applications: ["Ketchups & Sauces", "Detergents", "Juices", "Edible Oil", "Agro Packs"]
      },
      {
        id: "flip-top",
        name: "Flip-Top Spouts (Anti-Loss)",
        tag: "Chaayos-Style Convenience",
        image: "/assets/products/spout-flip-top-studio.jpg",
        imageAlt: "White living-hinge flip-top spout shown open, highlighting tethered snap lid and sealing plug",
        highlight: "No Lost Caps",
        featuredBadge: "Zero Loose Caps",
        description: "One-piece tethered hinged lid stays attached to the spout and snaps shut cleanly—eliminating lost loose caps.",
        specs: [
          { label: "Neck Sizes", value: "10mm, 15mm, 18mm" },
          { label: "Material", value: "Living-Hinge Polypropylene (PP)" },
          { label: "Closure", value: "Tethered Flip-Top with Snap Seal" },
          { label: "Advantage", value: "One-hand pour, cap never gets lost" }
        ],
        applications: ["Chai & Coffee", "Juices", "Mayonnaise", "Handwash", "Travel Packs"]
      }
    ],
    specialtyCaps: [
      {
        id: "custom-boat",
        name: "Custom-Color Spouts & Gridded Boats",
        tag: "Own-Mould Color Matching",
        image: "/assets/products/spout-red-weld-boat.jpg",
        imageAlt: "Red spout nozzle with perforated gridded canoe weld boat for precision heat sealing",
        desc: "Custom-colored nozzles with multi-grid canoe boats for fast, uniform melt-flow."
      },
      {
        id: "anti-choke",
        name: "Anti-Choke / Easy-Grip Flower Caps",
        tag: "Child-Safe & Easy Twist",
        image: "/assets/products/spout-anti-choke-cap.jpg",
        imageAlt: "Top view of wide white butterfly anti-choke easy-grip spout cap",
        desc: "Wide winged cap prevents accidental swallowing and twists open effortlessly with wet hands."
      }
    ],
    configurations: [
      {
        id: "assembled",
        name: "Assembled Spouts",
        image: "/assets/products/spout-screw-cap-assembled.jpg",
        imageAlt: "Assembled spout with ribbed screw cap pre-attached to the weld boat",
        subtext: "Cap Pre-Attached to Nozzle",
        recommendedFor: "Bottom-Fill or Side-Gusset Lines",
        desc: "Supplied capped. Fill through the open bottom seam, then heat-seal the bottom closed.",
        advantages: [
          "No capping machine needed",
          "Dust-free interior during transit",
          "Fast manual or semi-auto filling"
        ],
        badge: "Bottom-Fill Ready"
      },
      {
        id: "unassembled",
        name: "Unassembled Spouts",
        image: "/assets/products/spout-red-weld-boat.jpg",
        imageAlt: "Unassembled red spout nozzle and weld boat ready for top-fill pouch sealing",
        subtext: "Nozzle & Caps Supplied Separately",
        recommendedFor: "Automated Top-Spout Filling Lines",
        desc: "Nozzle welded open; loose caps supplied separately for your rotary capping head.",
        advantages: [
          "High-speed top-spout liquid dosing",
          "Built for viscous sauces & pastes",
          "Fits automated rotary cappers"
        ],
        badge: "Top-Fill Ready"
      }
    ]
  },

  industries: {
    badge: "What We Pack",
    title: "Pouch Formats & Industries",
    subtitle: "Visual overview of compatible pouch films and product categories we seal daily.",
    categories: [
      { name: "Juices & Beverages", icon: "CupSoda", desc: "Pulps, RTD tea, energy drinks" },
      { name: "Mayonnaise & Sauces", icon: "Utensils", desc: "Mayo, dressings, dips" },
      { name: "Ketchups & Pastes", icon: "Flame", desc: "Ketchup, ginger-garlic paste" },
      { name: "Handwash & Soaps", icon: "Sparkles", desc: "Handwash refills, sanitizers" },
      { name: "Dishwash & Cleaners", icon: "Droplets", desc: "Dishwash gels, floor cleaners" },
      { name: "Liquid Detergents", icon: "Shirt", desc: "Laundry wash, conditioners" },
      { name: "Personal Care", icon: "Smile", desc: "Shampoos, lotions, scrubs" },
      { name: "Auto & Chemicals", icon: "ShieldAlert", desc: "Coolants, sealants, adhesives" },
      { name: "Seeds & Agro", icon: "Sprout", desc: "Flax seeds, bio-fertilizers" }
    ],
    pouchFormats: [
      {
        name: "Stand-Up Pouches (Doypack)",
        image: "/assets/products/pouches-fmcg-homecare.jpg",
        imageAlt: "Printed stand-up retail pouches with corner and top spouts",
        desc: "Corner or top-center spouts on retail stand-up pouches.",
        badge: "Corner & Top"
      },
      {
        name: "Pre-Spouting Blank Films",
        image: "/assets/products/pouches-blank-standup.jpg",
        imageAlt: "Unspouted blank white laminated stand-up pouches",
        desc: "Empty customer pouches before precision cutting & welding.",
        badge: "Pre-Made Films"
      },
      {
        name: "Silver Foil Barrier Pouches",
        image: "/assets/products/pouch-silver-corner-weld.jpg",
        imageAlt: "Plain silver aluminum foil barrier pouch with corner spout",
        desc: "High-barrier metallic foil pouches with diagonal welds.",
        badge: "High Barrier"
      },
      {
        name: "Plain & Bulk Refills",
        image: "/assets/products/pouches-plain-industrial.jpg",
        imageAlt: "Assortment of plain white, silver, and industrial refill pouches",
        desc: "100ml to 5L plain white & industrial bulk pouches.",
        badge: "100ml – 5L"
      }
    ]
  },

  sampleGallery: {
    badge: "Sample Showcase",
    title: "Real Spouted Pouches From Our Showroom",
    subtitle: "Click any photo to inspect corner vs. top spout placement, cap styles, and pouch finishes.",
    categories: ["All", "Food & Sauces", "Homecare & Personal Care", "Plain & Industrial", "Spouts & Closures"],
    items: [
      {
        id: "gal-sauces-chutney",
        category: "Food & Sauces",
        title: "Sauces, Chutneys & Mayonnaise",
        placement: "Top-Center Spout",
        desc: "Soy & chilli sauces, Kissan chutneys, Veeba mayo, and glossy refill pouches.",
        src: "/assets/products/pouches-sauces-chutney.jpg"
      },
      {
        id: "gal-fmcg-homecare",
        category: "Homecare & Personal Care",
        title: "Body Wash, Handwash & Mayo",
        placement: "Corner & Top Spouts",
        desc: "Vivel body wash, Dettol Mega Saver, FunFoods sauce & mayo pouches.",
        src: "/assets/products/pouches-fmcg-homecare.jpg"
      },
      {
        id: "gal-mayo-vim-grace",
        category: "Homecare & Personal Care",
        title: "Mayo, Dishwash & Handwash",
        placement: "Corner & Top-Left Spouts",
        desc: "Veeba mayonnaise, HopHop ketchup, Grace handwash, and Vim dishwash gel.",
        src: "/assets/products/pouches-mayo-vim-grace.jpg"
      },
      {
        id: "gal-ketchup-auto",
        category: "Food & Sauces",
        title: "Ketchups, Pastes & Auto Liquids",
        placement: "Top & Corner Welds",
        desc: "Tomato ketchup, ginger-garlic paste, Lifebuoy refill, and Seal-O-Tyre.",
        src: "/assets/products/pouches-ketchup-paste-auto.jpg"
      },
      {
        id: "gal-seeds-pastes",
        category: "Food & Sauces",
        title: "Flax Seeds & Spice Pastes",
        placement: "Corner Pouring Spouts",
        desc: "Dry seed mixes, flax seeds, and ginger/turmeric culinary pastes.",
        src: "/assets/products/pouches-seeds-pastes.jpg"
      },
      {
        id: "gal-detergent-care",
        category: "Homecare & Personal Care",
        title: "Detergent, Conditioner & Coffee",
        placement: "Angled Corner & Top Spouts",
        desc: "Nysa handwash, Dorron detergent, matte conditioner, and Rec Pak coffee.",
        src: "/assets/products/pouches-detergent-conditioner.jpg"
      },
      {
        id: "gal-silver-foil",
        category: "Plain & Industrial",
        title: "Plain Silver Foil Barrier Pouch",
        placement: "45° Diagonal Corner Weld",
        desc: "Wrinkle-free corner weld on multi-layer aluminum barrier laminate.",
        src: "/assets/products/pouch-silver-corner-weld.jpg"
      },
      {
        id: "gal-plain-industrial",
        category: "Plain & Industrial",
        title: "Plain White & Industrial Pouches",
        placement: "Retail to Bulk Refills",
        desc: "Plain unprinted white, silver foil, and heavy industrial refill pouches.",
        src: "/assets/products/pouches-plain-industrial.jpg"
      },
      {
        id: "gal-flip-top-desk",
        category: "Spouts & Closures",
        title: "Flip-Top Spout (Open Detail)",
        placement: "Tethered Living-Hinge",
        desc: "Attached snap lid and inner plug—eliminates lost loose caps.",
        src: "/assets/products/spout-flip-top-desk.jpg"
      },
      {
        id: "gal-anti-choke",
        category: "Spouts & Closures",
        title: "Anti-Choke Flower Cap",
        placement: "Easy-Grip Safety Cap",
        desc: "Wide ergonomic wing-cap for child-safe food and easy wet-hand opening.",
        src: "/assets/products/spout-anti-choke-cap.jpg"
      },
      {
        id: "gal-screw-cap-boat",
        category: "Spouts & Closures",
        title: "Own-Mould Screw-Cap & Boat",
        placement: "Assembled + Tamper Ring",
        desc: "Food-grade ribbed screw cap with tamper ring on multi-ribbed weld boat.",
        src: "/assets/products/spout-screw-cap-assembled.jpg"
      },
      {
        id: "gal-showroom-full",
        category: "Plain & Industrial",
        title: "Greater Noida Sample Showroom",
        placement: "50+ Production Formats",
        desc: "Client evaluation display wall across food, FMCG, and chemical packs.",
        src: "/assets/products/showroom-display.jpg"
      }
    ]
  },

  testimonials: {
    badge: "Client Reviews",
    title: "Trusted by Packaging Converters & Brands",
    subtitle: "What production teams say about our spout supply, sealing finish, and on-site execution.",
    note: "Representative B2B Reviews (Editable in siteData.js)",
    clientLogos: [
      { name: "PurePulse Beverages", sector: "Beverages", city: "Delhi NCR" },
      { name: "Gusto Gourmet Sauces", sector: "Condiments", city: "Ahmedabad" },
      { name: "CleanMax Care Labs", sector: "Homecare", city: "Surat" },
      { name: "Apex Laminations", sector: "Converter", city: "Greater Noida" },
      { name: "KisanAgro Solutions", sector: "Agri-Inputs", city: "Rajkot" }
    ],
    reviews: [
      {
        id: "rev-1",
        quote: "Moving to BSA's Flip-Top Spouts ended loose cap complaints on our beverage line. Across 250,000 pouches, their thermal weld held cleanly with zero leaks.",
        author: "Rajesh Varma",
        role: "Packaging Operations",
        company: "PurePulse Beverages",
        location: "Delhi NCR",
        serviceUsed: "Flip-Top Spouts & Sealing",
        rating: 5
      },
      {
        id: "rev-2",
        quote: "BSA sent 4 trained technicians straight to our Sanand plant in Gujarat, completing 180,000 spouts in 10 days with zero two-way freight cost.",
        author: "Manish Patel",
        role: "Supply Chain Director",
        company: "Gusto Gourmet Sauces",
        location: "Ahmedabad, Gujarat",
        serviceUsed: "On-Site Job Work",
        rating: 5
      },
      {
        id: "rev-3",
        quote: "As a digital converter, we need fast turnarounds. BSA handles our Greater Noida spout fixing and turns around 30,000 pouches in 48 hours reliably.",
        author: "Amitabh Singhal",
        role: "Managing Director",
        company: "Apex Laminations",
        location: "Greater Noida (W)",
        serviceUsed: "In-House Spout Fixing",
        rating: 5
      },
      {
        id: "rev-4",
        quote: "Detergents expose weak seams fast. BSA's hot press + instant cold lock delivers a uniform weld that passed our 1.5m drop tests.",
        author: "Dr. Sunita Rao",
        role: "Quality Lead",
        company: "CleanMax Care Labs",
        location: "Surat, Gujarat",
        serviceUsed: "Own-Mould Spouts (20mm)",
        rating: 5
      }
    ]
  },

  reachAndTrust: {
    badge: "Locations & Network",
    title: "Greater Noida HQ, Delhi NCR, Gujarat & Pan-India",
    subtitle: "Central unit at KHA-832, Khera Chauganpur, Greater Noida (West) plus deployable on-site teams nationwide.",
    hubs: [
      {
        region: "Greater Noida (West) HQ",
        state: "Khera Chauganpur, Gautam Buddha Nagar, U.P.",
        role: "Sealing Unit & Own-Mould Spout Hub",
        features: [
          "Automated hot & cold press sealing lines",
          "Own-mould spout inventory (8.5mm – 28mm)",
          "Hydrostatic leak & drop testing"
        ]
      },
      {
        region: "Delhi NCR Belt",
        state: "Delhi, Noida, Ghaziabad, Gurugram",
        role: "Express Regional Corridor",
        features: [
          "Fast pickup & delivery for NCR brands",
          "Quick trial welds for pouch converters",
          "Recurring monthly contract runs"
        ]
      },
      {
        region: "Gujarat Corridor",
        state: "Ahmedabad, Sanand, Rajkot, Surat",
        role: "On-Site Job Work Hub",
        features: [
          "Trained crews deployed inside your plant",
          "Zero interstate pouch transit damage",
          "Shift-wise floor supervision & QC"
        ]
      },
      {
        region: "Pan-India Supply",
        state: "Maharashtra, Punjab, MP & South India",
        role: "Bulk Spout Trading & Job Work",
        features: [
          "Bulk dispatch of own-mould spouts",
          "Scheduled nationwide crew deployment",
          "Formal GST & E-Way documentation"
        ]
      }
    ]
  },

  quoteForm: {
    badge: "Get Pricing & Samples",
    title: "Request a Bulk Quote or Sample Kit",
    subtitle: "Share your spout size, volume, or job work city. Our team responds within 2–4 hours.",
    services: [
      "Own-Mould Spout Trading (Bulk Supply)",
      "In-House Spout Fixing (Greater Noida Unit)",
      "Pan-India On-Site Factory Job Work",
      "Complete Solution (Spout Supply + Fixing)"
    ],
    spoutPreferences: [
      "Standard Screw-Cap Spouts (Multiple mm sizes)",
      "Flip-Top Spouts (Anti-Loss / Chaayos-Style)",
      "Anti-Choke / Custom Color Spout",
      "Require Technical Recommendation"
    ],
    supplyFormats: [
      "Assembled Spouts (Cap Pre-Attached)",
      "Unassembled Spouts (Loose Caps for Top Filling)",
      "Not Sure / Recommend Based on Filling Setup"
    ],
    quantityRanges: [
      "Sample Kit / Pilot Trial (< 10,000 units)",
      "10,000 to 1 Lakh units",
      "1 Lakh to 5 Lakhs units",
      "5 Lakhs to 15 Lakhs units",
      "15 Lakhs to 30 Lakhs+ units (Monthly Contract)"
    ]
  },

  faq: {
    badge: "FAQs",
    title: "Quick Procurement Answers",
    subtitle: "Key details on MOQ, own-mould spout supply, sealing process, and sample testing.",
    items: [
      {
        question: "Do you supply spouts directly from your own moulds?",
        answer: "Yes. Alongside spout fixing, BSA Packaging trades bulk food-grade PP/PE spouts manufactured with our own proprietary moulds in multiple neck diameters and custom colors."
      },
      {
        question: "What is the Minimum Order Quantity (MOQ)?",
        answer: "In-house spout fixing starts at 10,000 pouches, scaling up to 30 Lakhs+ monthly contract capacity. On-site factory job work in Gujarat, NCR, or other states typically starts at 50,000 pouches."
      },
      {
        question: "How does hot press + cold press prevent leaks?",
        answer: "Step 1 fuses the spout boat ribs into the pouch film under calibrated heat; Step 2 immediately clamps with a cold press to lock the polymer seam flat without micro-pinholes."
      },
      {
        question: "Assembled vs. Unassembled spouts — which should I choose?",
        answer: "Choose Assembled (cap pre-attached) if you fill from the bottom/side seam. Choose Unassembled (loose caps) for automated top-spout filling and rotary capping lines."
      },
      {
        question: "Can I test my pouch film before placing a bulk order?",
        answer: "Yes. We dispatch physical sample kits across India within 24 hours, and run complimentary trial welds on 10–20 of your unsealed pouches at our Greater Noida unit."
      }
    ]
  },

  navigation: [
    { label: "Process", href: "#factory-tour" },
    { label: "Services", href: "#services" },
    { label: "Spouts", href: "#spout-catalog" },
    { label: "Samples", href: "#gallery" },
    { label: "Map", href: "#reach" },
    { label: "FAQ", href: "#faq" }
  ]
};
