export const categories = ['Personal', 'Commissioned', 'School'] as const;
export type Category = typeof categories[number];

type MediaInfo = { alt: string; caption: string };
export type Photo = MediaInfo & {
  type: 'image';
  src: string;
  orientation?: 'portrait';
  position?: string;
};
export type Video = MediaInfo & { type: 'video'; src: string; poster: string };
export type Media = Photo | Video
  | (MediaInfo & { type: 'model'; src: string })
  | (MediaInfo & { type: 'note'; detail: string });

export type Project = {
  id: string;
  title: string;
  category: Category;
  year: string;
  lede: string;
  description: string;
  build?: { title: string; paragraphs: string[] };
  tags: string[];
  challenge: string;
  learning: string;
  credits?: {
    team: Record<string, string>;
    models: Record<string, string>;
    music: { title: string; url: string; artist: string; licence?: string }[];
  };
  media: Media[];
  previewLayout?: 'portrait';
  pipNote?: string;
};

export const projects: Project[] = [
  {
    id: 'shooting-gallery',
    title: 'Infrared Shooting Gallery',
    category: 'School',
    year: '2026',
    lede: 'A two-player shooting gallery with six infrared targets, four game modes and a touchscreen for choosing a game and keeping score.',
    description: 'You can tell who hit what without looking down at the score. The sound depends on the target you hit, so you hear a jar shatter when you shoot it. The lights flash blue and green for one gun and yellow and white for the other.',
    build: {
      title: 'Building the targets',
      paragraphs: [
        'I designed and 3D printed a modular housing that holds the infrared sensor and LED ring securely together. We modified the original models so the same housing twists neatly into a mummy’s chest or the side of a jar.',
        'We wrapped the mummies in cheesecloth, aged them with a coffee wash and primed and painted the rest of the set. I wired up the targets, lights, motors and both speakers. To keep the wiring out of sight, I even ran it down the inside of the mummies’ legs.',
      ],
    },
    tags: ['Fusion 360', '3D Printing', 'Infrared', 'Arduino', 'BeagleY-AI'],
    challenge: 'The targets worked well in isolation. Once we set up the gallery, a nearby elevator kept setting them off. Then we pulled out a phone to film the game and all six targets lit up.',
    learning: 'We’d spent a lot of time testing what should set off a target and very little testing what shouldn’t. We gave each gun its own infrared code and checked the timing of each pulse before counting a hit. We also made sure two sensors picking up the same shot couldn’t score it twice. Next time I’d get the prototype out of the lab a lot sooner.',
    credits: {
      team: {
        'Maximus Darby': 'Game code',
        'Gursharan Brar': 'Coffin',
        'Haider Mustafa': 'Helped paint the set',
        'Ajay Unnikrishnan': 'Infrared gun',
      },
      models: {
        '@kerem67': 'Scorpion',
        '@FreddyMakes': 'Canopic jars',
        '@sorgioM': 'Mummy',
      },
      music: [
        {
          title: 'Cinematic Egypt Music',
          url: 'https://pixabay.com/music/world-cinematic-egypt-music-387089/',
          artist: 'Tunetank on Pixabay',
        },
        {
          title: 'Victory Fanfare',
          url: 'https://freesound.org/people/humanoide9000/sounds/466133/',
          artist: 'humanoide9000 on Freesound, mixed down to mono',
          licence: 'https://creativecommons.org/licenses/by/4.0/',
        },
      ],
    },
    media: [
      { type: 'image', src: '/projects/shooting-gallery/gallery.webp', alt: 'Two wrapped mummies, three canopic jars and a gold coffin above the touchscreen scoreboard', caption: 'The finished gallery' },
      { type: 'video', src: '/projects/shooting-gallery/demo.mp4', poster: '/projects/shooting-gallery/demo-poster.jpg', alt: 'A player hits the illuminated targets as the coffin opens', caption: 'Playing the game' },
      { type: 'video', src: '/projects/shooting-gallery/two-player.mp4', poster: '/projects/shooting-gallery/two-player-poster.jpg', alt: 'Two players competing side by side for a full round', caption: 'Two-player round' },
      { type: 'model', src: '/projects/shooting-gallery/target.glb', alt: 'Rotatable model of the assembled twist-lock target housing', caption: '3D target housing' },
      { type: 'image', src: '/projects/shooting-gallery/target.webp', alt: 'Infrared receiver inside the printed gold target, with four wires coming out beneath it', caption: 'Wired target', orientation: 'portrait' },
      { type: 'image', src: '/projects/shooting-gallery/mummy-left.webp', alt: 'Illuminated target fitted into a mummy’s chest between two jars', caption: 'Fitted into the chest', orientation: 'portrait' },
      { type: 'image', src: '/projects/shooting-gallery/exploded.webp', alt: 'Exploded view of the housing, diffuser, LED ring, infrared receiver and socket', caption: 'Inside the target' },
      { type: 'image', src: '/projects/shooting-gallery/controller.webp', alt: 'The Arduino Nano, trigger switch and battery inside the open infrared gun', caption: 'Inside the infrared gun' },
      { type: 'model', src: '/projects/shooting-gallery/target-exploded.glb', alt: 'Separated parts of the target assembly in 3D, from the front bezel to the rear socket', caption: 'Exploded target' },
      { type: 'image', src: '/projects/shooting-gallery/coffin-open.webp', alt: 'The sixth target lit up inside the open coffin', caption: 'The hidden target' },
      { type: 'video', src: '/projects/shooting-gallery/coffin.mp4', poster: '/projects/shooting-gallery/coffin-poster.jpg', alt: 'A player aiming at the centre target as the motorized door opens and closes', caption: 'Coffin in motion' },
      { type: 'image', src: '/projects/shooting-gallery/menu.webp', alt: 'Tomb Raider touchscreen menu with four game modes', caption: 'Choosing a game mode' },
      { type: 'image', src: '/projects/shooting-gallery/gameplay.webp', alt: 'Countdown timer and live scores for both players', caption: 'Live scoreboard' },
      { type: 'video', src: '/projects/shooting-gallery/round.mp4', poster: '/projects/shooting-gallery/round-poster.jpg', alt: 'Close view of the rings changing colour as different targets become active', caption: 'Target sequence' },
      { type: 'image', src: '/projects/shooting-gallery/results.webp', alt: 'Final scores and the number of hits on each target', caption: 'Round results' },
    ],
  },
  {
    id: 'todo-printer',
    title: 'To-Do List Printer',
    category: 'Personal',
    year: '2026',
    lede: 'An old receipt printer from work that now prints my to-do list.',
    description: 'I used to work behind a bar. To this day, hearing that printer go off and watching the tickets pile up makes me a little anxious. Turns out that’s pretty good motivation to get through a to-do list.',
    build: {
      title: 'From my phone to the printer',
      paragraphs: [
        'Work was getting rid of this one, so I took it home, fixed a few things and connected it to an ESP32-S3. An iPhone Shortcut sends each task to a private queue on this website, so I can print a ticket at home from just about anywhere.',
      ],
    },
    tags: ['ESP32-S3', 'C', 'USB', 'ESC/POS', 'Cloudflare Workers', 'Apple Shortcuts'],
    challenge: 'If the Wi-Fi dropped just after a ticket printed, the website still thought the task was waiting to print. Once the connection came back, I could end up with two tickets for the same job.',
    learning: 'A missing reply doesn’t mean the job failed. I gave each task an ID. Once the printer responds to a status check after the cut command, the ESP32 saves that ID as printed. If the Wi-Fi drops, it can resend the confirmation without printing another ticket.',
    media: [
      { type: 'video', src: '/projects/todo-printer/demo.mp4', poster: '/projects/todo-printer/demo-poster.jpg', alt: 'Typing a task on an iPhone and watching it print as a paper ticket', caption: 'From my phone to my desk' },
      { type: 'image', src: '/projects/todo-printer/printer.webp', alt: 'Epson receipt printer on a desk beside a spike holding printed tasks', caption: 'The printer and my to-do pile' },
    ],
  },
  {
    id: 'card-shuffler',
    title: 'Automated Card Shuffler',
    category: 'School',
    year: '2025',
    lede: 'A working card shuffler built around one deceptively hard problem: getting the rollers to launch exactly one card into the same place every time.',
    description: 'I designed the mechanism, printed and revised the parts, then wired an Arduino, motors, sensors, buttons, and a remote. The cards found several new ways to jam along the way.',
    tags: ['Arduino', 'Electronics', 'CAD', '3D Printing', 'Prototyping'],
    challenge: 'Moving the cards was easy. Getting the rollers to pick up just one card and land it in the same spot every time was the hard part.',
    learning: 'I got a more consistent feed by adjusting the gap between the rollers and the timing of each launch. A small change to either made a surprising difference to where the card landed.',
    pipNote: 'The cards were the least predictable part of the machine.',
    media: [
      { type: 'image', src: '/projects/card-shuffler/assembled.png', alt: 'Assembled automated card shuffler prototype', caption: 'Working prototype' },
      { type: 'image', src: '/projects/card-shuffler/system-diagram.jpeg', alt: 'Card shuffler electronics and control system diagram', caption: 'System design' },
      { type: 'video', src: '/projects/card-shuffler/demo.m4v', poster: '/projects/card-shuffler/video-poster.png', alt: 'Card shuffler prototype demonstration', caption: 'Prototype in motion' },
    ],
  },
  {
    id: 'elevator-control',
    title: 'VHDL Elevator Control System',
    category: 'School',
    year: '2025',
    lede: 'A four-floor elevator controller written in VHDL and run on a DE10-Standard FPGA board.',
    description: 'Working with a partner, I built the top-level design, request scheduler, and seven-state controller. The finished system could queue one request per floor, keep serving floors in its current direction before turning around, and handle soft resets, hard resets, and an emergency stop.',
    tags: ['VHDL', 'FPGA', 'Finite State Machines', 'Digital Logic', 'Intel Quartus'],
    challenge: 'If someone pressed a button while the elevator was moving, the controller had to remember the request and work out when to stop for it.',
    learning: 'It was much easier to test the elevator once I separated the two decisions. The scheduler kept track of which floors were waiting, and the controller handled moving, stopping and opening the doors.',
    media: [
      { type: 'video', src: '/projects/elevator-control/demo.m4v', poster: '/projects/elevator-control/video-poster.png', alt: 'Four-floor VHDL elevator controller running on a DE10-Standard FPGA board', caption: 'Working FPGA demonstration' },
      { type: 'image', src: '/projects/elevator-control/architecture.png', alt: 'Quartus block diagram for the VHDL elevator control system', caption: 'System architecture' },
      { type: 'image', src: '/projects/elevator-control/state-machine.png', alt: 'Seven-state finite state machine diagram for the elevator controller', caption: 'Controller state machine' },
    ],
  },
  {
    id: 'to-go-containers',
    title: 'Custom Barware System',
    category: 'Commissioned',
    year: '2026',
    lede: 'Custom organizers built after the off-the-shelf storage kept tipping over during service.',
    description: 'The organizers they had bought did not fit the cups and glassware properly, so they fell over several times a shift, made a mess, and looked rough behind the bar. I measured each station and container, designed fitted holders in Fusion, and refined the prototypes with staff feedback.',
    tags: ['Fusion 360', '3D Printing', 'Product Design', 'Client Work'],
    challenge: 'The cups and glasses needed enough support to stay upright, but there was very little room to make the organizers any bigger.',
    learning: 'Watching the bartenders work told me more than the counter measurements did. I fitted the compartments to the actual glassware and adjusted the layout with the staff so everything stayed upright and within reach.',
    media: [
      { type: 'image', src: '/projects/to-go-containers/installed.jpeg', alt: 'Custom black honeycomb organizers installed at a bar', caption: 'Installed on location' },
      { type: 'image', src: '/projects/to-go-containers/detail-one.jpeg', alt: 'Detail of custom cup and glass organizers', caption: 'Fitted compartments' },
      { type: 'image', src: '/projects/to-go-containers/detail-two.jpeg', alt: 'Another installed custom barware organizer', caption: 'Designed for service' },
      { type: 'image', src: '/projects/to-go-containers/detail-three.jpeg', alt: 'Custom honeycomb organizers holding two sizes of cups and glasses', caption: 'Fitted for multiple sizes' },
      { type: 'image', src: '/projects/to-go-containers/detail-four.jpeg', alt: 'Multiple honeycomb organizers stocked with cups and glasses behind a bar', caption: 'Stable during service' },
      { type: 'model', src: '/projects/to-go-containers/coffee.glb', alt: 'Interactive 3D model of a to-go coffee cup organizer', caption: 'Coffee organizer — interactive 3D model' },
      { type: 'model', src: '/projects/to-go-containers/beer.glb', alt: 'Interactive 3D model of a beer glass organizer', caption: 'Beer organizer — interactive 3D model' },
      { type: 'model', src: '/projects/to-go-containers/wine.glb', alt: 'Interactive 3D model of a wine glass organizer', caption: 'Wine organizer — interactive 3D model' },
    ],
  },
  {
    id: 'fifa-trophy',
    title: 'FIFA World Cup Trophy Centrepiece',
    category: 'Commissioned',
    year: '2026',
    lede: 'A four-foot World Cup trophy centrepiece made for private events.',
    description: 'I split the shape into printable sections, assembled and filled the seams, then sanded, primed, and painted it. A lot of work went into making one very large gold object look like a single piece.',
    tags: ['Large-Scale Fabrication', '3D Printing', 'Finishing', 'Assembly'],
    challenge: 'Break an organic shape into printable sections while keeping the finished structure rigid and the seams out of sight.',
    learning: 'The fine details made the biggest difference. Filling and sanding the seams took more time than almost anything else, but that work is what made separate printed sections look like one finished piece.',
    pipNote: 'Four feet tall. Nobody asked for subtle.',
    previewLayout: 'portrait',
    media: [
      { type: 'image', src: '/projects/trophy/final.jpeg', alt: 'Finished large gold FIFA World Cup trophy replica', caption: 'Finished display piece', orientation: 'portrait' },
      { type: 'image', src: '/projects/trophy/close-up.jpeg', alt: 'Finished gold FIFA World Cup trophy centrepiece displayed on its podium', caption: 'Finished venue display', position: 'center top' },
      { type: 'image', src: '/projects/trophy/painting.jpeg', alt: 'Trophy replica components during priming and painting', caption: 'Surface preparation' },
      { type: 'image', src: '/projects/trophy/full-setup.jpg', alt: 'Finished FIFA World Cup trophy centrepiece in the full rooftop event setup', caption: 'Full event setup', orientation: 'portrait' },
      { type: 'image', src: '/projects/trophy/fabrication.jpeg', alt: 'Black assembled trophy replica sections during fabrication', caption: 'Section assembly', orientation: 'portrait' },
    ],
  },
  {
    id: 'sfu-hub',
    title: 'SFU HUB',
    category: 'School',
    year: '2024',
    lede: 'A student-focused campus web app, built with a team to make everyday SFU information easier to find.',
    description: 'I worked mainly on the backend, building REST APIs, connecting data through Prisma, and writing tests while the team developed the rest of the app.',
    tags: ['TypeScript', 'REST APIs', 'Prisma', 'Unit Testing', 'Team Development'],
    challenge: 'Several of us were building different parts of the app at the same time. A change to the data my API returned could break a page someone else was working on.',
    learning: 'Agreeing on what each request and response would look like up front made it much easier to work independently. I wrote tests for the API so I could catch changes before they reached the rest of the team.',
    media: [
      { type: 'image', src: '/projects/sfu-hub/home.jpeg', alt: 'SFU HUB student website homepage', caption: 'Student dashboard' },
      { type: 'image', src: '/projects/sfu-hub/parking.jpeg', alt: 'SFU HUB parking information and campus map page', caption: 'Parking tool' },
      { type: 'note', alt: 'Backend development summary', caption: 'Backend contribution', detail: 'REST APIs · Prisma · Unit tests' },
    ],
  },
  {
    id: 'pop-can-holder',
    title: 'Service-Ready Can Holder',
    category: 'Commissioned',
    year: '2026',
    lede: 'A fitted holder that keeps open cans organized and out of sight during service.',
    description: 'I designed it around the cans and the station where it would be used. It is a small part, but it keeps the bar cleaner and makes a repetitive task easier.',
    tags: ['CAD', '3D Printing', 'Rapid Iteration', 'Human-Centred Design'],
    challenge: 'Keep the cans organized without making them harder to reach during service.',
    learning: 'I tried a few different shapes and adjusted the holder based on how the bartenders reached for the cans. The trick was to hide the cans from the guest’s side of the bar while leaving the tops easy to grab from the other side.',
    media: [
      { type: 'image', src: '/projects/pop-can-holder/detail-one.jpeg', alt: 'Detail view of the can holder', caption: 'Installed on location' },
      { type: 'image', src: '/projects/pop-can-holder/installed.jpeg', alt: 'Black honeycomb can holder installed at a bar', caption: 'Honeycomb construction' },
      { type: 'image', src: '/projects/pop-can-holder/detail-two.jpeg', alt: 'Can holder loaded with cans and a bottle', caption: 'In daily use' },
      { type: 'model', src: '/projects/pop-can-holder/model.glb', alt: 'Interactive 3D model of the can holder', caption: 'Interactive 3D model' },
    ],
  },
  {
    id: 'thermostat-cover',
    title: 'Thermostat Cover',
    category: 'Personal',
    year: '2026',
    lede: 'A hinged magnetic cover built because one tiny red screen insisted on lighting the entire room.',
    description: 'I modelled the enclosure to slide over the thermostat and block the display. A hinged panel keeps it accessible, and embedded magnets hold the cover closed.',
    tags: ['CAD', '3D Printing', 'Hinged Mechanism', 'Enclosure Design'],
    challenge: 'I wanted to block the red glow at night and still be able to change the temperature without taking the cover off.',
    learning: 'The first print taught me that even the colour of the plastic makes a difference to how much light gets through. A hinged panel held shut with magnets blocks the display and flips up when I need the controls.',
    pipNote: 'One red screen started all of this.',
    media: [
      { type: 'image', src: '/projects/thermostat-cover/revealed.jpeg', alt: 'White 3D-printed thermostat cover hinged open above the thermostat', caption: 'Hinged access' },
      { type: 'image', src: '/projects/thermostat-cover/front.jpeg', alt: 'White thermostat cover installed on a wall', caption: 'Clean front view' },
      { type: 'image', src: '/projects/thermostat-cover/angle.jpeg', alt: 'Angled view of the installed thermostat cover', caption: 'Mounting detail' },
      { type: 'model', src: '/projects/thermostat-cover/model.glb', alt: 'Interactive 3D model of the thermostat cover', caption: 'Interactive 3D model' },
      { type: 'image', src: '/projects/thermostat-cover/lit.jpeg', alt: 'Original thermostat display glowing red with an SFU mark at night', caption: 'Original display at night' },
      { type: 'image', src: '/projects/thermostat-cover/before.jpeg', alt: 'Original wall-mounted thermostat before the cover was installed', caption: 'Before installation' },
    ],
  },
  {
    id: 'gelato-cart-caddy',
    title: 'Gelato Cart Service Caddy',
    category: 'Commissioned',
    year: '2026',
    lede: 'A fitted cup caddy that freed two gelato wells for two more flavours.',
    description: 'The cart had been using two gelato slots to hold cups. I designed a caddy that slides onto the side instead, working around the handles, knobs, screen, recesses, and the cart’s not-quite-simple shape.',
    tags: ['Fusion 360', '3D Printing', 'On-Site Measurement', 'Product Design', 'Client Work'],
    challenge: 'The caddy had to slide on cleanly without covering or colliding with any of the cart’s controls. There were a surprising number of small shapes and clearances to work around in one tight space.',
    learning: 'Take more measurements and photos than I think I need. My first set missed a few crucial details, and the first fit was very off. I went back, measured everything again, took a lot more photos, and the next version fit properly.',
    media: [
      { type: 'image', src: '/projects/gelato-cart-caddy/installed-angle.jpeg', alt: 'Custom gelato cup caddy fitted to the side of a service cart', caption: 'Installed on the cart' },
      { type: 'image', src: '/projects/gelato-cart-caddy/top-view.jpeg', alt: 'Top view of the fitted caddy holding gelato cups and serving tools', caption: 'Four fitted compartments' },
      { type: 'model', src: '/projects/gelato-cart-caddy/model.glb', alt: 'Interactive 3D model of the gelato cart service caddy', caption: 'Interactive 3D model' },
      { type: 'image', src: '/projects/gelato-cart-caddy/front-view.jpeg', alt: 'Front view of the custom gelato cart caddy in use', caption: 'In service' },
      { type: 'image', src: '/projects/gelato-cart-caddy/side-view.jpeg', alt: 'Side view showing the gelato caddy fitted around the cart hardware', caption: 'Fitted around the hardware' },
    ],
  },
];
