/* =====================================================================
   ACHIEVER COACH MEDIA — WEBSITE CONTENT
   This is the only file you need to edit to update the website.

   How to add a video:
   - Reels / before-after / testimonials: upload the MP4 to Bunny Stream
     (or any video host) and paste its direct .mp4 link between the quotes.
   - YouTube: paste only the video ID. For https://youtu.be/AbC123xyz
     the ID is AbC123xyz.
   - Leave a link empty ("") and the site shows the designed placeholder.

   Rules: keep the quotes "..." and the comma at the end of each line.
   ===================================================================== */

window.SITE = {

  /* ---------- Basics ---------- */
  brand: "Achiever Coach Media",
  domain: "achievercoachmedia.com",
  company: "Achiever Coach Pvt. Ltd.",
  bookingUrl: "https://calendly.com/ajay-achievercoachmedia/15min",   // every "Book a call" button opens this
  email: "ajay@achievercoachmedia.com",
  instagram: "https://www.instagram.com/achievercoachmedia/",          // agency Instagram

  /* Founder links (shown in the footer). Leave a link "" to hide it. */
  founder: {
    name: "Ajay",
    instagram: "https://www.instagram.com/ajayram.xai/",   // handle changed Dec 9 2026 (old ajay.xai link is dead)
    youtube: "https://www.youtube.com/@AjayXAI",
    linkedin: "https://www.linkedin.com/in/ajayxai/",
  },
  /* ---------- About the founder (between Reviews and Pricing) ----------
     steps: a short timeline. Wrap a few words in <b>...</b> to brighten them. enabled: false hides the section. */
  about: {
    enabled: true,
    photo: "img/founder/ajay.jpg",
    tag: "Ajay Ram · Founder",
    headline: "I grew my own pages <span class=\"serif\">before I grew yours.</span>",
    steps: [
      { when: "2021", text: "Started with theme pages. One of them, <b>10X Achievers</b>, has <b>73K followers</b> today." },
      { when: "Then", text: "Moved to personal brands: coaches, founders and doctors who show up on camera." },
      { when: "Today", text: "<b>4,000+ videos</b> edited, and clients like Adam with us for <b>4+ years</b>." },
      { when: "Off the clock", text: "A computer science grad who loves building with <b>AI and automation</b>." },
    ],
    button: "Book a call with me",
    instagram: "https://www.instagram.com/ajayram.xai/", instagramLabel: "@ajayram.xai",
  },

  showSampleLabels: false,  // true shows SAMPLE tags on placeholder content

  /* ---------- Top of the page ---------- */
  hero: {
    eyebrow: "Video editing & content management for coaches, founders and creators",
    headline: "Video edits that grow",
    headlineAccent: "personal brands.",
    intro: "<b>4,000+ videos edited since 2021.</b> Reels, YouTube and podcast clips for coaches and founders. Send us your raw footage, or hand us the whole thing: research, scripts, editing, posting and growth. You show up on camera. We turn it into views, followers and booked calls.",
    primaryButton: "Get a free sample edit →",
    secondaryButton: "See 32 real edits",
    watchLink: "Watch 11 clients in 88 seconds",   // plays the client results reel below. "" hides it
  },
  /* ---------- Walking AI greeter (just above the stats line) ----------
     It walks, stops, turns to the visitor and says one line at a time (about every 4-5 seconds).
     gesture: "namaste" | "wave" | "" .  link: a section like "#results", or "book" for the booking link.
     Wrap a few words in <b>...</b> to colour them. Set enabled: false to hide it. */
  greeter: {
    enabled: false,   /* walking hero robot off (Dec 13): only the corner robot stays */
    messages: [
      { text: "Namaste! Welcome to <b>Achiever Coach Media</b>.", gesture: "namaste" },
      { text: "We're so grateful you're here.", gesture: "namaste" },
      { text: "<b>4,000+ videos</b> edited for coaches and founders." },
      { text: "Editing for clients around the world <b>since 2021</b>." },
      { text: "Hear it from <b>11 real clients</b> on camera.", link: "#testimonials" },
      { text: "<b>3+ years</b> editing Sam's reels: <b>2K to 496K</b> followers.", link: "#results" },
      { text: "Hi! Just checking in. Still with us?", gesture: "wave" },
      { text: "Adam went from <b>20K to 189K</b> followers.", link: "#results" },
      { text: "Our Stripe documentary passed <b>290K views</b>.", link: "#work" },
      { text: "Turn <b>1 long video</b> into <b>8–12 short clips</b>.", link: "#work" },
      { text: "Browse <b>32 real reels</b>, from fitness to animation.", link: "#reels" },
      { text: "See <b>raw vs. edited</b>, side by side.", link: "#before-after" },
      { text: "<b>100+ five-star</b> reviews from happy clients.", link: "#reviews" },
      { text: "Reels back in <b>48 hours</b>, two revisions included.", gesture: "wave" },
      { text: "Every plan is <b>priced on a quick call</b>.", link: "#packages" },
      { text: "Got questions? We answered <b>the common ones</b>.", link: "#faq" },
      { text: "Want a <b>free sample edit</b> of your own video?", link: "book", gesture: "namaste" },
    ],
  },

  /* ---------- Corner companion (same robot, follows the visitor down the page) ----------
     Point at something for ~half a second (or tap it on a phone) and it says one line about it, hands on its chin.
     {name}, {role}, {client}, {number}... are filled in from the card it's looking at. Set enabled: false to turn it off. */
  buddy: {
    enabled: true,
    lines: {
      hello: "I'll tag along. Point at anything and I'll tell you about it.",
      helloTouch: "I'll tag along. Tap anything and I'll tell you about it.",
      testimonial: "That's <b>{name}</b>, {role}. Tap to hear it straight from them.",
      highlight: "All <b>11 clients</b> in 88 seconds. My favourite video!",
      result: "<b>{client}</b>: {number} {label}. Real account, real numbers.",
      reel: "<b>{name}</b>. {desc} Tap to watch.",
      youtube: "{type}. Tap and it plays right here.",
      longform: "Our Stripe documentary. <b>290K+ views</b> and climbing.",
      beforeAfter: "Small window: <b>raw</b>. Big one: <b>our edit</b>. Tap for sound.",
      moment: "A real message from <b>{who}</b>. {note}.",
      tier: "<b>{name}</b>: we price it for you on a quick call.",
      tierRecommended: "This is the one we recommend for most coaches.",
      book: "15 minutes, free. Bring one raw video and we'll edit it.",
      clips: "One long video becomes <b>8–12 short clips</b>.",
      watchEnd: "Great one, right? There's more where that came from.",
      founder: "That's <b>Ajay</b>, our founder. You'll meet him on the call.",
    },
  },

  stats: [
    { value: "4,000+", label: "videos edited" },
    { value: "Since 2021", label: "editing for global clients" },
    { value: "100+", label: "five-star client reviews" },
    { value: "48 hr", label: "standard turnaround" },
  ],

  /* ---------- Reels (9:16) ----------
     A side-scrolling row with left/right arrows. The filter chips show one niche at a time.
     category: one of the reelFilters ids below.  length: shown on the card.
     preview: short silent loop shown in the row (about 10 s). video: the full reel with sound (opens on tap).
     poster: still image shown before the preview loads. */
  reelFilters: [
    { id: "all", label: "All" },
    { id: "coaches", label: "Business coaches" },
    { id: "fitness", label: "Fitness" },
    { id: "documentary", label: "Documentary" },
    { id: "animation", label: "Animation" },
    { id: "ai", label: "AI & tech" },
    { id: "ads", label: "Ads" },
    { id: "brands", label: "Brands & interviews" },
  ],
  reels: [
    { name: "Premium talking head", category: "coaches", client: "Adam · Private practice coach", description: "Bold titles, glass graphic cards and photo cutaways on every point.", length: "1:19",
      video: "videos/reels/adam-election.mp4", preview: "videos/reels/adam-election-preview.mp4", poster: "img/reels/adam-election.jpg" },
    { name: "Business story short", category: "documentary", client: "Aaron · Company deep dives", description: "Photo collages, stock screens and green keyword titles.", length: "0:48",
      video: "videos/reels/aaron-aura.mp4", preview: "videos/reels/aaron-aura-preview.mp4", poster: "img/reels/aaron-aura.jpg" },
    { name: "High-energy fitness edit", category: "fitness", client: "Fitness coach", description: "3D text, gym b-roll and fast cuts on every point.", length: "0:40",
      video: "videos/reels/fitness-muscle.mp4", preview: "videos/reels/fitness-muscle-preview.mp4", poster: "img/reels/fitness-muscle.jpg" },
    { name: "Animated story", category: "animation", client: "Story channel", description: "Illustrated characters and scenes, cut to a voiceover.", length: "0:49",
      video: "videos/reels/mine-salting.mp4", preview: "videos/reels/mine-salting-preview.mp4", poster: "img/reels/mine-salting.jpg" },
    { name: "Premium creator reel", category: "ai", client: "Our own channel", description: "Glowing UI cards and layouts that change every second.", length: "0:59",
      video: "videos/reels/agency-reel.mp4", preview: "videos/reels/agency-reel-preview.mp4", poster: "img/reels/agency-reel.jpg" },
    { name: "Coach ad", category: "ads", client: "Ads coach", description: "Offer up top, a wall of client wins, then the call to action.", length: "0:48",
      video: "videos/reels/ad-coach.mp4", preview: "videos/reels/ad-coach-preview.mp4", poster: "img/reels/ad-coach.jpg" },
    { name: "Sports coaching ad", category: "ads", client: "Pickleball coach", description: "Opens on a jump over the net, then injury graphics and a clear program offer.", length: "0:43",
      video: "videos/reels/ad-connor.mp4", preview: "videos/reels/ad-connor-preview.mp4", poster: "img/reels/ad-connor.jpg" },
    { name: "Course ad", category: "ads", client: "Adam · Private practice coach", description: "A long course cut down into one punchy ad, with bold captions and icon graphics.", length: "1:39",
      video: "videos/reels/adam-course-ad.mp4", preview: "videos/reels/adam-course-ad-preview.mp4", poster: "img/reels/adam-course-ad.jpg" },
    { name: "Team-building talk", category: "coaches", client: "Adam · Private practice coach", description: "Glass graphic cards and icon diagrams that map out every point.", length: "0:58",
      video: "videos/reels/adam-team.mp4", preview: "videos/reels/adam-team-preview.mp4", poster: "img/reels/adam-team.jpg" },
    { name: "Map story", category: "animation", client: "Aaron · History shorts", description: "Satellite maps, counters and routes that tell a story.", length: "1:33",
      video: "videos/reels/swiss-ww2.mp4", preview: "videos/reels/swiss-ww2-preview.mp4", poster: "img/reels/swiss-ww2.jpg" },
    { name: "Bold keyword captions", category: "fitness", client: "Sam · Fitness & nutrition coach", description: "Big two-colour captions, food graphics and body visuals.", length: "0:52",
      video: "videos/reels/sam-carbs.mp4", preview: "videos/reels/sam-carbs-preview.mp4", poster: "img/reels/sam-carbs.jpg" },
    { name: "Faceless documentary short", category: "documentary", client: "Our own channel", description: "No camera needed: voiceover, charts, logos and news clips.", length: "0:50",
      video: "videos/reels/nvidia-short.mp4", preview: "videos/reels/nvidia-short-preview.mp4", poster: "img/reels/nvidia-short.jpg" },
    { name: "Local business reel", category: "brands", client: "Car detailing studio", description: "Behind the scenes, clean captions and a premium grade.", length: "0:31",
      video: "videos/reels/car-detail.mp4", preview: "videos/reels/car-detail-preview.mp4", poster: "img/reels/car-detail.jpg" },
    { name: "AI tools explainer", category: "ai", client: "AI creator", description: "Screen recordings and app graphics, cut to his voice.", length: "0:48",
      video: "videos/reels/claude-memory.mp4", preview: "videos/reels/claude-memory-preview.mp4", poster: "img/reels/claude-memory.jpg" },
    { name: "Illustrated talking head", category: "coaches", client: "Adam · Mindset", description: "Flat illustrations and icons that act out what he says.", length: "0:56",
      video: "videos/reels/adam-perspective.mp4", preview: "videos/reels/adam-perspective-preview.mp4", poster: "img/reels/adam-perspective.jpg" },
    { name: "History explainer", category: "documentary", client: "History educator", description: "Archive art and photos around an expert on camera.", length: "0:51",
      video: "videos/reels/history.mp4", preview: "videos/reels/history-preview.mp4", poster: "img/reels/history.jpg" },
    { name: "Sports coaching reel", category: "fitness", client: "Pickleball coach", description: "On-court drills with bold titles on every cue.", length: "0:52",
      video: "videos/reels/pickleball.mp4", preview: "videos/reels/pickleball-preview.mp4", poster: "img/reels/pickleball.jpg" },
    { name: "Cinematic animation", category: "animation", client: "Story channel", description: "Moody animated scenes built around a twist.", length: "0:34",
      video: "videos/reels/firing-squad.mp4", preview: "videos/reels/firing-squad-preview.mp4", poster: "img/reels/firing-squad.jpg" },
    { name: "Fitness program ad", category: "ads", client: "Gym owner", description: "Scroll-stopping hook, transformations and a clear offer.", length: "1:05",
      video: "videos/reels/ad-fitness.mp4", preview: "videos/reels/ad-fitness-preview.mp4", poster: "img/reels/ad-fitness.jpg" },
    { name: "Street interview", category: "brands", client: "Law firm", description: "Multi-camera street Q&A with clean captions.", length: "1:03",
      video: "videos/reels/street-ebike.mp4", preview: "videos/reels/street-ebike-preview.mp4", poster: "img/reels/street-ebike.jpg" },
    { name: "Presenter-led brand reel", category: "brands", client: "Car detailing studio", description: "A team member on camera walking through the work, with kinetic captions.", length: "0:18",
      video: "videos/reels/car-presenter.mp4", preview: "videos/reels/car-presenter-preview.mp4", poster: "img/reels/car-presenter.jpg" },
    { name: "Health talk with b-roll", category: "coaches", client: "Adam · Health", description: "Food and lifestyle b-roll matched to every point.", length: "1:05",
      video: "videos/reels/adam-food.mp4", preview: "videos/reels/adam-food-preview.mp4", poster: "img/reels/adam-food.jpg" },
    { name: "Defense tech explainer", category: "documentary", client: "Aaron · Company deep dives", description: "Globe zooms, maps and bold keyword titles around a studio talking head.", length: "1:20",
      video: "videos/reels/aaron-golden-dome.mp4", preview: "videos/reels/aaron-golden-dome-preview.mp4", poster: "img/reels/aaron-golden-dome.jpg" },
    { name: "Punchy text hooks", category: "fitness", client: "Personal trainer", description: "Big red-and-white text hooks and gym b-roll.", length: "0:53",
      video: "videos/reels/low-energy.mp4", preview: "videos/reels/low-energy-preview.mp4", poster: "img/reels/low-energy.jpg" },
    { name: "Map and painting story", category: "animation", client: "History shorts", description: "Maps, classic paintings and battle scenes in one story.", length: "1:30",
      video: "videos/reels/joan.mp4", preview: "videos/reels/joan-preview.mp4", poster: "img/reels/joan.jpg" },
    { name: "Tutorial-style reel", category: "ai", client: "AI creator", description: "Step-by-step screens with the creator on camera.", length: "0:48",
      video: "videos/reels/claude-video.mp4", preview: "videos/reels/claude-video-preview.mp4", poster: "img/reels/claude-video.jpg" },
    { name: "Supplement ad", category: "ads", client: "Sam · Fitness & nutrition coach", description: "Funny hook, product shots and big captions.", length: "0:41",
      video: "videos/reels/sam-ad.mp4", preview: "videos/reels/sam-ad-preview.mp4", poster: "img/reels/sam-ad.jpg" },
    { name: "Cinematic speed ramp", category: "brands", client: "Car detailing studio", description: "Fast-to-slow speed ramps that make the car the star.", length: "0:15",
      video: "videos/reels/car-ramp.mp4", preview: "videos/reels/car-ramp-preview.mp4", poster: "img/reels/car-ramp.jpg" },
    { name: "Ancient mysteries", category: "documentary", client: "History educator", description: "Engravings, collage art and red keyword captions.", length: "1:09",
      video: "videos/reels/history-hermes.mp4", preview: "videos/reels/history-hermes-preview.mp4", poster: "img/reels/history-hermes.jpg" },
    { name: "Glow-text talking head", category: "fitness", client: "Nutrition coach", description: "Moody grade, glowing keyword text and food visuals.", length: "1:05",
      video: "videos/reels/reducing-cals.mp4", preview: "videos/reels/reducing-cals-preview.mp4", poster: "img/reels/reducing-cals.jpg" },
    { name: "Faceless AI story", category: "ai", client: "Our own channel", description: "AI-made scenes and glowing titles. No camera needed.", length: "0:54",
      video: "videos/reels/ai-dangerous.mp4", preview: "videos/reels/ai-dangerous-preview.mp4", poster: "img/reels/ai-dangerous.jpg" },
    { name: "Testimonial ad", category: "ads", client: "College admissions coach", description: "Founder story mixed with real student testimonials.", length: "0:53",
      video: "videos/reels/ad-testimonial.mp4", preview: "videos/reels/ad-testimonial-preview.mp4", poster: "img/reels/ad-testimonial.jpg" },
    /* row: false = only in the "Reels · 9:16" tile near the top, not in the scrolling row */
    { name: "On-location history reel", category: "documentary", client: "History creator", description: "Presenter on location, archive photos and clean captions on every line.", length: "1:12", row: false,
      video: "videos/reels/history-bialystok.mp4", preview: "videos/reels/history-bialystok-preview.mp4", poster: "img/reels/history-bialystok.jpg" },
    { name: "Glass-graphics talking head", category: "coaches", client: "Adam · Private practice coach", description: "Glass graphics built for each line, keyword captions and clean zooms.", length: "1:02", row: false,
      video: "videos/reels/adam-offer.mp4", preview: "videos/reels/adam-offer-preview.mp4", poster: "img/reels/adam-offer.jpg" },
    { name: "Founder explainer", category: "documentary", client: "Aaron · Company deep dives", description: "Pie charts, illustrated diagrams and a studio talking head.", length: "1:08", row: false,
      video: "videos/reels/aaron-bezos.mp4", preview: "videos/reels/aaron-bezos-preview.mp4", poster: "img/reels/aaron-bezos.jpg" },
  ],

  /* ---------- YouTube (16:9) ----------
     group: doc (Documentary tab) | pod (Podcast & talking head tab). Up to 6 per tab.
     youtubeId: the ID from the YouTube link. Empty = placeholder thumbnail.
     Put *stars* around one word of the title to colour it on the placeholder thumbnail. */
  /* The big "Documentary-style YouTube" tile near the top. Plays in place. "" youtubeId = designed placeholder. */
  featuredLongform: { youtubeId: "raSlv74C8V4", title: "Stripe is about to go crazy", label: "Client documentary · 290K+ views · 20:29" },

  youtubeTabs: [
    { id: "doc", label: "Documentary" },
    { id: "pod", label: "Podcast & stage talks" },
  ],
  youtube: [
    { group: "doc", title: "Bezos's $100B Plan for Project Prometheus is Finally Clear", type: "Client documentary · 57K+ views", duration: "14:17", youtubeId: "kpS-tHcQGnc" },
    { group: "doc", title: "The Money Belief Keeping You Broke | Global Business Summit", type: "Client stage talk · podcast-style intro", duration: "1:28:05", youtubeId: "3w7YmnQlv1E" },   // also in the Podcast tab until more videos are added
    { group: "doc", title: "Nvidia Lost Jensen Huang. The Real Problem Starts Now", type: "Our own channel · documentary", duration: "7:50", youtubeId: "YtzXzZh5dto" },
    { group: "pod", title: "The Money Belief Keeping You Broke | Global Business Summit", type: "Client stage talk · podcast-style intro", duration: "1:28:05", youtubeId: "3w7YmnQlv1E" },
  ],

  /* ---------- Before / after ----------
     Finished showcase videos: the raw footage in the small window, our edit in the big one.
     label: the chip. name: shown on the video. */
  beforeAfter: [
    { label: "YouTube documentary", name: "Aaron · 290K+ views", video: "videos/before-after/stripe-doc.mp4", poster: "img/before-after/stripe-doc.jpg" },
    { label: "Talking-head reel", name: "Adam · Private practice coach", video: "videos/before-after/adam-reel.mp4", poster: "img/before-after/adam-reel.jpg" },
    { label: "Business explainer short", name: "Aaron · Company deep dives", video: "videos/before-after/aaron-short.mp4", poster: "img/before-after/aaron-short.jpg" },
    { label: "Stage-talk intro", name: "Adam · Talk to YouTube intro", video: "videos/before-after/stage-intro.mp4", poster: "img/before-after/stage-intro.jpg" },
    { label: "Voice → animation", name: "Story channel · voiceover only", video: "videos/before-after/animation.mp4", poster: "img/before-after/animation.jpg" },
    { label: "Voice → documentary", name: "Our channel · voiceover only", video: "videos/before-after/nvidia-doc.mp4", poster: "img/before-after/nvidia-doc.jpg" },
  ],

  /* ---------- Client results (follower growth) ----------
     Real accounts. number = growth while working with us. before / after = the small line under it ("" hides one).
     now = the small "followers now" card with the curve. Instagram and YouTube don't let a website read
     counts by itself, so update count + asOf here when they change.  platform: instagram | youtube.
     note: optional line under it.  photo: their face circle. */
  results: [
    { number: "2K → 496K", label: "Instagram followers over 3+ years of our edits", before: "Started <b>2K</b>", after: "With us <b>75K</b>", client: "Sam", detail: "Fitness & nutrition coach", photo: "img/testimonials/sam-face.jpg", color: "#2a6f9e", proof: "img/proof/sam-insights.jpg",
      now: { count: "496K", label: "Followers now", platform: "instagram", asOf: "Nov 2026" } },
    { number: "20K → 189K", label: "Instagram followers · 4 years with us", before: "Started <b>20K</b>", after: "", client: "Adam", detail: "Private practice coach", photo: "img/testimonials/adam-face.jpg", color: "#2d5a46",
      now: { count: "189K", label: "Followers now", platform: "instagram", asOf: "Dec 2026" } },
    { number: "0 → 10K", label: "YouTube subscribers · in 4 months", before: "Started <b>0</b>", after: "Day 28 <b>1,300</b>", client: "Aaron", detail: "Founder · YouTube channel", photo: "img/testimonials/aaron-face.jpg", color: "#7a3b2a",
      now: { count: "12.2K", label: "Subscribers now", platform: "youtube", asOf: "Dec 2026" } },
    { number: "2K → 45K", label: "Instagram followers", before: "Started <b>2K</b>", after: "", client: "Rob", detail: "Online fitness coach", photo: "img/testimonials/rob-face.jpg", color: "#5b1f2a",
      now: { count: "45.1K", label: "Followers now", platform: "instagram", asOf: "Nov 2026" } },
    { number: "3K → 38.7K", label: "Instagram followers", before: "Started <b>3K</b>", after: "", client: "Dr. Matt", detail: "Marketer & content creator", photo: "img/testimonials/matt-face.jpg", color: "#4b3a7a",
      now: { count: "38.7K", label: "Followers now", platform: "instagram", asOf: "Nov 2026" } },
  ],

  /* ---------- Client results reel ----------
     The 88-second highlight of all client testimonials. Plays first in the testimonial player,
     from the centre of the orbit, and from the "Watch 11 clients" link at the top. */
  highlight: {
    video: "videos/testimonials/client-results.mp4", poster: "img/testimonials/client-results-poster.jpg",
    quote: "Eleven coaches and founders on what it's like to work with us. Strategy, content, speed and results.",
    result: "Real clients · real accounts", name: "Achiever Coach Media", role: "Client results reel · 1:29",
  },

  /* ---------- Video testimonials (the orbit) ----------
     The first 8 go on the outer ring, the rest on the inner ring.
     video: MP4 link of the testimonial. photo: square face photo for the circle. poster: frame shown before play.
     First names only, so nobody can look clients up and DM them. Results and quotes are the clients' own words. */
  testimonials: [
    { name: "Sam", role: "Online fitness & nutrition coach", result: "Significant increase in revenue", quote: "He is so good at creating very attention-grabbing, entertaining videos that have helped me grow my online presence.", video: "videos/testimonials/sam.mp4", poster: "img/testimonials/sam-poster.jpg", photo: "img/testimonials/sam-face.jpg", length: "00:38", face: "f1", color: "#2a6f9e" },
    { name: "Adam", role: "Private practice coach", result: "\"Who does your videos?\" every day", quote: "I send these raw videos to him and he turns them into magic.", video: "videos/testimonials/adam.mp4", poster: "img/testimonials/adam-poster.jpg", photo: "img/testimonials/adam-face.jpg", length: "00:32", face: "f3", color: "#2d5a46" },
    { name: "Aaron", role: "Founder · YouTube channel", result: "0 → 1,300 subscribers in 28 days", quote: "We went from zero subscribers to 1,300 subscribers in just 28 days.", video: "videos/testimonials/aaron.mp4", poster: "img/testimonials/aaron-poster.jpg", photo: "img/testimonials/aaron-face.jpg", length: "00:31", face: "f6", color: "#7a3b2a" },
    { name: "Dr. Matt", role: "Marketer & content creator", result: "Higher engagement", quote: "He's helped so much improve my engagement as well as just streamline my content process.", video: "videos/testimonials/matt.mp4", poster: "img/testimonials/matt-poster.jpg", photo: "img/testimonials/matt-face.jpg", length: "00:33", face: "f2", color: "#4b3a7a" },
    { name: "Stefan", role: "Gym owner & fitness coach", result: "Feedback done immediately", quote: "Any type of feedback, I say it's just done immediately.", video: "videos/testimonials/stefan.mp4", poster: "img/testimonials/stefan-poster.jpg", photo: "img/testimonials/stefan-face.jpg", length: "01:01", face: "f5", color: "#6b5a2a" },
    { name: "Rob", role: "Online fitness coach", result: "Half the workload off his hands", quote: "He's helped me with a lot of tips to create the content, as well as taking half the workload off my hands.", video: "videos/testimonials/rob.mp4", poster: "img/testimonials/rob-poster.jpg", photo: "img/testimonials/rob-face.jpg", length: "00:44", face: "f4", color: "#5b1f2a" },
    { name: "Michael", role: "Trainer & mobility coach", result: "Found his voice on social media", quote: "He has really helped me elevate my content on social media and really helped me find my voice.", video: "videos/testimonials/michael.mp4", poster: "img/testimonials/michael-poster.jpg", photo: "img/testimonials/michael-face.jpg", length: "00:36", face: "f1", color: "#1f4a6b" },
    { name: "Danielle", role: "Life & leadership coach", result: "Coached on camera, not just edited", quote: "Just give him one month and he will blow your expectations out of the water.", video: "videos/testimonials/danielle.mp4", poster: "img/testimonials/danielle-poster.jpg", photo: "img/testimonials/danielle-face.jpg", length: "00:43", face: "f3", color: "#3a5a2a" },
    { name: "Krista", role: "Bridal nutritionist & fitness coach", result: "Constant DMs: \"How do you do that?\"", quote: "He helps me with my captions and putting in the B-roll, which makes my content way more engaging.", video: "videos/testimonials/krista.mp4", poster: "img/testimonials/krista-poster.jpg", photo: "img/testimonials/krista-face.jpg", length: "00:25", face: "f2", color: "#7a5a2a" },
    { name: "John", role: "Coach, new to video", result: "Scripts, hooks and CTAs, not just edits", quote: "He went way above and beyond what you would get in just a basic video editor. I cannot recommend anyone better.", video: "videos/testimonials/john.mp4", poster: "img/testimonials/john-poster.jpg", photo: "img/testimonials/john-face.jpg", length: "00:28", face: "f6", color: "#2a3a7a" },
    { name: "Tony", role: "Business owner", result: "6 months of content together", quote: "A lot of them over-promise and under-deliver. Ajay is the real deal.", video: "videos/testimonials/tony.mp4", poster: "img/testimonials/tony-poster.jpg", photo: "img/testimonials/tony-face.jpg", length: "00:51", face: "f5", color: "#5a2a4b" },
  ],

  /* ---------- Written reviews (scrolling wall) ----------
     Real Fiverr reviews, word for word (trimmed). anon: true = the buyer used a username, so we show their niche instead. */
  rating: { score: "5.0", count: "100+", sources: "Google, Upwork and Fiverr" },
  reviews: [
    { text: "Ajay's work exceeded my expectations in terms of both quality and creativity. The videos created were nothing short of stunning.", name: "Luxury real estate marketer", place: "Fiverr · United States", anon: true },
    { text: "Unique content for every single delivery. This is my 5th purchase and it's not my last!", name: "Social media agency", place: "Fiverr · verified order", anon: true },
    { text: "He is always looking at the goals you wanna reach with his gig, not looking for easy $. Really recommend to start your growth with him.", name: "Attila B.", place: "Fiverr · verified order" },
    { text: "Great communication, amazing reels. Ajay is truly a (hidden) gem on Fiverr.", name: "Bishal", place: "Fiverr · verified order" },
    { text: "Great communication and understood the assignment very well. Delivery was even early.", name: "Legal services business", place: "Fiverr · verified order", anon: true },
    { text: "They truly understood my needs and went above and beyond to ensure that I received a high-quality product that exceeded my expectations.", name: "Motivational page owner", place: "Fiverr · verified order", anon: true },
    { text: "Very attentive to the comments and very flexible. Overall, their delivery experience was 10/10 for my project.", name: "Marvin", place: "Fiverr · verified order" },
    { text: "Delivered exactly what was promised. Even placed logo into each video. Highly recommended!", name: "Kevin D.", place: "Fiverr · verified order" },
    { text: "The videos are high quality and he took his time to answer all of my questions. I look forward to working with him again.", name: "Fiverr buyer", place: "Fiverr · verified order", anon: true },
    { text: "Very humble and passionate person. These guys know what they are doing.", name: "Fred", place: "Fiverr · verified order" },
    { text: "He was extremely patient with me and hard working. Great job done!!! Highly recommended!!!", name: "Juliette", place: "Fiverr · verified order" },
    { text: "Ajay did a great job with my video! He returned the final version back quickly and it was just what I was looking for.", name: "Arielle", place: "Fiverr · verified order" },
    { text: "He delivers what you want and it doesn't matter if he has to do a bit more than asked. Very satisfied!", name: "Carlos", place: "Fiverr · verified order" },
    { text: "Everything as advertised. Great communication and service. Definitely using again.", name: "Ron L.", place: "Fiverr · verified order" },
    { text: "Understood the task required and happy to make changes. Would recommend and buy from again. Went above and beyond for me.", name: "Anis", place: "Fiverr · verified order" },
    { text: "This guy is a few steps ahead. He is a creative designer. Highly recommend this guy for work.", name: "Bhumika", place: "Fiverr · verified order" },
    { text: "He went over and beyond to ensure I was a happy customer and I am. Would recommend his services again.", name: "Fiverr buyer", place: "Fiverr · verified order", anon: true },
    { text: "Highly recommend. Great communication and sent samples before purchase. Awesome customer service.", name: "Fiverr buyer", place: "Fiverr · verified order", anon: true },
    { text: "They did a great and timely job on making my videos. I will be continuing to work with them in the future.", name: "Fiverr buyer", place: "Fiverr · verified order", anon: true },
  ],

  /* ---------- Pricing ----------
     price: "$1,400" or "Custom". recommended: true puts the red badge on it.
     Items starting with "+ " get a blue dot (extras on top of the plan before). */
  pricingNotes: {
    editing: "You record and send footage. We edit and deliver ready-to-post videos. Monthly plans, priced on a quick call.",
    management: "We run your content end to end: research, scripts, editing, posting and lead generation. Monthly plans, priced on a quick call.",
  },
  managementSteps: ["Research", "Scripting", "Shoot guidance", "Editing", "Posting", "Growth & leads"],
  /* showPrices: false = plan cards show no price line at all (Dec 13 2026: prices hidden,
     the numbers stay below so they can come back by setting this to true). */
  showPrices: false,
  pricing: {
    editing: [
      { tag: "Starter", name: "Reels", price: "$600", per: "/ month", for: "For coaches and creators who record their own content and want it to look professional.",
        items: ["10 edited reels a month", "Captions in your brand font and colours", "Hook-first cut on every video", "48-hour turnaround, 2 revision rounds"], button: "Book a call" },
      { tag: "Growth", name: "Reels + YouTube", price: "$1,600", per: "/ month", recommended: true, for: "For personal brands posting daily and building a YouTube channel alongside.",
        items: ["20 reels + 2 YouTube videos a month", "YouTube thumbnails included", "Hook and script feedback before you record", "Dedicated editor and shared Slack channel"], button: "Book a call" },
      { tag: "Studio", name: "Long-form + Clips", price: "Custom", per: "", for: "For podcasts and documentary-style channels with bigger volume.",
        items: ["Weekly long-form edits", "Each podcast cut into 10+ clips", "Motion graphics, maps and charts", "Priority turnaround"], button: "Book a call" },
    ],
    management: [
      { tag: "Brand Builder", name: "Done-for-you Instagram", price: "$2,000", per: "/ month", for: "We plan, script, edit and post. You record once a week.",
        items: ["Monthly content research and calendar", "Scripts for 16 videos", "Editing, captions and thumbnails", "Scheduling and posting", "Monthly growth report"], button: "Book a call" },
      { tag: "Growth Engine", name: "Content that brings leads", price: "$3,000", per: "/ month", recommended: true, for: "Instagram plus YouTube, built to turn viewers into booked calls.",
        items: ["Everything in Brand Builder", "+ 25 reels + 2 YouTube videos", "+ Lead magnet and DM keyword funnels", "+ Profile, bio and highlight setup", "+ Weekly strategy call"], button: "Book a call" },
      { tag: "Partner", name: "Your full content team", price: "Custom", per: "", for: "Multi-platform brands, podcasts and founders with a team behind them.",
        items: ["All platforms, any volume", "On-site or remote shoot direction", "Paid ads creative", "Dedicated content manager"], button: "Book a call" },
    ],
  },

  /* ---------- Tools ----------
     icon keys available: premiere, aftereffects, photoshop, frameio, drive, notion, slack, loom */
  tools: [
    { icon: "premiere", name: "Premiere Pro", use: "Editing" },
    { icon: "aftereffects", name: "After Effects", use: "Motion graphics" },
    { icon: "photoshop", name: "Photoshop", use: "Thumbnails" },
    { icon: "frameio", name: "Frame.io", use: "Time-stamped review" },
    { icon: "drive", name: "Google Drive", use: "Raw uploads" },
    { icon: "notion", name: "Notion", use: "Content calendar" },
    { icon: "slack", name: "Slack", use: "Daily updates" },
    { icon: "loom", name: "Loom", use: "Walkthroughs" },
  ],

  /* ---------- FAQ ---------- */
  faq: [
    { q: "How fast do I get my videos?", a: "Reels come back within 48 hours of upload. YouTube edits take 4 to 6 working days depending on length and graphics." },
    { q: "What's the difference between editing and full management?", a: "With editing, you plan and record and we edit. With full management we also research topics, write your scripts, post the videos and run the funnels that turn viewers into leads." },
    { q: "How many revisions are included?", a: "Two rounds per video. Most clients need one after the first couple of weeks, once we know their style." },
    { q: "Can you match my existing style or brand?", a: "Yes. Send us your brand kit or a few reference videos and we build a style guide for your account before the first edit." },
    { q: "Do I need professional cameras or lighting?", a: "No. Most of our clients record on a phone. We send a one-page setup guide for lighting and audio on day one." },
    { q: "Do you edit in Hindi or other languages?", a: "We edit in English and Hindi, with captions in either, or in Hinglish written in Roman script." },
    { q: "Is there a lock-in contract?", a: "No. Plans are month to month. You can pause, upgrade or cancel with 14 days' notice." },
  ],
};
