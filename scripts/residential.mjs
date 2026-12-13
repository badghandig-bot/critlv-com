// Shared source for static, crawlable pages. No client framework or API calls needed to read them.
export const services = [
  {
    key:'ethernet', slug:'ethernet-installation-raleigh', name:'Ethernet installation',
    title:'Ethernet & Cat6 Installation in Raleigh, NC', heading:'Ethernet installation', accent:'in Raleigh.',
    summary:'Add a Cat6 wall jack or get an existing port working.',
    description:'Need a wired connection upstairs? CRIT installs and tests Cat6 Ethernet wall jacks for TVs, home offices and gaming rooms in Raleigh and Wake County.',
    intro:'Need one more internet port? We run a cable from your router or network panel to a finished wall jack, then test the connection at both ends.',
    detail:'Where will the cable run?',
    paragraphs:[
      'A router downstairs and a desk upstairs can be close on a floor plan but far apart by cable. The route depends on where we can reach the walls from an attic, crawl space or closet. We check the path with you before we cut an opening.',
      'Already have a jack in the room? We can trace it back to the panel and test the cable first. If the existing wire is suitable, a new termination or a connection at the panel may be all you need.'
    ],
    tips:['Your router or wiring panel','The wall where you want the jack','Which floors the cable needs to cross'],
    faq:[['Can I request just one wall jack?','Yes. Tell us the room, the nearest router or network panel and what you want to plug in. We scope single runs as well as multiple rooms.'],['What affects the price of a Cat6 run?','The number of ports, length of the route, wall construction and available access all matter. A finished ceiling between floors can take more work than a longer run through an open attic.']],
    icon:'M5 3h14v8l-4 4H9l-4-4z M8 3v5m4-5v5m4-5v5M9 15v3h6v-3m-3 3v4'
  },
  {
    key:'wifi', slug:'home-wifi-installation', name:'Home Wi-Fi',
    title:'Home Wi-Fi & Mesh Installation in Raleigh, NC', heading:'Better Wi-Fi', accent:'room by room.',
    summary:'Find dead zones and set up mesh or wired access points.',
    description:'Get help with Wi-Fi dead zones, mesh setup and wired access points in Raleigh and Wake County. Tell CRIT which rooms lose signal and when.',
    intro:'If video calls freeze upstairs but the living room works fine, start with the room that drops out. We check your router, the signal along the way and the connection where you use it.',
    detail:'Mesh or a wired access point?',
    paragraphs:[
      'Mesh units relay the signal from your router. Placement matters because a unit sitting in a dead zone may have a weak connection to the rest of the network. We look for a spot that can reach both the router and the problem room.',
      'A wired access point uses Ethernet for the trip back to your router. That can help in a long floor plan or a finished room over a garage. After setup, we check coverage in the rooms you named.'
    ],
    tips:['Your router and any mesh units','The rooms that lose signal','How many floors separate them'],
    faq:[['Can you use the mesh kit I bought?','Send the make and model along with your internet provider. We can check whether the kit fits your setup before recommending any additional hardware.'],['Will a new router fix slow internet?','That depends on where the slowdown starts. Comparing a wired connection at the router with Wi-Fi in the affected room helps separate provider issues from coverage problems.']],
    icon:'M2 8a16 16 0 0 1 20 0M5 12a11 11 0 0 1 14 0m-11 4a6 6 0 0 1 8 0m-4 4h.01'
  },
  {
    key:'gaming', slug:'gaming-network-installation', name:'Gaming network',
    title:'Wired Gaming Network Installation in Raleigh, NC', heading:'A wired connection', accent:'for your setup.',
    summary:'Connect a gaming PC or console directly to your router.',
    description:'Run Ethernet to a gaming PC or console in Raleigh and Wake County. CRIT installs Cat6 jacks, connects multiple devices and tests your wired link.',
    intro:'Put an Ethernet jack by your PC or console without leaving a cable across the hallway. We plan the route, finish the wall plate and check that your device connects over the wire.',
    detail:'One desk, several devices',
    paragraphs:[
      'One wall jack may be enough for a console. If a PC, console and streaming setup share the same desk, we can compare separate cable runs with a small network switch at the desk. Tell us what needs to work at the same time.',
      'We check the wired connection with you and make sure the device is using Ethernet. A cable removes the wireless hop inside the house. Your internet provider and the game server still affect latency.'
    ],
    tips:['Your gaming desk or TV area','The router location and floor','How many devices need Ethernet'],
    faq:[['Can you connect two consoles in different rooms?','Yes. We can plan a separate connection for each room and check how many open network ports you have at the router.'],['Do I need a gaming router?','Often an available LAN port on your existing router is enough. Send the router model and tell us which devices are already connected.']],
    icon:'M8 6h8c3 0 4 2 5 7l1 4c0 3-3 4-5 1l-2-2H9l-2 2c-2 3-5 2-5-1l1-4c1-5 2-7 5-7zm-2 5h4m-2-2v4m7-2h.01M18 9h.01'
  },
  {
    key:'cameras', slug:'security-camera-installation', name:'Home security cameras',
    title:'Home Security Camera Installation in Raleigh, NC', heading:'Home cameras,', accent:'neatly wired.',
    summary:'Plan mounting locations, cabling and recorder setup.',
    description:'Request a home camera installation in Raleigh or Wake County. CRIT plans cable routes, mounts compatible cameras and helps connect your recorder and phone.',
    intro:'Tell us which entrances or outdoor spaces you want to see. We plan camera locations with you, route the wiring and help you check the picture on your own devices.',
    detail:'Plan the view before the wiring',
    paragraphs:[
      'A porch and a long driveway call for different views. We review the area with you, look at mounting surfaces and agree on a cable route to the network equipment. We aim cameras at your property and discuss privacy around neighboring homes.',
      'For compatible wired cameras, one Ethernet cable can carry both power and video. We check the camera, recorder and network equipment together and walk you through live viewing and playback where supported.'
    ],
    tips:['The number of cameras you have in mind','Your camera and recorder models, if known','The exterior surface, photographed from the ground'],
    faq:[['Can you install cameras I already own?','Share the brand, model and quantity before booking. We will check compatibility and whether the kit includes the power, storage and mounting parts you need.'],['Do I need to share account passwords?','No. Keep passwords and recovery codes out of the form and photos. If the app needs a sign-in during setup, you can enter it on your own device.']],
    icon:'M3 6h5l2-3h4l2 3h5v14H3zM16 13a4 4 0 1 1-8 0 4 4 0 1 1 8 0z'
  },
  {
    key:'starlink', slug:'starlink-installation', name:'Starlink setup',
    title:'Starlink Installation & Setup in Raleigh, NC', heading:'Starlink setup', accent:'at home.',
    summary:'Plan dish placement, cable entry and indoor Wi-Fi.',
    description:'Need help setting up a Starlink kit in Raleigh or Wake County? CRIT reviews dish placement, cable routing, router setup and home network connections.',
    intro:'Have a Starlink kit and need help figuring out where everything goes? We review the mounting options, the cable route into your home and where the router should sit.',
    detail:'From the dish to your devices',
    paragraphs:[
      'Tree cover and roof lines can affect placement. We start with a ground-level view of your property and the kit model. We confirm access and mounting requirements with you before agreeing to a location.',
      'Inside, we look at where the cable can enter and what you want to connect. If your router needs to serve a distant room, we can include a wired connection or an additional Wi-Fi access point in the scope.'
    ],
    tips:['Which Starlink kit you have','A ground-level view of the proposed location','Where you want the router indoors'],
    faq:[['Do you sell the internet plan?','We help with installation and networking. You order the kit and manage service and billing directly through Starlink.'],['Do I need to climb up to take photos?','No. Stay on the ground. A view of the exterior and a description of your preferred setup are enough to start. We can discuss any access needs with you.']],
    icon:'M4 5a10 10 0 0 0 15 14L4 5zm7 7 6-6m0 0h.01M9 17l-2 4h10l-2-3M14 3a7 7 0 0 1 7 7'
  },
  {
    key:'office', slug:'home-office-networking', name:'Home office networking',
    title:'Home Office Networking in Raleigh, NC', heading:'A reliable line', accent:'to your desk.',
    summary:'Wire a workstation, dock or shared office for daily calls.',
    description:'Get a home office Ethernet connection, desk wiring or Wi-Fi troubleshooting in Raleigh and Wake County. Request a quote for one workstation or a shared office.',
    intro:'Get your laptop dock, desktop or work phone connected where you actually work. We can check a problem jack, add a wired connection or improve Wi-Fi around the desk.',
    detail:'Start with your workday',
    paragraphs:[
      'If calls drop in the office, we compare the connection at the desk with the one at your router. That helps identify whether a cable, a wall port or wireless coverage needs attention before you buy equipment.',
      'For a shared office, we map out which devices need a wired connection and which can stay on Wi-Fi. We finish the jack near your desk, label the far end and test the connection with you.'
    ],
    tips:['The desk and nearby wall plates','The router or network panel','Which devices need to connect for work'],
    faq:[['Can you check a wall port that has never worked?','Yes. We can trace the cable to the other end and check the wiring and the connection to your router.'],['Can you work around my meetings?','Include the times you can be offline in your request. We will confirm a window with you before scheduling any work that could interrupt service.']],
    icon:'M3 4h18v13H3zM12 17v4m-5 0h10M6 14h12'
  }
];
export const home = {
  key:'', slug:'residential', name:'Residential networking', title:'Home Networking & Ethernet in Raleigh, NC',
  heading:'Home networking', accent:'in Raleigh.',
  intro:'One Ethernet jack for a new desk, Wi-Fi that reaches the upstairs bedroom, or a camera over the driveway. Tell us what you need and when you’re home.',
  description:'Get help with home Wi-Fi, Ethernet wall jacks, gaming setups, cameras, Starlink and office wiring in Raleigh and Wake County. Send photos and request a quote.',
  tips:['Where your internet equipment sits','The room or area you want connected','Which days and times work for you'],
  faq:[['Do you take small jobs?','Yes. One Ethernet jack, a router setup or a single room with unreliable Wi-Fi is a good reason to reach out. Choose “Other or unsure” if you need help identifying the problem.'],['Can you quote from photos?','For straightforward jobs, photos can give us the details we need. If we need a closer look, we’ll explain the site walk and confirm any fee with you before scheduling.'],['What should I leave out of my photos?','Keep passwords, QR codes, people and personal documents out of frame. Take photos from a place you can reach safely, without opening equipment or climbing.']]
};
export const pages = [home,...services];
