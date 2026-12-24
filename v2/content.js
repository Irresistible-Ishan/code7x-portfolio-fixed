// Edit the cards here. Copy a complete {...}, including its comma, to add a new one.
// The first entry appears first. Use a unique, short, lowercase id for every post and pin.
const posts = [
  {
    id: 'slowing-down', topic: 'Reinforcement learning', title: 'Teaching a racing agent to slow down',
    summary: 'A turn in a Formula One simulation taught me why a fast car and a fast lap are different objectives.',
    paragraphs: [
      'For our FormulAI workshop at VIT Chennai, I needed a car that was cheap enough to simulate over many training steps. The useful part of racing for this exercise was the decision before a bend. How much speed can you carry into it and still make the turn?',
      'The environment uses a bicycle model. It treats the left and right wheels on each axle as one wheel. The car has a heading, a speed and a steering angle. At a given radius, doubling the speed takes four times as much lateral acceleration. A grip limit makes that relationship matter to the agent.',
      'Reward speed alone and the agent has a reason to accelerate straight off the track. In my environment notes I separated progress through waypoints, speed, distance from the centre and alignment with the track. Separating them makes it possible to inspect what a policy is actually being paid to do.',
      'The experiment I would run first is to hold the track and the training budget fixed, then reduce the speed reward. Compare completed laps and corner exits. A lower top speed might be a good trade if the agent spends more time on the track.'
    ]
  },
  {
    id: 'hand-in-72', topic: 'Computer vision', title: 'A hand in 72 numbers',
    summary: 'How I turned a webcam gesture into a spell for a game at Club Expo.',
    paragraphs: [
      'Two people can make the same sign at different distances from a camera. Even one person shifting a hand across the screen changes every raw landmark. For SpellMaster I wanted to compare poses without caring where the player was standing.',
      'The first step is to subtract the wrist coordinates from each of the 21 hand landmarks. I divide the result by the largest distance from the wrist. That gives 63 values, three per point. Moving a hand sideways or closer to the camera now has much less effect.',
      'I append the five wrist-to-fingertip distances and four distances between neighbouring fingertips. That brings the vector to 72 values. These last nine make the openness and spread of the fingers explicit.',
      'After normalising the vector, a dot product gives the cosine similarity to a saved gesture. I map the range from 0.85 to 1 onto a display score. That number measures similarity. It has no probabilistic calibration. A full rotation of the hand can still change the coordinate features.'
    ]
  },
  {
    id: 'puzzles', topic: 'Personal', title: 'Why I started coding',
    summary: 'Puzzles, repeated calculations and the first programs I wrote in class seven.',
    paragraphs: [
      'I used to make up maths problems for myself or search for puzzles online. Sometimes the interesting part was spotting a pattern. The less interesting part was doing the same calculation over and over to see if the pattern survived.',
      'I started coding in 2018, in class seven. Python let me try an idea on many more inputs than I could work out on paper. I kept coming back to it for the same reason, whether I was testing a formula or teaching a bot to do something in a game.',
      'I still like starting with a small question. Can a program recognise a hand sign? What would a racing agent learn if I changed the reward? The part I enjoy most is finding out where my first guess breaks.'
    ]
  },
];

// Set pinned to true to feature a source for every visitor. The star on the site is personal to a browser.
const references = [
  { id:'sid', type:'Paper', pinned:true, title:'Project Sid', author:'Altera et al. · 2024', note:'How groups of agents coordinate in Minecraft. A useful comparison for my experiments with memory and dialogue between NPCs.', url:'https://arxiv.org/abs/2411.00114' },
  { id:'ppo', type:'Paper', pinned:true, title:'Proximal Policy Optimization Algorithms', author:'Schulman et al. · 2017', note:'The policy update behind the racing workshop. I use the clipped objective to explain why one batch should only move the policy so far.', url:'https://arxiv.org/abs/1707.06347' },
  { id:'gym', type:'Repository', pinned:true, title:'Gymnasium', author:'Farama Foundation', note:'The environment interface I used to connect the car simulation to a learning algorithm.', url:'https://github.com/Farama-Foundation/Gymnasium' },
  { id:'her', type:'Paper', title:'Hindsight Experience Replay', author:'Andrychowicz et al. · 2017', note:'An idea for the cube simulator. Treat a state the agent reached as a different goal and learn from the attempt.', url:'https://arxiv.org/abs/1707.01495' },
  { id:'attn', type:'Paper', title:'Attention Is All You Need', author:'Vaswani et al. · 2017', note:'The paper behind my Transformer notebook. A starting point for working out the shapes of queries, keys and values.', url:'https://arxiv.org/abs/1706.03762' },
  { id:'sb3', type:'Repository', title:'Stable-Baselines3', author:'DLR-RM', note:'Implementations of PPO and other reinforcement learning algorithms. I used it with Gymnasium for FormulAI.', url:'https://github.com/DLR-RM/stable-baselines3' },
  { id:'sv', type:'Repository', title:'Supervision', author:'Roboflow', note:'Computer vision utilities I contributed to, including a fix for malformed hex colours and the matching reference docs.', url:'https://github.com/roboflow/supervision' },
];

