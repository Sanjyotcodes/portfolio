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
          "SEACURE is a low-cost prototype that takes a different route: it identifies plastic using simple sensors instead of a camera. Four infrared reflectance sensors, an ultrasonic distance sensor and a colour sensor all look at the same sample, and a machine-learning model combines their readings.",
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
    connections: [],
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
    connections: [],
  },
  {
    slug: "football-injury",
    short: "Football Fitness",
    domains: ["Machine Learning", "Predictive Analytics", "Applied AI", "Sports Analytics", "Data Visualisation"],
    title: "Football Fitness & Injury Risk Predictor",
    tagline:
      "Streamlit app that tells a coach whether a player is fit to play, with recommended minutes and a check-by-check breakdown.",
    category: "software",
    status: "complete",
    priority: 3,
    startDate: "[PLACEHOLDER — NEED USER INPUT]",
    tags: ["python", "machine-learning", "random-forest", "scikit-learn", "xgboost", "streamlit", "sports-analytics"],
    software: {
      language: "Python",
      framework: "Streamlit",
      mlModel: "Random Forest · Gradient Boosting · XGBoost · SVM",
      features: [
        "Fit / Not fit call per player",
        "Recommended playing minutes",
        "Check-by-check decision breakdown",
        "Side-by-side model comparison",
      ],
    },
    links: [
      { label: "GitHub", url: "https://github.com/Sanjyotcodes/Football-Player-Fitness-Injury-Prediction-System" },
    ],
    sections: [
      {
        id: "problem",
        title: "Problem",
        content:
          "Before a match, a team has to decide whether each player is ready to play. Overplaying a player who is carrying fatigue or a recent injury raises the chance of getting hurt again.\n\n" +
          "This app takes a player's stats and injury history and gives the team a clear answer: fit to play or not, how many minutes to play them, and which checks they passed or failed. The aim is to help reduce avoidable injuries.",
        media: [
          {
            type: "image",
            src: "/images/football/dashboard-overview.jpg",
            alt: "Football Fitness Predictor dashboard: a sidebar with player lookup, dataset info and the best model (Gradient Boosting, accuracy 0.992), and a main panel showing 1,299 records, 88.5% fit players, 78 average injury days, 70.6 average pace and 4 models trained.",
            caption: "The app's dashboard, running from the GitHub repo.",
            width: 1440,
            height: 840,
          },
        ],
      },
      {
        id: "data",
        title: "Data",
        content:
          "The app uses 1,299 player-season records covering 603 professional footballers across the 2016 to 2020 seasons. Each row combines FIFA ratings (pace, physique, overall) with minutes played and days missed through injury.\n\n" +
          "Nine of those stats are fed to the models:",
        table: {
          caption: "Model inputs, from app.py",
          columns: ["Input", "What it measures"],
          rows: [
            ["age", "Player age"],
            ["pace", "FIFA pace rating"],
            ["physic", "FIFA physique rating"],
            ["fifa_rating", "Overall FIFA rating"],
            ["cumulative_minutes_played", "Career workload in minutes"],
            ["season_days_injured", "Days injured this season"],
            ["avg_days_injured_prev_seasons", "Average days injured in past seasons"],
            ["work_rate_numeric", "Work rate (Low/Low → High/High as a number)"],
            ["bmi", "Body-mass index"],
          ],
        },
      },
      {
        id: "model",
        title: "Model",
        content:
          "A player is labelled fit when they pass at least 4 of 6 checks: fewer than 30 injury days this season, pace above 60, physique above 60, under 8,000 career minutes, a past-injury average under 20 days, and a work rate of at least moderate. A second target, recommended minutes (0 to 90), is worked out from injury days, workload, pace and physique.\n\n" +
          "Four models are trained on the same 80/20 split and compared: Random Forest, Gradient Boosting, XGBoost and an SVM. On the held-out 20%, Gradient Boosting matched the fit label 99.2% of the time, XGBoost 98.8%, Random Forest 98.1% and the SVM 91.9%.\n\n" +
          "Those scores show how well each model learns the 4-of-6 rule, since the label is calculated from the same stats the models see. They aren't a measure of predicting real future injuries. For scale, always answering \"fit\" would be right 87.3% of the time on the same test rows.",
        diagram: {
          name: "football-pipeline",
          alt: "Training pipeline. 1,299 player-season records for 603 players from 2016 to 2020 provide nine inputs (age, pace, physique, rating, workload, injury history, work rate and BMI) and two targets: fit if a player passes at least 4 of 6 checks, and recommended minutes from 0 to 90. Random Forest, Gradient Boosting, XGBoost and an SVM are trained on the same 80/20 train-test split, and the Streamlit app shows the verdict, minutes and a check-by-check breakdown.",
          caption: "Training pipeline, from app.py.",
        },
        media: [
          {
            type: "image",
            src: "/images/football/model-comparison.jpg",
            alt: "Model comparison tables. Classification accuracy: Random Forest 98.1%, Gradient Boosting 99.2% (best), SVM 91.9%, XGBoost 98.8%; recall is 100% for all four. Regression R²: Random Forest 0.991, Gradient Boosting 0.996, SVM 0.829, XGBoost 0.993.",
            caption: "Model Comparison tab: every model trained on the same split.",
            width: 980,
            height: 612,
          },
        ],
      },
      {
        id: "dashboard",
        title: "Dashboard",
        content:
          "Enter a player's ID and the app returns a verdict, recommended minutes and a breakdown of each check. The dashboard tab charts pace, injury days by position, correlations and which inputs the Random Forest leans on most.",
        media: [
          {
            type: "image",
            src: "/images/football/prediction.jpg",
            alt: "Prediction result: FIT TO PLAY, recommended playing time 85.4 minutes, 5 of 6 conditions passed. A player profile on the left (name and nationality blurred) and a decision breakdown on the right where only the average injury history check fails at 57.5 days.",
            caption: "A prediction for one player: fit, 85.4 minutes, 5 of 6 checks passed. Name and nationality blurred here.",
            width: 980,
            height: 673,
          },
          {
            type: "image",
            src: "/images/football/charts.jpg",
            alt: "Four charts: pace distribution with the median marked, average injury days by position (defenders 79, forwards 78, midfielders 78, goalkeepers 73), a correlation heatmap, and Random Forest feature importance led by career minutes played.",
            caption: "Dashboard charts. Career workload is the input the Random Forest relies on most.",
            width: 980,
            height: 663,
          },
        ],
      },
      {
        id: "try",
        title: "Try it",
        content:
          "Change the values to see how the app's 4-of-6 rule decides. This runs the rule in your browser, not the trained models.",
        demo: "football-rule",
      },
      {
        id: "code",
        title: "Code",
        content: "The whole app is one Streamlit file, app.py. Two excerpts, unedited:",
        snippets: [
          { file: "app.py", lang: "python", note: "the fit label: pass at least 4 of 6 checks", code: "def fitness_label(row):\n    c1 = row[\"season_days_injured\"] < 30\n    c2 = row[\"pace\"] > 60\n    c3 = row[\"physic\"] > 60\n    c4 = row[\"cumulative_minutes_played\"] < 8000\n    c5 = row[\"avg_days_injured_prev_seasons\"] < 20\n    c6 = row[\"work_rate_numeric\"] >= 2\n    return int(sum([c1, c2, c3, c4, c5, c6]) >= 4)" },
          { file: "app.py", lang: "python", note: "the nine inputs every model sees", code: "features = [\"age\", \"pace\", \"physic\", \"fifa_rating\",\n            \"cumulative_minutes_played\", \"season_days_injured\",\n            \"avg_days_injured_prev_seasons\",\n            \"work_rate_numeric\", \"bmi\"]" },
        ],
      },
    ],
    connections: [],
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
    priority: 4,
    startDate: "[PLACEHOLDER — NEED USER INPUT]",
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
    connections: [],
  },
  {
    slug: "line-follower",
    short: "Line Follower",
    domains: ["Robotics", "Embedded Systems", "Autonomous Navigation"],
    title: "Line Follower Robot",
    tagline: "Competition-ready two-wheel robot that tracks a black line using two IR sensors and an Arduino Mega.",
    category: "hardware",
    status: "complete",
    priority: 5,
    startDate: "[PLACEHOLDER — NEED USER INPUT]",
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
    connections: [],
  },
];
