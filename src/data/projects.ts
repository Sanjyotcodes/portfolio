import { Project } from "./types";

export const projects: Project[] = [
  {
    slug: "plastic-detection",
    short: "SEACURE",
    domains: ["Embedded Systems", "Sensor Fusion", "Machine Learning", "Applied AI", "Data Visualisation"],
    title: "Plastic Detection — Sensor Fusion",
    tagline:
      "SEACURE: a low-cost prototype that identifies plastic waste from IR, ultrasonic and colour readings instead of a camera.",
    category: "hybrid",
    status: "complete",
    priority: 1,
    startDate: "[PLACEHOLDER — NEED USER INPUT]",
    pictogram: "sensor-array",
    context: "On-Job Training · CIIAR, DES Pune University · 26 May – 26 June 2026",
    bridge: { label: "predict.py", detail: "Random Forest · reads the Mega over USB serial" },
    tags: ["arduino", "sensors", "ir-sensors", "ultrasonic", "python", "machine-learning", "random-forest", "sensor-fusion", "processing", "synthetic-data"],
    hardware: {
      board: "Arduino Mega 2560",
      sensors: ["TCRT5000 IR reflective ×4", "HC-SR04 ultrasonic", "TCS34725 colour"],
      power: "5 V and 3.3 V from the Mega",
      communication: "USB serial, 115,200 baud",
    },
    software: {
      language: ["Python", "Processing", "Arduino C++"],
      mlModel: "Random Forest",
      features: [
        "Live dashboard with confidence score",
        "Reports UNCERTAIN below 60% confidence",
        "Surface check from IR spread",
        "CSV export of readings",
      ],
    },
    links: [
      {
        label: "GitHub",
        url: "https://github.com/Sanjyotcodes/Smart-Embedded-System-for-Marine-Plastic-Waste-Detection-and-Collection-",
      },
    ],
    sections: [
      {
        id: "problem",
        title: "Problem",
        content:
          "Plastic waste is building up in the ocean and on land. Camera-based systems can spot it, but they are expensive.\n\n" +
          "SEACURE is a low-cost prototype that takes a different route: it identifies plastic using simple sensors instead of a camera. Four infrared reflectance sensors, an ultrasonic distance sensor and a colour sensor all look at the same sample, and a machine-learning model combines their readings.\n\n" +
          "Sanjyot worked on it as the research project of his one-month On-Job Training (26 May to 26 June 2026) at the Centre for Interdisciplinary, Integrated and Applied Research (CIIAR), DES Pune University, under Dr. Rahul Mungikar, Director of CIIAR, with Dr. Prajakta Khadilkar and Dr. Vaibhav Khatavkar. The project's formal title was \u201cSmart Embedded System for Marine Plastic Waste Detection\u201d.",
        media: [
          {
            type: "image",
            src: "/images/plastic-detection/sensor-array.jpg",
            alt: "Close-up of the sensor head: four blue IR sensor modules in a row with the purple TCS34725 colour sensor in the middle and an HC-SR04 ultrasonic sensor below, mounted on a white foam strip and wired with jumper cables.",
            caption: "The sensor head: four IR sensors, the colour sensor in the centre and the ultrasonic sensor below.",
            width: 1200,
            height: 1289,
          },
        ],
      },
      {
        id: "architecture",
        title: "Architecture",
        content:
          "Every 50 ms (20 times a second) the Arduino Mega reads all six sensors and sends one line over USB: distance, the four IR values, then red, green, blue and clear light.\n\n" +
          "A dashboard written in Processing reads that stream and passes each reading to a Python model (predict.py) running alongside it. The model replies with a plastic type and a confidence score, which the dashboard shows live.",
        diagram: {
          name: "seacure",
          alt: "SEACURE architecture. A sensor head with four TCRT5000 IR sensors on analog pins A0 to A3, an HC-SR04 ultrasonic sensor on D9 and D10, and a TCS34725 colour sensor on I2C feeds an Arduino Mega 2560, which samples all six sensors every 50 ms. The Mega sends nine values per line over USB serial at 115,200 baud to a computer. There, the SEACURE dashboard in Processing passes each reading to predict.py, a Random Forest. At 60% confidence or more the dashboard shows the plastic type and confidence; below 60% it shows UNCERTAIN.",
          caption: "From sensor to verdict. Green: hardware. Blue: software.",
        },
      },
      {
        id: "hardware",
        title: "Hardware",
        content:
          "All six sensors run off one Arduino Mega. Each IR module is read through its analog output and averaged over five readings to smooth out noise. The colour sensor talks over I²C, with its white LED wired to stay on so every sample is lit the same way. The ultrasonic sensor measures how far away the sample is, and a reading that times out is marked invalid instead of being guessed.",
        table: {
          caption: "Pin mapping, taken from Seacure.ino",
          columns: ["Sensor", "Arduino Mega pins", "Power"],
          rows: [
            ["HC-SR04 ultrasonic", "TRIG → D9 · ECHO → D10", "5 V"],
            ["TCRT5000 IR ×4", "A0 · A1 · A2 · A3 (analog out)", "5 V"],
            ["TCS34725 colour", "SDA → D20 · SCL → D21 · LED → GND", "3.3 V"],
          ],
        },
      },
      {
        id: "data",
        title: "Data",
        content:
          "The first version's results weren't good enough, so the team trained the ML model on a synthetic dataset.\n\n" +
          "The dataset (SEACURE_Plastic_1000.csv in the repo) has 1,000 rows covering nine plastics: PET, HDPE, PVC, LDPE, PP, PS, PA6, PET-G and XPS/EPS, at distances of 10, 15 and 20 cm. Every row is tagged with a source: four published studies, plus 24 rows from the team's own bench experiment.\n\n" +
          "[PLACEHOLDER — NEED USER INPUT: How the synthetic rows were generated]",
        table: {
          caption: "Rows per source tag in SEACURE_Plastic_1000.csv",
          columns: ["Source tag", "Rows"],
          rows: [
            ["Leone 2021 (ESSD)", "415"],
            ["Zhu 2025", "258"],
            ["Ragaert 2019 (MicroNIR)", "164"],
            ["Masoumi 2012", "139"],
            ["Own bench experiment (Exp02)", "24"],
            ["Total", "1,000"],
          ],
        },
      },
      {
        id: "ml",
        title: "ML",
        content:
          "A Random Forest classifier takes each nine-value reading and predicts which of the nine plastics it is, with a confidence score.\n\n" +
          "Two details in the dashboard stop it from over-claiming. Below 60% confidence it shows UNCERTAIN and asks for the sample to be held steady. It also rates the surface as smooth, mixed or uneven based on how much the four IR readings disagree.\n\n" +
          "[PLACEHOLDER — NEED USER INPUT: Model accuracy]",
        media: [
          {
            type: "image",
            src: "/images/plastic-detection/seacure-dashboard.jpg",
            alt: "SEACURE dashboard: live distance gauge at 4.3 cm, four IR reflectance bars, an RGB colour reading, an IR trend line, a feed of recent detections, and a large ML prediction of PVC, resin code 3, at 73.3% confidence.",
            caption: "The dashboard with live sensor data. The model's current call is PVC (resin code 3) at 73.3% confidence; the feed on the right includes three earlier readings marked UNCERTAIN.",
            width: 1443,
            height: 982,
          },
        ],
      },
      {
        id: "build",
        title: "Build",
        content:
          "The first version used a different sensor placement and dashboard, and its results weren't good enough. For the second version the team rearranged the sensors and switched to an ML model trained on synthetic data.",
        media: [
          {
            type: "image",
            src: "/images/plastic-detection/bench-prototype.jpg",
            alt: "Earlier prototype on a desk: IR sensors and an ultrasonic sensor spread along a curved white foam strip, with the colour sensor at the left end, wired to an Arduino Mega and a breadboard. The IR modules' green power LEDs are lit.",
            caption: "Version 1: sensors spread along a curved foam strip.",
            width: 1280,
            height: 620,
          },
          {
            type: "image",
            src: "/images/plastic-detection/sensor-array.jpg",
            alt: "Version 2 sensor head: four IR sensors in a tight row with the colour sensor in the middle and the ultrasonic sensor directly below.",
            caption: "Version 2: a tighter array, with the colour sensor centred and the ultrasonic sensor below.",
            width: 1200,
            height: 1289,
          },
        ],
      },
      {
        id: "code",
        title: "Code",
        content:
          "The repository holds the Arduino firmware (Seacure.ino), the Processing dashboard (Dashboard.pde), the 1,000-row dataset and a wiring diagram. Two excerpts, unedited:",
        snippets: [
          {
            file: "Seacure.ino",
            lang: "cpp",
            note: "timeout guard + 5-sample IR averaging",
            code: "// \u2500\u2500 HC-SR04 \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\nint readUltrasonic() {\n  digitalWrite(TRIG_PIN, LOW);\n  delayMicroseconds(2);\n  digitalWrite(TRIG_PIN, HIGH);\n  delayMicroseconds(10);\n  digitalWrite(TRIG_PIN, LOW);\n\n  unsigned long duration = pulseIn(ECHO_PIN, HIGH, ECHO_TIMEOUT_US);\n  if (duration == 0) return -1;\n  int cm = (int)(duration / 58);\n  if (cm < 2 || cm > 400) return -1;\n  return cm;\n}\n\n// \u2500\u2500 TCRT5000 \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\nint readIR(int pin) {\n  long total = 0;\n  for (int i = 0; i < IR_SAMPLES; i++) {\n    total += analogRead(pin);\n    delayMicroseconds(200);\n  }\n  return (int)(total / IR_SAMPLES);\n}",
          },
          {
            file: "Dashboard.pde",
            lang: "java",
            note: "every reading is handed to the Python model",
            code: "void writeML(String line) {\n  if (mlProc == null || mlIn == null) return;\n  try { mlIn.write(line + \"\\n\"); mlIn.flush(); }\n  catch (Exception e) { println(\"ML write error: \" + e.getMessage()); mlOnline = false; }\n}\n\nvoid handleReading() {\n  writeML((int) distanceCm + \",\" + ir1 + \",\" + ir2 + \",\" + ir3 + \",\" + ir4\n          + \",\" + colR + \",\" + colG + \",\" + colB + \",\" + colClear);\n}",
          },
        ],
      },
      {
        id: "debug",
        title: "Debug",
        content: "What didn't work the first time, and what changed.",
      },
    ],
    debugLog: [
      {
        problem: "The first version didn't give good enough results.",
        cause: "The sensor placement and the first dashboard.",
        fix: "Rearranged the sensors and trained the ML model on a synthetic dataset.",
      },
    ],
  },
  {
    slug: "reverse-collision-lockout",
    short: "Reverse Lockout",
    domains: ["Automotive Safety", "Collision Avoidance", "Embedded Systems", "Robotics", "IoT"],
    title: "Reverse Collision Lockout System",
    tagline:
      "Scaled vehicle prototype that refuses to move while an obstacle is inside a safety distance: a proof of concept for locking out reverse gear in real cars.",
    category: "hardware",
    status: "complete",
    priority: 2,
    startDate: "[PLACEHOLDER — NEED USER INPUT]",
    pictogram: "vehicle",
    tags: ["esp32", "l298n", "wifi", "ps5-controller", "ultrasonic"],
    hardware: {
      board: "ESP32",
      sensors: ["Ultrasonic distance sensor (v2)"],
      actuators: ["L298N motor driver", "DC gear motors ×4"],
      communication: "Wi-Fi to a phone (v1) · PS5 controller (v2)",
    },
    links: [],
    sections: [
      {
        id: "concept",
        title: "Concept",
        content:
          "When a driver reverses or parks, it's easy to misjudge what's behind the car. This prototype tests a simple safeguard: if an obstacle is closer than a set safety distance, the vehicle ignores the throttle, so it can't move into the obstacle until the path is clear. In a full-size car, the same check would lock out reverse gear.\n\n" +
          "The idea was built and tested on a scaled-down four-wheel vehicle running on an ESP32, in two versions.",
        media: [
          {
            type: "image",
            src: "/images/reverse-lockout/ps5-controller.jpg",
            alt: "A hand holding a white PS5 DualSense controller in the foreground; the four-wheeled test vehicle, with yellow wheels, a battery pack and wiring on top, sits on a tiled floor behind it.",
            caption: "The scaled test vehicle and its PS5 controller (version 2).",
            width: 848,
            height: 478,
          },
        ],
      },
      {
        id: "wireless",
        title: "v1 · Wireless control",
        content:
          "The first version proved out wireless driving. A simple web controller on a phone connects to the ESP32 over Wi-Fi using the board's IP address, with forward, back, left and right controls.\n\n" +
          "[PLACEHOLDER — NEED USER INPUT: Phone-controller video stills]",
        diagram: {
          name: "reverse-lockout-v1",
          alt: "Version 1 control path. A web controller on the phone, with forward, back, left and right controls, connects over Wi-Fi to the ESP32's IP address. The ESP32 drives the L298N motor driver and four DC gear motors.",
        },
      },
      {
        id: "lockout",
        title: "v2 · Safety lockout",
        content:
          "The second version is driven with a PS5 controller, and an ultrasonic sensor continuously measures the distance to the nearest obstacle. Inside 5 cm, the lockout engages: the vehicle stays put however hard the stick is pushed, and it drives again only once the obstacle is removed.",
        diagram: {
          name: "reverse-lockout-v2",
          alt: "Version 2 control logic. The PS5 controller's throttle and the ultrasonic sensor's distance both go to the ESP32, which checks whether an obstacle is within 5 cm. If yes, it ignores the throttle and the vehicle stays put until the obstacle is removed. If no, it drives the L298N motor driver and the four DC gear motors.",
        },
        media: [
          {
            type: "video",
            src: "/video/reverse-lockout-demo.mp4",
            srcWebm: "/video/reverse-lockout-demo.webm",
            poster: "/video/reverse-lockout-demo-poster.jpg",
            alt: "Silent 11-second clip: a wooden board is placed next to the vehicle's ultrasonic sensor and the vehicle stays still while the PS5 controller is used; the board is lifted away and the vehicle drives off.",
            caption: "11-second test, no sound: obstacle placed by the sensor, the lockout holds the vehicle, then the obstacle is removed and it drives off.",
            width: 848,
            height: 478,
          },
          {
            type: "image",
            src: "/images/reverse-lockout/obstacle-blocked.jpg",
            alt: "A wooden board stands a few centimetres from the vehicle's ultrasonic sensor while a hand holds the PS5 controller in front of it.",
            caption: "Lockout engaged: obstacle within 5 cm, so the vehicle won't move.",
            width: 848,
            height: 478,
          },
          {
            type: "image",
            src: "/images/reverse-lockout/obstacle-cleared.jpg",
            alt: "A hand lifts the wooden board away from the vehicle while the PS5 controller is held in the foreground.",
            caption: "Lockout released: the obstacle is removed and the vehicle can drive again.",
            width: 848,
            height: 478,
          },
        ],
      },
    ],
    debugLog: [],
  },
  {
    slug: "student-os",
    short: "Student OS AI",
    domains: ["Applied AI", "Generative AI", "Software Development"],
    title: "Student OS AI",
    tagline:
      "One place for a student's attendance, timetable, tasks, notes, planner and grades, with Gemini-powered AI on top.",
    category: "software",
    status: "complete",
    priority: 6,
    startDate: "[PLACEHOLDER — NEED USER INPUT]",
    stack: "Next.js · Express · Gemini API",
    pictogram: "planner",
    tags: ["typescript", "nextjs", "react", "express", "postgresql", "gemini-api"],
    software: {
      language: "TypeScript",
      framework: "Next.js 14 + React · Express API",
      database: "PostgreSQL (Neon)",
      ai: "Google Gemini API",
      features: ["Attendance", "Timetable", "Tasks", "Notes", "Planner", "Grades"],
    },
    links: [],
    sections: [
      {
        id: "overview",
        title: "Overview",
        content:
          "Student OS AI pulls the everyday parts of student life into one dashboard: attendance, timetable, tasks, notes, a planner and grades.\n\n" +
          "Instead of typing a timetable in by hand, a student uploads a photo or PDF of it, reviews each class and confirms it. New subjects are created automatically.",
        media: [
          {
            type: "image",
            src: "/images/student-os/timetable.png",
            alt: "Student OS AI timetable page: a left sidebar with Dashboard, Attendance, Timetable, Tasks, Notes, Planner, Grades and Settings, an upload panel for a timetable photo or PDF, and Monday's classes listed: AI 08:30–10:30, DBMS 10:30–11:30, HDL 12:30–15:30.",
            caption: "Timetable: upload a photo or PDF, then confirm each class.",
            width: 738,
            height: 349,
          },
        ],
      },
      {
        id: "ai",
        title: "AI features",
        content:
          "The AI layer runs on the Google Gemini API. On the dashboard it writes a plain-language summary of attendance, and a student can ask follow-up questions such as how many more classes they can miss.\n\n" +
          "Once notes are uploaded, a student can ask questions about them and get answers drawn from their own notes.",
        media: [
          {
            type: "image",
            src: "/images/student-os/dashboard.png",
            alt: "Student OS AI dashboard: overall attendance 100%, an AI insights card summarising attendance across subjects, an 'Ask about your attendance' box, and per-subject cards for AI and DBMS marked Safe.",
            caption: "Dashboard with AI attendance insights and a question box.",
            width: 422,
            height: 225,
          },
        ],
      },
      {
        id: "features",
        title: "Features",
        content:
          "Attendance is tracked per subject against a 75% cutoff, with one-tap Present, Absent, Cancelled and Holiday buttons. Each subject shows whether it's safe and how many more classes can be missed. Tasks carry due dates and priority.",
        media: [
          {
            type: "image",
            src: "/images/student-os/attendance.png",
            alt: "Attendance page: subjects AI, DBMS, DSP and HDL, each with a percentage, a 75% cutoff, a Safe badge, and Present, Absent, Cancelled and Holiday buttons.",
            caption: "Attendance per subject, against a 75% cutoff.",
            width: 422,
            height: 210,
          },
          {
            type: "image",
            src: "/images/student-os/tasks.png",
            alt: "Tasks page: an input to add a task with a due date, and an upcoming task 'AI project Submission' tagged Medium.",
            caption: "Tasks with due dates and priority.",
            width: 422,
            height: 200,
          },
        ],
      },
      {
        id: "architecture",
        title: "Architecture",
        content: "A Next.js front end talks to a separate Express API written in TypeScript. Data lives in a hosted PostgreSQL database on Neon, and the API calls Gemini for the AI features.",
        diagram: {
          name: "student-os",
          alt: "Student OS AI architecture. A student uses a Next.js 14 and React front end covering attendance, timetable, tasks, notes, planner and grades. It talks to an Express API written in TypeScript, which reads and writes a PostgreSQL database hosted on Neon and calls the Google Gemini API for attendance insights and questions about notes.",
        },
      },
    ],
  },
  {
    slug: "line-follower",
    short: "Line Follower",
    domains: ["Robotics", "Embedded Systems", "Autonomous Navigation"],
    title: "Line Follower Robot",
    tagline: "Competition-ready two-wheel robot that tracks a black line using two IR sensors and an Arduino Mega.",
    category: "hardware",
    status: "complete",
    priority: 3,
    startDate: "[PLACEHOLDER — NEED USER INPUT]",
    pictogram: "line-robot",
    tags: ["arduino", "ir-sensors", "robotics"],
    hardware: {
      board: "Arduino Mega 2560",
      sensors: ["IR sensors ×2"],
      actuators: ["Drive motors ×2"],
    },
    links: [],
    sections: [
      {
        id: "overview",
        title: "Overview",
        content:
          "One of Sanjyot's early builds, and a fully working one: a two-wheel robot that follows a black line without help. Two IR sensors at the front watch the line, an Arduino Mega decides which way to steer, and two drive motors move it, with a castor wheel at the front for balance.\n\n" +
          "It was built to competition standard and demonstrated at Robo Club events at DES Pune University.",
        media: [
          {
            type: "diagram",
            src: "/images/line-follower/how-it-works.svg",
            alt: "Top-view diagram: two IR sensors at the front sit either side of a black line, a castor wheel supports the front, an Arduino Mega sits in the middle, and a drive motor and wheel are on each side at the back.",
            caption: "How the robot is laid out (diagram, not a photo of the build).",
            width: 800,
            height: 480,
          },
        ],
      },
      {
        id: "logic",
        title: "How it steers",
        content:
          "The two sensors sit just either side of the line. While both see the light floor, the line is between them and the robot drives straight. When one sensor drifts onto the black line, the robot slows the wheel on that side so it turns back toward the line.\n\n" +
          "The sketch below shows that logic. It was written for this page to explain the idea; the original code isn't available.",
        diagram: {
          name: "line-follower-logic",
          alt: "Steering logic. The robot reads its left and right IR sensors and checks which is over the line. Neither: both wheels forward. Left only: stop the left wheel and turn left. Right only: stop the right wheel and turn right. Both: stop, at the end of the track or a junction.",
          caption: "The same logic as the illustrative sketch below.",
        },
        snippets: [{ file: "line_follower_illustrative.ino", lang: "cpp", note: "illustrative, not the original code", code: "// Illustrative sketch: the standard two-sensor logic,\n// written for this page. Not the original competition code.\n\nconst int LEFT_IR  = 2;   // IR module, left of the line\nconst int RIGHT_IR = 3;   // IR module, right of the line\n\n// Most IR modules read HIGH over the black line.\n// The threshold pot on each module has to be calibrated for the track.\nbool onLine(int pin) { return digitalRead(pin) == HIGH; }\n\nvoid loop() {\n  bool left  = onLine(LEFT_IR);\n  bool right = onLine(RIGHT_IR);\n\n  if (!left && !right)      drive(FORWARD, FORWARD); // line is between the sensors\n  else if (left && !right)  drive(STOP, FORWARD);    // drifted right: turn left\n  else if (!left && right)  drive(FORWARD, STOP);    // drifted left: turn right\n  else                      drive(STOP, STOP);       // both on black: end or junction\n}" }],
      },
    ],
  },
  {
    slug: "mineguards",
    short: "MineGuards",
    domains: ["Disaster Management", "IoT", "Embedded Systems", "Machine Learning"],
    title: "MineGuards — Mine Subsidence Early Warning",
    tagline:
      "Smart India Hackathon 2026 proposal: a low-cost mesh of ESP32 sensor nodes that watches coal-mine ground for subsidence and raises four-tier graded alerts.",
    category: "hardware",
    status: "proposal",
    priority: 4,
    startDate: "2026-09",
    pictogram: "mine-node",
    context: "Smart India Hackathon 2026 · Team MINEGUARDS (DES038) · Consolation prize, DES Pune University internal round",
    tags: ["esp32", "esp-now", "raspberry-pi", "mpu6050", "lvdt", "gps", "isolation-forest", "lstm", "sih"],
    hardware: {
      board: "ESP32 (sensor node) · Raspberry Pi 4 (gateway)",
      sensors: [
        "MPU6050 IMU: tilt and vibration (I²C)",
        "LVDT: ground displacement (ADC)",
        "Crack-detection wire (GPIO)",
        "NEO-6M GPS: node location (UART)",
      ],
      power: "18650 Li-ion with solar charging, deep-sleep cycling (proposed)",
      communication: "ESP-NOW mesh, 2.4 GHz · MQTT uplink over Wi-Fi / 4G",
    },
    software: {
      language: ["C / C++ (ESP32)", "Python"],
      framework: "FastAPI · React + Leaflet.js (proposed)",
      database: "SQLite at the gateway · PostgreSQL + TimescaleDB (proposed)",
      mlModel: "Isolation Forest · Random Forest / XGBoost · LSTM (proposed)",
    },
    links: [],
    sections: [
      {
        id: "problem",
        title: "Problem",
        content:
          "Ground above underground coal-mine panels can subside with little visible warning. Surveys that check it periodically can miss the slow build-up that comes before a collapse.\n\n" +
          "MineGuards was Team MINEGUARDS' answer to Smart India Hackathon 2026 problem statement SIH26025, \u201cAI-Enabled Low Cost Real Time Mine Subsidence Monitoring, Prediction and Early Warning System\u201d (Hardware category, Disaster Management theme). The team won the consolation prize (fourth place) in DES Pune University's internal round on 7 September 2026.",
        media: [
          {
            type: "image",
            src: "/images/mineguards/solution.jpg",
            alt: "Proposal slide: MineGuards as a mesh of surface sensor nodes over underground coal-mine panels, linked by an ESP-NOW mesh to a Raspberry Pi edge gateway, an AI/ML engine and a GIS dashboard with four alert tiers: Normal, Watch, Warning and Critical.",
            caption: "From the team's proposal deck: the idea in one slide.",
            width: 1700,
            height: 956,
          },
        ],
      },
      {
        id: "design",
        title: "Proposed design",
        content:
          "Battery- and solar-powered sensor nodes sit on the surface above the mine panels. Each ESP32 node measures tilt and vibration, ground displacement and crack growth, and knows its own position from GPS.\n\n" +
          "The nodes talk to each other over ESP-NOW, which is built into the ESP32 and needs no router. A Raspberry Pi gateway collects their readings, stores them locally and raises alerts even when there is no internet connection. When a link is available, data goes on to a time-series database where machine-learning models look for anomalies and predict subsidence.\n\n" +
          "Alerts are graded in four tiers, Normal, Watch, Warning and Critical, and reach operators and DGMS inspectors on a GIS dashboard, by SMS and by email.",
        diagram: {
          name: "mineguards",
          alt: "MineGuards proposed architecture. ESP32 sensor nodes with an MPU6050 IMU, an LVDT, a crack-detection wire and a NEO-6M GPS form an ESP-NOW mesh. A Raspberry Pi 4 gateway aggregates the data, stores it in SQLite and raises edge alerts offline. When an uplink is available it sends data over MQTT to a PostgreSQL and TimescaleDB store, where Isolation Forest, Random Forest or XGBoost and LSTM models detect anomalies and predict subsidence. A GIS dashboard, SMS and email deliver four-tier alerts: Normal, Watch, Warning, Critical.",
          caption: "Proposed architecture, restated from the team's deck. Not yet built end to end.",
        },
        media: [
          {
            type: "image",
            src: "/images/mineguards/technical-approach.jpg",
            alt: "Technical approach slide: sensor node with MPU6050, LVDT, crack-detection wire, NEO-6M GPS and ESP32; ESP-NOW mesh; Raspberry Pi 4 gateway with SQLite and edge alerts; cloud with TimescaleDB and ML models (Kalman filter, Isolation Forest, Random Forest or XGBoost, LSTM); and a GIS dashboard with four alert tiers.",
            caption: "Technical approach slide from the deck.",
            width: 1700,
            height: 956,
          },
        ],
      },
      {
        id: "feasibility",
        title: "Feasibility",
        content:
          "Every part of the node is off the shelf, and the software stack is open source. The deck estimates \u20b91,500\u20132,200 per proof-of-concept node, with ESP-NOW removing the need for a separate radio module.\n\n" +
          "It also names the main risks and how to handle them: repeater nodes for ESP-NOW's roughly 200\u2013300 m line-of-sight range, deep sleep and solar charging for remote power, multi-sensor fusion to keep false alarms down, and IP65 enclosures for dust and moisture.",
        media: [
          {
            type: "image",
            src: "/images/mineguards/feasibility.jpg",
            alt: "Feasibility slide: off-the-shelf hardware, fully open-source stack, progressive AI, weeks of unattended operation and modular architecture; an estimated cost of 1,500 to 2,200 rupees per proof-of-concept node; a table of risks and mitigations; and a six-step pathway from prototype build to multi-coalfield rollout.",
            caption: "Feasibility, risks and the development pathway, from the deck.",
            width: 1700,
            height: 956,
          },
        ],
      },
      {
        id: "status",
        title: "Status",
        content:
          "MineGuards is a proposal. Early bench tests of the sensor node, with an ESP32 and a few of the sensors, have started. This page will grow as the hardware does.",
      },
    ],
  },
  {
    slug: "athleteguard-ai",
    short: "AthleteGuard AI",
    domains: ["Machine Learning", "Explainable AI", "Sports Analytics", "Software Development"],
    title: "AthleteGuard AI",
    tagline:
      "Readiness monitoring for football sports-science staff: calibrated three-day readiness-dip estimates with uncertainty, SHAP explanations and results reported honestly on held-out data.",
    category: "software",
    status: "complete",
    priority: 5,
    startDate: "[PLACEHOLDER — NEED USER INPUT]",
    stack: "React · FastAPI · XGBoost · SHAP",
    pictogram: "readiness",
    context: "Two versions: v1 on real SoccerMon data · 2.0 on a fully synthetic season",
    tags: ["python", "fastapi", "react", "typescript", "xgboost", "shap", "mapie", "sqlite"],
    software: {
      language: ["Python", "TypeScript"],
      framework: "React · FastAPI",
      database: "SQLite",
      mlModel: "Logistic regression · XGBoost · sigmoid calibration · MAPIE · SHAP",
      features: [
        "Squad overview with Alert / Watch / Routine status",
        "Per-player SHAP explanation",
        "Check-in and what-if sandbox",
        "Season replay with explicit outcome reveal",
        "2D / 3D tactics board",
        "Model lab with held-out results",
      ],
    },
    links: [
      { label: "GitHub · v1", url: "https://github.com/Sanjyotcodes/AthleteGuard_AI_v1" },
      { label: "GitHub · 2.0", url: "https://github.com/Sanjyotcodes/AthleteGuard_AI_2.0_Synthetic" },
    ],
    sections: [
      {
        id: "overview",
        title: "Overview",
        content:
          "Each morning, a football club's sports-science staff need to know which players may be heading for a dip in readiness. AthleteGuard AI estimates, for every player, the chance that their self-reported readiness falls at least one standard deviation below their own 28-day average on one of the next three days. It uses only data recorded before that morning.\n\n" +
          "Each estimate comes with a calibrated probability, an uncertainty set, an Alert, Watch or Routine status and a SHAP explanation of what pushed it up or down. The app is a decision-support research prototype, not a diagnosis or a medical clearance, and it says so on every screen.\n\n" +
          "It grew out of Sanjyot's earlier Football Fitness & Injury Risk Predictor and continues that work in two versions.",
        media: [
          {
            type: "image",
            src: "/images/athleteguard/v2-squad-overview.jpg",
            alt: "AthleteGuard AI 2.0 squad overview: a dark green sidebar with Squad overview, Athletes, Tactics board, Check-in and what-if, Review queue, Season replay, Model lab and Dataset and methods; banners stating demonstration data and that it is a decision-support research prototype; and status cards for Alert, Watch, Routine monitoring and Not enough data.",
            caption: "Squad overview (2.0, synthetic season). Every screen carries the demonstration-data and research-prototype notices.",
            width: 1440,
            height: 900,
          },
        ],
      },
      {
        id: "versions",
        title: "v1 and 2.0",
        content:
          "Version 1 is built on real data: the public SoccerMon dataset (Midoglu et al., 2024, CC BY 4.0), with 50 athletes and 17,008 wellness rows. Models were trained, calibrated and then locked before they were tested on a later season and on a second team.\n\n" +
          "Version 2.0 runs on a fully synthetic 2025/26 season: 500 fictional players in 21 fictional teams. A deterministic day-by-day simulator generates fixtures, training, wellness answers, injuries and illness, using only aggregate statistics from public data. 2.0 also adds an experimental seven-day new-injury score.",
        media: [
          {
            type: "image",
            src: "/images/athleteguard/v1-shap-explanation.jpg",
            alt: "Version 1 athlete analysis: a SHAP chart titled What influenced the model, listing ten features such as sleep quality count over 28 days and readiness mean over 28 days, with red bars pushing the output up and blue bars pulling it down, and a line stating that the base value plus all contributions equals the model output.",
            caption: "v1: the SHAP explanation for one player, in raw log-odds.",
            width: 1176,
            height: 990,
          },
          {
            type: "image",
            src: "/images/athleteguard/v2-readiness-trend.jpg",
            alt: "Version 2.0 overview charts: squad readiness over the last four weeks as a line chart, and a donut showing 18 of 24 players scored with an average three-day dip chance of 38 percent, above a histogram of players by chance band.",
            caption: "2.0: four-week squad readiness and who could be scored this morning.",
            width: 1440,
            height: 900,
          },
        ],
      },
      {
        id: "results",
        title: "Results",
        content:
          "Both versions lock their models before testing and publish what they measured, including targets they missed.\n\n" +
          "On real data (v1), discrimination stayed close to 0.56 AUROC, below the 0.70 research target, and the strict Alert policy produced no Alerts on the held-out cohorts. Thresholds were not changed after testing to make the demo look better.\n\n" +
          "On the synthetic season (2.0) the readiness model reached 0.669 and 0.659 AUROC on its two held-out cohorts. Those numbers describe the simulator, not real athletes.",
        table: {
          caption: "Readiness-dip model, AUROC on held-out data (from each repository's README and summary)",
          columns: ["Version", "Held-out cohort", "AUROC", "Data"],
          rows: [
            ["v1", "Team A, 2021 (later season)", "0.560", "Real · SoccerMon"],
            ["v1", "Team B, 2020–21 (second team)", "0.564", "Real · SoccerMon"],
            ["2.0", "Temporal holdout", "0.669", "Synthetic"],
            ["2.0", "External teams", "0.659", "Synthetic"],
            ["Target", "", "\u2265 0.70", ""],
          ],
        },
        media: [
          {
            type: "image",
            src: "/images/athleteguard/v2-model-lab.jpg",
            alt: "Model lab in version 2.0: a probability-calibration plot with points close to the diagonal (slope 0.98, intercept 0.12) and an ROC curve with a 95 percent bootstrap interval of 0.660 to 0.677.",
            caption: "2.0 model lab: calibration and ROC curve, labelled as measured on simulated players.",
            width: 1440,
            height: 900,
          },
        ],
      },
      {
        id: "interface",
        title: "Interface",
        content:
          "Beyond the squad overview, staff can open a player's history, try a check-in or a what-if change without touching recorded data, step through the season day by day with future outcomes hidden until they press Reveal, and plan a line-up on a 2D or 3D tactics board.",
        media: [
          {
            type: "image",
            src: "/images/athleteguard/v2-tactics-3d.jpg",
            alt: "Tactics board in 3D: a green football pitch in perspective with empty formation slots for a 4-3-3, beside a panel explaining how to fill a slot.",
            caption: "Tactics board in 3D (2.0).",
            width: 1440,
            height: 900,
          },
          {
            type: "image",
            src: "/images/athleteguard/v2-season-replay.jpg",
            alt: "Season replay: a frozen-model banner dated 15 April 2026 with Previous day and Next day buttons, a snapshot selector for one player, and a readiness-decline card showing a 60.1 percent calibrated probability with a Watch label.",
            caption: "Season replay: step through days with the outcome hidden until revealed.",
            width: 1440,
            height: 900,
          },
        ],
      },
      {
        id: "architecture",
        title: "Architecture",
        content:
          "A React front end talks to a FastAPI back end. Training scripts build features from past-only data, fit and calibrate the models and lock them with hashes before evaluation. SQLite keeps check-ins, prediction snapshots and staff review notes.",
        diagram: {
          name: "athleteguard",
          alt: "AthleteGuard AI architecture. Data, either the real SoccerMon subjective archive for v1 or the synthetic season simulator for 2.0, goes through past-only feature engineering into model training: logistic regression and XGBoost, sigmoid calibration and MAPIE conformal sets, locked with hashes before held-out evaluation. A FastAPI back end serves the locked models and SHAP explanations, stores check-ins, snapshots and review notes in SQLite, and feeds a React front end with the squad overview, athlete profiles, check-in sandbox, season replay, tactics board and model lab.",
        },
      },
    ],
  },
  {
    slug: "talentbridge",
    short: "TalentBridge",
    domains: ["Database Systems", "Software Development", "Data Visualisation"],
    title: "Talent Bridge",
    tagline:
      "Student talent and scholarship management system on MySQL: nine tables in third normal form, a single-query eligibility check, and a Developer Mode that shows the SQL behind every page.",
    category: "software",
    status: "complete",
    priority: 7,
    startDate: "[PLACEHOLDER — NEED USER INPUT]",
    stack: "Flask · MySQL · Chart.js",
    pictogram: "database",
    context: "DBMS mini project · B.Tech ECE, DES Pune University",
    tags: ["python", "flask", "mysql", "sql", "bootstrap", "chart.js"],
    software: {
      language: ["Python", "SQL", "JavaScript"],
      framework: "Flask · Bootstrap 5 · Chart.js",
      database: "MySQL 8 · 9 tables, 3NF",
      features: [
        "Students, institutions, competitions and achievements",
        "Certificates and verification",
        "Scholarships and applications",
        "Reports and dashboard charts",
        "Developer Mode: SQL for every page",
      ],
    },
    links: [{ label: "GitHub", url: "https://github.com/Sanjyotcodes/TalentBridge" }],
    sections: [
      {
        id: "overview",
        title: "Overview",
        content:
          "Talent Bridge records students' talents and achievements across 16 domains, from academics and robotics to music and sport, and connects students to scholarships they qualify for.\n\n" +
          "Everything lives in MySQL. Every action in the browser is a real SQL statement, so a record added in the web app can be shown straight away with a SELECT in the MySQL command line.",
        media: [
          {
            type: "image",
            src: "/images/talentbridge/dashboard.jpg",
            alt: "Talent Bridge dashboard: a navy sidebar with Dashboard, Students, Institutions, Talent Categories, Competitions, Achievements, Certificates, Scholarships, Applications and Reports; six count cards; a bar chart of achievements per talent category; a donut of scholarship application status; a line chart of achievements over time; and a bar chart of students per institution.",
            caption: "Dashboard, running on the project's sample data. Every number comes from a SQL query.",
            width: 1440,
            height: 900,
          },
        ],
      },
      {
        id: "database",
        title: "Database design",
        content:
          "Nine tables in third normal form: names such as an institution or a competition are stored once and found with JOINs. Foreign keys and CHECK constraints guard the data. Deleting a student removes their achievements, certificates and applications (CASCADE); institutions, categories and competitions can't be deleted while something still uses them (RESTRICT), and the app explains why instead of failing.",
        table: {
          caption: "Tables, from sql/schema.sql",
          columns: ["Table", "Holds", "Key relationship"],
          rows: [
            ["users", "Login accounts, hashed passwords, roles", "Optional link to a student"],
            ["institutions", "Schools, colleges, universities", "1 : M students"],
            ["students", "Student profiles", "M : 1 institution"],
            ["talent_categories", "The 16 talent domains", "1 : M competitions, scholarships"],
            ["competitions", "Competitions", "M : 1 category"],
            ["achievements", "A student's result in a competition", "Student \u00d7 competition, verified flag"],
            ["certificates", "One certificate per achievement", "1 : 1 achievement (UNIQUE)"],
            ["scholarships", "Scholarships, minimum CGPA, deadline", "Optional category"],
            ["scholarship_applications", "Who applied for what", "Student M : N scholarship, UNIQUE pair"],
          ],
        },
      },
      {
        id: "eligibility",
        title: "Eligibility",
        content:
          "A student can apply for a scholarship only if it is open, its deadline hasn't passed, the student's CGPA meets the minimum, and, when the scholarship belongs to a talent category, the student has at least one achievement in it. All of that is one SQL query.",
        snippets: [
          {
            file: "routes/applications.py",
            lang: "python",
            note: "ELIGIBLE_SQL: the whole eligibility rule in one query (excerpt)",
            code: "ELIGIBLE_SQL = \"\"\"\n    SELECT sc.scholarship_id, sc.name, sc.provider, sc.amount, sc.min_cgpa, sc.deadline,\n           tc.name AS category_name,\n           EXISTS (SELECT 1 FROM scholarship_applications ap\n                   WHERE ap.student_id = st.student_id\n                     AND ap.scholarship_id = sc.scholarship_id) AS already_applied\n    FROM scholarships sc\n    JOIN students st ON st.student_id = %s\n    LEFT JOIN talent_categories tc ON tc.category_id = sc.category_id\n    WHERE sc.status = 'Open'\n      AND sc.deadline >= CURDATE()\n      AND st.cgpa >= sc.min_cgpa\n      AND (sc.category_id IS NULL\n           OR EXISTS (SELECT 1\n                      FROM achievements a\n                      JOIN competitions c ON c.competition_id = a.competition_id\n                      WHERE a.student_id = st.student_id\n                        AND c.category_id = sc.category_id))",
          },
        ],
      },
      {
        id: "interface",
        title: "Interface",
        content:
          "Developer Mode is built for the viva: switch it on and every page lists the SQL it just ran, so the examiner sees the query behind each screen.",
        media: [
          {
            type: "image",
            src: "/images/talentbridge/developer-mode-sql.jpg",
            alt: "Top Students report with Developer Mode on: a ranked table of ten students with institution, achievements and total points, above a panel titled SQL executed for this page showing the SELECT with JOINs, GROUP BY, ORDER BY total points and LIMIT 10.",
            caption: "Developer Mode on the Top Students report: the query appears under the result.",
            width: 1440,
            height: 900,
          },
          {
            type: "image",
            src: "/images/talentbridge/student-profile.jpg",
            alt: "A student profile with contact details, CGPA and total points, a table of achievements and certificates with level, result, points and verification status, and the student's scholarship applications.",
            caption: "A student profile: achievements, certificates and applications in one place.",
            width: 1440,
            height: 900,
          },
          {
            type: "image",
            src: "/images/talentbridge/scholarship-distribution.jpg",
            alt: "Scholarship distribution report: total amount approved and a table of scholarships with status, award amount, applications, approvals and amount approved.",
            caption: "Scholarship distribution report.",
            width: 1440,
            height: 900,
          },
        ],
      },
    ],
  },
  {
    slug: "tapo",
    short: "Tapo",
    domains: ["Fintech", "Product Design", "Interactive Web"],
    title: "Tapo — Tap-to-Pay for Children",
    tagline:
      "Concept for a phone-free, parent-controlled tap-to-pay card for children aged 8 to 16, with a 49-second explainer film, a working two-sided simulator and a full business case.",
    category: "software",
    status: "complete",
    priority: 8,
    startDate: "2026",
    stack: "HTML · CSS · JS · GSAP",
    pictogram: "tap-card",
    context: "Finance Minor company proposal · 2026",
    tags: ["html", "css", "javascript", "gsap", "fintech"],
    software: {
      language: ["HTML", "CSS", "JavaScript"],
      framework: "GSAP · no framework, no build step",
      features: [
        "49-second scripted explainer film",
        "Two-sided simulator: child at the shop, parent's app",
        "Approval limit, daily and monthly caps, category blocks",
        "Scrubbable \u201ca day with Tapo\u201d use cases",
        "Business case: market, unit economics, roadmap",
      ],
    },
    links: [{ label: "GitHub", url: "https://github.com/Sanjyotcodes/Tappo" }],
    sections: [
      {
        id: "concept",
        title: "Concept",
        content:
          "Most children's payment apps need a phone, and many children between 8 and 16 don't carry one. Tapo is a tap-to-pay card instead: the child just taps it. The parent funds the account, sets limits, approves bigger purchases and freezes a lost card from the Tapo app. A ring and a keychain are planned as later devices.\n\n" +
          "Sanjyot designed and built the concept site as his Finance Minor company proposal. All financial figures on it are illustrative, and no real payments are made.",
        media: [
          {
            type: "image",
            src: "/images/tapo/hero.jpg",
            alt: "Tapo concept site hero: the headline Independence, one tap at a time, a short description, Watch the film and Try the prototype buttons, and an illustration of a blue Tapo card tapping a payment terminal showing 150 rupees at the school canteen.",
            caption: "The concept site. Click the card to tap it on the terminal.",
            width: 1440,
            height: 900,
          },
        ],
      },
      {
        id: "film",
        title: "The film",
        content:
          "A 49-second scripted explainer film, animated entirely with GSAP, follows Aarav and his mum through a month of pocket money, with chapters, play and pause, and scrubbing.",
        media: [
          {
            type: "video",
            src: "/video/tapo-film.mp4",
            srcWebm: "/video/tapo-film.webm",
            poster: "/video/tapo-film-poster.jpg",
            alt: "Silent 19-second excerpt of the Tapo film: the Tapo logo, then Aarav, aged 9, who has no phone; his mum adds 2,000 rupees in the Tapo app; Aarav gets a Tapo card with no app, login or PIN.",
            caption: "The first 19 seconds of the film, recorded from the site (no sound).",
            width: 960,
            height: 540,
          },
        ],
      },
      {
        id: "simulator",
        title: "Simulator",
        content:
          "The simulator plays both sides at once. On the left the child picks something at a shop and taps the card; on the right is the parent's app with balance, top-ups, an approval limit, daily and monthly caps, category blocks, a 30-second approval timer, and freeze and replace.\n\n" +
          "Every tap runs the same six checks in order and explains exactly why a purchase was approved, declined or sent to the parent.",
        media: [
          {
            type: "image",
            src: "/images/tapo/simulator.jpg",
            alt: "The two-sided simulator: on the left the child's shop with items such as school canteen and stationery, a payment terminal and the Tapo card; on the right the parent's Tapo app on a phone showing a 2,000 rupee balance and spending limits.",
            caption: "Try it yourself: the child at the shop and the parent's app, side by side.",
            width: 1440,
            height: 900,
          },
          {
            type: "image",
            src: "/images/tapo/day.jpg",
            alt: "A day with Tapo: a clock scrubber from 7 am to 10 pm, a timeline of purchases such as bus fare and school canteen marked approved, and the parent's phone lock screen filling with notifications.",
            caption: "A day with Tapo: scrub the clock to see each tap land on the parent's phone.",
            width: 1440,
            height: 900,
          },
        ],
        snippets: [
          {
            file: "js/prototype.js",
            lang: "javascript",
            note: "the checks every tap runs, in order (excerpt)",
            code: "const tests = [\n  () => S.frozen ? `This ${S.device} is frozen. Unfreeze it in the Card tab, or order a replacement.` : null,\n  () => S.blocked[it.cat] ? `The parent has blocked ${CATS[it.cat]} in Limits.` : null,\n  () => it.a > S.balance ? `Not enough balance: ${inr(S.balance)} left for a ${inr(it.a)} purchase. Add money on the Home tab.` : null,\n  () => S.spentToday + it.a > S.daily ? `This would take today's spending to ${inr(S.spentToday + it.a)}, over the ${inr(S.daily)} daily cap.` : null,\n  () => S.spentMonth + it.a > S.monthly ? `This would cross the ${inr(S.monthly)} monthly cap.` : null\n];",
          },
        ],
      },
      {
        id: "business",
        title: "Business case",
        content:
          "The proposal closes with a business case: market sizing, competition, revenue model, unit economics, a three-year projection, funding, risks and a roadmap. Every figure is marked as an illustrative planning assumption for a classroom project, not observed data.",
        media: [
          {
            type: "image",
            src: "/images/tapo/business.jpg",
            alt: "The business case section: a warning that all figures are illustrative planning assumptions, a menu of market size, competition, revenue model, unit economics, projection, funding, risk and roadmap, and nested TAM, SAM and SOM circles.",
            caption: "The business case, with its illustrative-figures notice.",
            width: 1440,
            height: 900,
          },
        ],
      },
    ],
  },
];