const oss = [
  {
    project: 'Roboflow Supervision', note: 'Roboflow · 52k★', icon: 'gesture',
    status: 'merged', date: 'Nov 2026', pr: 3108,
    title: 'Reject multiple leading hashes in Color.from_hex',
    url: 'https://github.com/roboflow/supervision/pull/3108',
    summary: 'Color.from_hex accepted strings like "##ff00ff" while hex_to_rgba and is_valid_hex rejected them. Replaced lstrip with removeprefix, added parametrized regression tests, and verified the full 9,262-test suite. The fix shipped in supervision 0.33.0.'
  },
  {
    project: 'Roboflow Supervision', note: 'Roboflow · 52k★', icon: 'gesture',
    status: 'merged', date: 'Nov 2026', pr: 3106,
    title: 'Document hex color helpers in draw utils',
    url: 'https://github.com/roboflow/supervision/pull/3106',
    summary: 'Documented hex_to_rgba, rgba_to_hex, and is_valid_hex in the draw utilities guide so the public colour helpers are easy to find.'
  },
  {
    project: 'MuJoCo Playground', note: 'Google DeepMind · 2.4k★', icon: 'agents',
    status: 'open', date: 'Dec 2026', pr: 404,
    title: 'Handle malformed port and camera configs gracefully',
    url: 'https://github.com/google-deepmind/mujoco_playground/pull/404',
    summary: 'Hardened SO-101 real-robot setup against corrupt or non-object JSON port and camera configs: malformed files are backed up and regenerated with a warning, and invalid shapes raise clear resolution errors instead of crashing. Added 4 regression tests. Awaiting maintainer review.'
  },
  {
    project: 'Arduino Flasher CLI', note: 'Official Arduino repository', icon: 'chip',
    status: 'merged', date: 'Dec 2026', pr: 121,
    title: 'Link Flasher CLI to the official App Lab docs',
    url: 'https://github.com/arduino/arduino-flasher-cli/pull/121',
    summary: 'Replaced duplicated flashing instructions in the README with a direct link to the official App Lab documentation section, removing a redundant guide maintainers would have to keep in sync. Reviewed and approved by an Arduino maintainer.'
  },
  {
    project: 'Stable Diffusion WebUI Forge', note: 'Neo · 2k★', icon: 'cube',
    status: 'merged', date: 'Nov 2026', pr: 1611,
    title: 'Fix missing return in get_attn_precision',
    url: 'https://github.com/Haoming02/sd-webui-forge-classic/pull/1611',
    summary: 'Restored FP16→FP32 attention upcasting on the basic attention fallback by fixing a missing return, covering macOS ≥14.5 auto-upcast and --force-upcast-attention.'
  },
  {
    project: 'Stable Diffusion WebUI Forge', note: 'Neo · 2k★', icon: 'cube',
    status: 'merged', date: 'Nov 2026', pr: 1612,
    title: 'Remove duplicate process_before_every_sampling',
    url: 'https://github.com/Haoming02/sd-webui-forge-classic/pull/1612',
    summary: 'Removed a duplicate process_before_every_sampling definition that shadowed the ordered implementation, restoring extension callback ordering for the sampling hook.'
  },
  {
    project: 'Stable Diffusion WebUI Forge', note: 'Neo · 2k★', icon: 'cube',
    status: 'merged', date: 'Nov 2026', pr: 1673,
    title: 'Guard Extensions worker pool against zero workers',
    url: 'https://github.com/Haoming02/sd-webui-forge-classic/pull/1673',
    summary: 'Guarded the Extensions update thread pool against a zero or unknown worker count, preventing a ThreadPoolExecutor crash on single-core systems.'
  }
];

