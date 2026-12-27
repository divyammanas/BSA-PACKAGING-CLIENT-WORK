/**
 * BSA Packaging — Centralized Business Data & Configuration
 *
 * Edit this single file to update copy, contact numbers, technical specs,
 * media paths, leadership portraits, social links, and form options.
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
      whatsappDefaultText: "Hello BSA Packaging, I am inquiring about direct spout supply, spout fixing, NRV valves & handles, or job work services. Please share quotation and sample details.",
      email: "Bsapackaging@gmail.com",
      salesEmail: "Bsapackaging@gmail.com",
      workingHours: "Mon – Sat: 9:00 AM – 7:00 PM IST"
    },
    socialLinks: {
      linkedin: "#",
      facebook: "#",
      instagram: "#",
      youtube: "#"
    },
    web3FormsKey: "YOUR_WEB3FORMS_ACCESS_KEY_HERE"
  },

  hero: {
    preBadge: "Direct Spout Supply & Pouch Sealing",
    title: "Direct Spout Supply, Precision Fixing & Pan-India Job Work",
    subtitle: "Bulk food-grade spout supply, leak-proof hot & cold pouch sealing in Greater Noida (West), NRV valves & handles, and on-site job work across Delhi NCR, Gujarat & Pan-India.",
    trustStrip: [
      { label: "Direct Spout Supply", subtext: "Consistent virgin PP/PE supply", highlight: "Direct Supply" },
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
    badge: "Welding & Job Work",
    title: "2-Step Hot & Cold Press Welding & Job Work",
    video: {
      videoUrl: "/assets/bsa-factory-tour.mp4",
      posterUrl: "/assets/bsa-factory-poster.jpg",
      badgeText: "Factory Floor Tour",
      duration: "0:45 Showcase",
      caption: "Automated pneumatic spout sealing lines running production batches in Greater Noida (West)."
    },
    metrics: [
      { value: "Direct Supply", label: "Spout Trading", desc: "Consistent virgin PP/PE supply" },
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
    ]
  },

  businessPillars: {
    badge: "4 Core Services",
    title: "Complete Spout Solutions for Every Plant",
    subtitle: "Direct spout supply, in-house pouch sealing, on-site factory job work, and NRV valves & carry handles.",
    pillars: [
      {
        id: "spout-trading",
        tag: "01 • Spout Trading",
        title: "Direct Spout Supply",
        subtitle: "Bulk Supply • Consistent Quality",
        badge: "Direct Bulk Supply",
        image: "/assets/products/cap-screw-centered.jpg",
        imageAlt: "Direct supply food-grade spout with ribbed screw cap",
        desc: "Direct bulk trading of virgin food-grade PP/PE spouts across multiple neck diameters and custom colors.",
        workflow: [
          { step: "1", title: "Pick Neck Size", desc: "8.5mm to 28mm diameters." },
          { step: "2", title: "Choose Closure", desc: "Screw-cap, flip-top, or anti-choke." },
          { step: "3", title: "Custom Colors", desc: "Natural, white, red, blue & custom." },
          { step: "4", title: "Pan-India Dispatch", desc: "Assembled or loose bulk cartons." }
        ],
        highlights: [
          "Consistent boat dimensions for smooth welding",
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
        image: "/assets/products/new-plain-silver-white.jpg",
        imageAlt: "Plain silver foil and matte white pouches sealed with precision corner and top spouts",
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
        image: "/assets/products/new-funfoods-veeba-mayo.jpg",
        imageAlt: "High-volume FunFoods and Veeba mayonnaise spouted pouches sealed via contract job work",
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
      },
      {
        id: "nrv-handles",
        tag: "04 • Valves & Handles",
        title: "NRV Valves & Handles",
        subtitle: "Liquid Valves & Bag Carry Handles",
        badge: "Supply & Fitting",
        image: "/assets/products/new-presto-5l-handle.jpg",
        imageAlt: "5L Mega Saver Presto hand wash pouch with die-cut carry handle and corner spout",
        desc: "NRV valves for liquid leakage protection and heavy-duty handles for rice bags, powder bags, and bulk refills.",
        workflow: [
          { step: "1", title: "NRV Valves", desc: "Liquid leakage protection." },
          { step: "2", title: "Carry Handles", desc: "Rice bags, powder & refill bags." },
          { step: "3", title: "Precision Fit", desc: "Aligned & welded cleanly on film." },
          { step: "4", title: "Bulk Dispatch", desc: "Supplied loose or pre-fitted." }
        ],
        highlights: [
          "One-way NRV valves prevent liquid leakage",
          "Strong carry handles for rice, powder & 1L–5L bags",
          "Ready bulk trading & factory fitting"
        ],
        ctaText: "Inquire Valves & Handles"
      }
    ]
  },

  spoutCustomizer: {
    title: "Customize Your Spout",
    subtitle: "Select size, nozzle/cap style, supply format & colors — loads directly into your quote.",
    sizes: [
      {
        id: "5.5",
        label: "5.5 mm",
        channel: "Precision Mini Nozzle",
        caps: ["With Lock", "Without Lock", "Flip Cap"],
        supportsWholeUnit: false
      },
      {
        id: "8.5",
        label: "8.5 mm",
        channel: "Double Channel Nozzle",
        caps: ["Normal Cap", "Flower Cap"],
        supportsWholeUnit: false
      },
      {
        id: "10.2",
        label: "10.2 mm",
        channel: "Double Channel Nozzle",
        caps: ["Normal Cap"],
        supportsWholeUnit: false
      },
      {
        id: "10.6",
        label: "10.6 mm",
        channel: "Single Channel Nozzle",
        caps: ["Normal Cap"],
        supportsWholeUnit: false
      },
      {
        id: "13",
        label: "13 mm",
        channel: "Standard Nozzle",
        caps: ["Normal Cap"],
        supportsWholeUnit: false
      },
      {
        id: "16",
        label: "16 mm",
        channel: "Standard Nozzle",
        caps: ["Normal Cap"],
        supportsWholeUnit: false
      },
      {
        id: "18",
        label: "18 mm",
        channel: "Standard Nozzle",
        caps: ["Normal Cap"],
        supportsWholeUnit: false
      },
      {
        id: "21",
        label: "21 mm",
        channel: "Wide-Bore Nozzle",
        caps: ["Normal Cap", "Flip Cap"],
        supportsWholeUnit: true
      },
      {
        id: "28",
        label: "28 mm",
        channel: "Heavy-Flow Nozzle",
        caps: ["Normal Cap"],
        supportsWholeUnit: false
      },
      {
        id: "36",
        label: "36 mm",
        channel: "Large Custom Nozzle",
        caps: ["Normal Cap"],
        supportsWholeUnit: false
      },
      {
        id: "38",
        label: "38 mm",
        channel: "Extra-Large Custom Nozzle",
        caps: ["Normal Cap"],
        supportsWholeUnit: false
      }
    ],
    unitOptions: [
      "Separate Cap & Nozzle",
      "Cap & Nozzle as a Whole Unit"
    ],
    supplyFormats: [
      { id: "assembled", label: "Assembled", desc: "Cap & nozzle pre-fitted" },
      { id: "unassembled", label: "Unassembled", desc: "Loose caps & nozzles" }
    ],
    colors: [
      { id: "white", name: "Standard White", short: "Std W", hex: "#FFFFFF", border: "#CBD5E1" },
      { id: "blue", name: "Blue", short: "B", hex: "#1D4ED8", border: "#1E40AF" },
      { id: "green", name: "Green", short: "G", hex: "#16A34A", border: "#15803D" },
      { id: "red", name: "Red", short: "R", hex: "#DC2626", border: "#B91C1C" },
      { id: "black", name: "Black", short: "Bk", hex: "#111827", border: "#030712" },
      { id: "yellow", name: "Yellow", short: "Y", hex: "#FACC15", border: "#EAB308" },
      { id: "orange", name: "Orange", short: "O", hex: "#F97316", border: "#EA580C" }
    ]
  },

  spoutCatalog: {
    badge: "Spout Inventory",
    title: "Spouts & Supply Configurations",
    subtitle: "Available via direct spout supply and ready for in-house or on-site sealing.",
    types: [
      {
        id: "screw-cap",
        name: "Standard Screw-Cap Spouts",
        tag: "Direct Supply & Imported",
        image: "/assets/products/cap-screw-centered.jpg",
        imageAlt: "Centered close-up of white ribbed screw-cap spout with tamper-evident ring and translucent multi-ribbed canoe weld boat",
        highlight: "Tamper-Evident Ring",
        description: "Multi-thread screw cap with break-away tamper ring for sauces, pastes, detergents, and oils.",
        specs: [
          { label: "Neck Sizes", value: "5.5, 8.5, 10.2, 10.6, 13, 16, 18, 21, 28, 36, 38 mm" },
          { label: "Nozzle Types", value: "Single & Double Channel" },
          { label: "Colors", value: "Std White, Blue, Green, Red, Black, Yellow, Orange" },
          { label: "Supply", value: "Assembled / Unassembled" }
        ],
        applications: ["Ketchups & Sauces", "Detergents", "Juices", "Edible Oil", "Agro Packs"]
      },
      {
        id: "flip-top",
        name: "Flip-Top Spouts (Anti-Loss)",
        tag: "Chaayos-Style Convenience",
        image: "/assets/products/cap-fliptop-studio-centered.jpg",
        imageAlt: "Centered close-up of white living-hinge flip-top spout shown open, highlighting tethered snap lid and sealing plug",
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
        tag: "Custom Color Matching",
        image: "/assets/products/cap-red-boat-centered.jpg",
        imageAlt: "Centered close-up of red spout nozzle with perforated gridded canoe weld boat for precision heat sealing",
        desc: "Custom-colored nozzles with multi-grid canoe boats for fast, uniform melt-flow."
      },
      {
        id: "anti-choke",
        name: "Anti-Choke / Easy-Grip Flower Caps",
        tag: "Child-Safe & Easy Twist",
        image: "/assets/products/cap-antichoke-centered.jpg",
        imageAlt: "Centered top view of wide white butterfly anti-choke easy-grip spout cap",
        desc: "Wide winged cap prevents accidental swallowing and twists open effortlessly with wet hands."
      }
    ],
    configurations: [
      {
        id: "assembled",
        name: "Assembled Spouts",
        image: "/assets/products/cap-screw-centered.jpg",
        imageAlt: "Centered assembled spout with ribbed screw cap pre-attached to the weld boat",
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
        image: "/assets/products/cap-red-boat-centered.jpg",
        imageAlt: "Centered unassembled red spout nozzle and weld boat ready for top-fill pouch sealing",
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
        image: "/assets/products/new-bakers-kissan-epigamia.jpg",
        imageAlt: "Bakers sauces, Kissan chutneys, and Epigamia kids yogurt pouches with screw and anti-choke caps",
        desc: "Corner, top-center, and anti-choke spouts on retail stand-up pouches.",
        badge: "Corner & Top"
      },
      {
        name: "Mini Sachets & Snap Closures",
        image: "/assets/products/new-sachet-shampoo-cap.jpg",
        imageAlt: "Karmic Beauty 20ml single-serve shampoo pouch with top snap spout closure",
        desc: "Compact single-serve and travel-size spouted pouches from 20ml upward.",
        badge: "20ml+ Mini Packs"
      },
      {
        name: "Silver Foil & Plain White",
        image: "/assets/products/new-plain-silver-white.jpg",
        imageAlt: "Plain silver metallic aluminum foil and matte white spouted stand-up pouches",
        desc: "High-barrier metallic foil and plain white pouches with clean welds.",
        badge: "High Barrier"
      },
      {
        name: "Carry-Handle Bulk Refills",
        image: "/assets/products/new-presto-5l-handle.jpg",
        imageAlt: "5L Presto Mega Saver Pack hand wash pouch with die-cut carry handle and corner spout",
        desc: "Heavy-duty 1L to 5L refill packs with corner spouts & carry handles.",
        badge: "1L – 5L Handles"
      }
    ]
  },

  sampleGallery: {
    badge: "Sample Showcase",
    title: "Real Spouted Pouches From Our Showroom",
    subtitle: "Updated high-resolution samples across every category — click any photo to enlarge.",
    categories: [
      "All",
      "Food & Beverages",
      "Homecare & Personal Care",
      "Industrial, Plain & Handles",
      "Spouts & Closures"
    ],
    items: [
      {
        id: "gal-funfoods-veeba",
        category: "Food & Beverages",
        title: "FunFoods & Veeba Mayonnaise Range",
        placement: "Corner & Top-Center Spouts",
        desc: "Full size range of Veg Mayonnaise (50g to bulk) and Pasta & Pizza Red Sauce.",
        src: "/assets/products/new-funfoods-veeba-mayo.jpg"
      },
      {
        id: "gal-bakers-kissan-epi",
        category: "Food & Beverages",
        title: "Bakers Sauces, Kissan & Epigamia Kids",
        placement: "Screw & Anti-Choke Flower Caps",
        desc: "Soy, chilli & tomato sauces, Kissan chutneys, and Epigamia yogurt with safety flower caps.",
        src: "/assets/products/new-bakers-kissan-epigamia.jpg"
      },
      {
        id: "gal-juices-sipking",
        category: "Food & Beverages",
        title: "Sip King Juices, Flake & Ketchups",
        placement: "Top-Center Beverage Spouts",
        desc: "Mix fruit, guava, litchi & jeera drinks plus Schezwan, ketchup & ginger-garlic paste.",
        src: "/assets/products/new-juices-sipking-ketchup.jpg"
      },
      {
        id: "gal-sauces-oil-seeds",
        category: "Food & Beverages",
        title: "Sauces, Cooking Oil & Dry Seeds",
        placement: "Top & Corner Pouring Spouts",
        desc: "Kasundi mustard, Fric Bergen mayo, KidZola cooking oil, Granos flax & healthy seed mix.",
        src: "/assets/products/new-sauces-oil-seeds.jpg"
      },
      {
        id: "gal-coffee-pastes",
        category: "Food & Beverages",
        title: "Coffee Decoctions & Spice Pastes",
        placement: "Corner & Top-Center Spouts",
        desc: "Sharma's, Kofi Olik & Avni filter coffee decoctions plus organic turmeric & ginger pastes.",
        src: "/assets/products/new-coffee-pastes.jpg"
      },
      {
        id: "gal-mayo-pharma",
        category: "Food & Beverages",
        title: "Mayo, Cheesy Melt & Pharma Pouch",
        placement: "Custom Neck & Corner Welds",
        desc: "Bakers mayo, Veeba cheesy melt, Hellmann's, Cremica, CityMall & K-RAP 60ml oral suspension.",
        src: "/assets/products/new-mayo-pharma-cheese.jpg"
      },
      {
        id: "gal-handwash-rin",
        category: "Homecare & Personal Care",
        title: "Handwash, Rin Matic & Conditioner",
        placement: "Diagonal Corner Spout Welds",
        desc: "Nysa orange, Dorron Matic, Lifebuoy, Grace rose handwash, Rin Matic & For & Against.",
        src: "/assets/products/new-handwash-detergent-rin.jpg"
      },
      {
        id: "gal-dettol-vim",
        category: "Homecare & Personal Care",
        title: "Dettol Kitchen Gel, Vim & Lifebuoy",
        placement: "Corner Refill Spouts",
        desc: "Dettol Kitchen & Skincare Mega Saver, Vim dishwash gels, H2OLD gel & Lifebuoy refill.",
        src: "/assets/products/new-kitchen-dettol-vim.jpg"
      },
      {
        id: "gal-nathabit-vivel",
        category: "Homecare & Personal Care",
        title: "Nat Habit, Bodyethick & Vivel Care",
        placement: "Shaped Top & Corner Spouts",
        desc: "Nat Habit fresh ayurveda pouches, Japanese Keana rice pack, Woven & Vivel body wash.",
        src: "/assets/products/new-personalcare-nathabit-vivel.jpg"
      },
      {
        id: "gal-sachet-shampoo",
        category: "Homecare & Personal Care",
        title: "20ml Mini Shampoo Sachet",
        placement: "Top Snap-Closure Spout",
        desc: "Karmic Beauty compact single-serve liquid pouch sealed cleanly for travel & trial packs.",
        src: "/assets/products/new-sachet-shampoo-cap.jpg"
      },
      {
        id: "gal-presto-handle",
        category: "Industrial, Plain & Handles",
        title: "5L Mega Saver Pack With Carry Handle",
        placement: "Corner Spout + Die-Cut Handle",
        desc: "Presto! 5L lavender hand wash demonstrating heavy-duty bulk refill sealing with carry handle.",
        src: "/assets/products/new-presto-5l-handle.jpg"
      },
      {
        id: "gal-jcb-tyre",
        category: "Industrial, Plain & Handles",
        title: "JCB Grease 500g & Auto Sealants",
        placement: "Heavy-Duty Top & Corner Welds",
        desc: "JCB general purpose grease, Seal-O-Tyre 150ml puncture formula & red barrier pouch.",
        src: "/assets/products/new-industrial-jcb-tyre.jpg"
      },
      {
        id: "gal-plain-silver-white",
        category: "Industrial, Plain & Handles",
        title: "Plain Silver Foil & Matte White",
        placement: "Corner & Center Spout Welds",
        desc: "High-barrier glossy silver aluminum foil and matte white pouches ready for custom branding.",
        src: "/assets/products/new-plain-silver-white.jpg"
      },
      {
        id: "gal-showroom-full",
        category: "Industrial, Plain & Handles",
        title: "Greater Noida Sample Showroom",
        placement: "50+ Production Formats",
        desc: "Client evaluation display wall across food, FMCG, and chemical packs.",
        src: "/assets/products/showroom-display.jpg"
      },
      {
        id: "gal-screw-cap-boat",
        category: "Spouts & Closures",
        title: "Standard Screw-Cap & Weld Boat",
        placement: "Assembled + Tamper Ring",
        desc: "Centered view of virgin food-grade ribbed screw cap on translucent multi-ribbed weld boat.",
        src: "/assets/products/cap-screw-centered.jpg"
      },
      {
        id: "gal-flip-top-studio",
        category: "Spouts & Closures",
        title: "Flip-Top Spout (Open Snap-Seal)",
        placement: "Tethered Living-Hinge",
        desc: "Centered view of attached snap lid and inner plug—eliminates lost loose caps.",
        src: "/assets/products/cap-fliptop-studio-centered.jpg"
      },
      {
        id: "gal-red-boat",
        category: "Spouts & Closures",
        title: "Red Nozzle & Gridded Weld Boat",
        placement: "Custom Color • Unassembled",
        desc: "Centered close-up showing the perforated canoe weld boat for uniform thermal fusion.",
        src: "/assets/products/cap-red-boat-centered.jpg"
      },
      {
        id: "gal-anti-choke",
        category: "Spouts & Closures",
        title: "Anti-Choke / Easy-Grip Flower Cap",
        placement: "Child-Safe Safety Closure",
        desc: "Wide winged flower cap ideal for kids' yogurts, purees, and easy wet-hand opening.",
        src: "/assets/products/cap-antichoke-centered.jpg"
      }
    ]
  },

  reachAndTrust: {
    badge: "Locate Us & Network",
    title: "Greater Noida HQ, Delhi NCR, Gujarat & Pan-India",
    subtitle: "Central unit at KHA-832, Khera Chauganpur, Greater Noida (West) plus deployable on-site teams nationwide.",
    hubs: [
      {
        region: "Greater Noida (West) HQ",
        state: "Khera Chauganpur, Gautam Buddha Nagar, U.P.",
        role: "Sealing Unit & Direct Spout Supply Hub",
        features: [
          "Automated hot & cold press sealing lines",
          "Direct spout supply inventory (8.5mm – 28mm)",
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
        role: "Bulk Spout Supply & Job Work",
        features: [
          "Bulk dispatch of spouts, valves & handles",
          "Scheduled nationwide crew deployment",
          "Formal GST & E-Way documentation"
        ]
      }
    ]
  },

  leadership: {
    badge: "Leadership",
    title: "Meet Our Leadership",
    members: [
      {
        id: "leader-1",
        name: "Director Name",
        role: "Founder & Director",
        photo: "/assets/director-placeholder.svg",
        bio: "Driving precision pouch sealing, direct spout supply, and B2B client partnerships across India."
      },
      {
        id: "leader-2",
        name: "Director Name",
        role: "Director — Operations",
        photo: "/assets/director-placeholder.svg",
        bio: "Leading production quality, Greater Noida operations, and Pan-India on-site job work execution."
      }
    ]
  },

  quoteForm: {
    badge: "Get Pricing & Samples",
    title: "Request a Bulk Quote or Sample Kit",
    subtitle: "Share your spout size, volume, or job work city. Our team responds within 2–4 hours.",
    services: [
      "Direct Spout Supply (Bulk Trading)",
      "In-House Spout Fixing (Greater Noida Unit)",
      "Pan-India On-Site Factory Job Work",
      "NRV Valves & Handles Supply / Fixing",
      "Complete Solution (Spout Supply + Fixing)"
    ],
    spoutPreferences: [
      "Standard Screw-Cap Spouts (Multiple mm sizes)",
      "Flip-Top Spouts (Anti-Loss / Chaayos-Style)",
      "Anti-Choke / Custom Color Spout",
      "NRV Valves / Carry Handles",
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
    subtitle: "Key details on MOQ, direct spout supply, NRV valves & handles, sealing, and sample testing.",
    items: [
      {
        question: "Do you offer direct spout supply and NRV valves & handles?",
        answer: "Yes. Alongside pouch spout fixing and job work, BSA Packaging offers direct bulk supply of food-grade PP/PE spouts (8.5mm to 28mm), Non-Return Valves (NRV), and pouch carry handles across India."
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
    { label: "Locate Us", href: "#reach" },
    { label: "FAQ", href: "#faq" }
  ]
};