// Set repo only when there is a public repository. Otherwise the card displays its status and project notes.
const projects = [
  { title:'FormulAI', repo:'gymnasium-PPO-formulaOne-RL-MIC', type:'Simulation', status:'MIC workshop', tools:'Gymnasium · PPO · Python', icon:'track',
    summary:'A racing environment where an agent learns when to brake, steer and accelerate.',
    detail:'I developed the training environment and led the TechnoVIT 2026 workshop for 120+ students. We used a bicycle model for the car, trained a PPO policy and examined how rewards for progress, alignment and speed affect driving.', post:'slowing-down' },
  { title:'NPC AI middleware', type:'AI', tools:'Python · Qwen · Unity', icon:'agents', repo:'NPC-AI-Middleware',
    summary:'A local model gives game characters different memories, inventories and ways of acting.',
    detail:'I prototyped the runtime in a Discord world. Each character keeps a persona and short-term conversation history, and can use structured actions to pay another character or save a memory. The Unity integration is in development.' },
  { title:'Distributed rate limiter', type:'Systems', tools:'Go · Redis · Lua', icon:'gateway', repo:'redis-rate-limit-reverse-proxy',
    summary:'A gateway that shares a request budget across concurrent workers.',
    detail:'The reverse proxy checks a token bucket before it forwards traffic. I combined refill and consumption into one atomic Redis operation so two workers cannot spend the same token. The gateway returns HTTP 429 when the budget is exhausted.' },
  { title:'Academic assistant', type:'AI', status:'MIC · Private source', tools:'RAG · OpenCV · Tesseract', icon:'docs',
    summary:'A team assistant for more than 850 past exam papers across 170 courses.',
    detail:'I built the router and its second-pass judge to decide when to summarise, generate a quiz or answer a question. I also built OCR processing for scanned material and contributed to the retrieval pipeline.' },
  { title:'SpellMaster', repo:'Club-Expo-Spell-Masters', type:'Vision', status:'Club Expo · Team', tools:'Python · MediaPipe', icon:'gesture',
    summary:'Hand signs become game controls through a 72-dimensional gesture representation.',
    detail:'I implemented gesture recognition for our Club Expo game. The detector compares landmarks, fingertip distances and finger spread with recorded examples using cosine similarity.', post:'hand-in-72' },
  { title:'Digital cube', type:'Simulation', tools:'C · Python · ctypes', icon:'cube', repo:'digital-rubixcube-simulation',
    summary:'A compact cube engine with 18 moves and a Python interface for experiments.',
    detail:'I replaced a string-based representation with six arrays of nine integers in C. Python calls the compiled engine through ctypes. The deterministic simulator is the first step toward a solver using hindsight experience replay. The solver is still planned.' },
  { title:'Knowledge assistant', type:'AI', tools:'LlamaIndex · FAISS · Python', icon:'docs', repo:'AI-Knowledge-Assistant-RAG-LUNORSOFT-PVT-LTD',
    summary:'Document search and question answering for my Lunorsoft interview project.',
    detail:'I split documents into chunks and stored their embeddings in a local FAISS index. A separate query step retrieves passages for a model to use in its answer. This was my recruitment assignment, separate from the company’s internal products.' },
  { title:'Claire', type:'AI', tools:'Node.js · Mineflayer · Gemini', icon:'agents', repo:'Claire-Minecraft-BOT-nodejs',
    summary:'A Minecraft companion that connects natural language to in-game actions.',
    detail:'I connected dialogue to the same commands the bot already understood. It can follow a player, find trees and manage inventory. Separating the language layer let me test the game actions independently.' },
  { title:'AirMouse', type:'Vision', status:'Local prototype', tools:'OpenCV · MediaPipe · Python', icon:'gesture',
    summary:'A camera-based pointer with pinch controls for dragging, clicking and scrolling.',
    detail:'The prototype maps a smaller region of the webcam frame to the whole display. An exponential moving average reduces jitter. In scroll mode, cursor movement pauses so the page stays under the pointer.' },
  { title:'IntelliCure', repo:'IntelliCure-AI_SmartGlove_Health_Ecosystem', type:'Systems', status:'Team prototype', tools:'Arduino · WiFi · Python', icon:'gateway',
    summary:'A student smart-glove prototype connecting pulse and temperature sensors to a web interface.',
    detail:'Our multidisciplinary team explored how a wearable could collect readings and transmit them over Wi-Fi. The project combines an Arduino sensor sketch with a Python application. It is an engineering prototype.' },
  { title:'Murder Mystery', repo:'murder-mystery-MIC-TechnoVIT-AIML-workshop', type:'AI', status:'MIC · Team', tools:'AI backend · Interactive fiction', icon:'agents',
    summary:'A collaborative mystery game presented to more than 200 participants at Pre-TechnoVIT.',
    detail:'I contributed to the AI backend for the 2025 event. The club also demonstrated the game at four Club Expo showcases.' }
];

