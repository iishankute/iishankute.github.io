/* =====================================================================
   ALL PROJECT CONTENT LIVES IN THIS FILE.

   To add a project: copy one { ... } block, paste it where you want it to
   appear, change the text, and put its images in the assets folder.
   Anything you leave out (award, plate, media, links ...) is simply not shown.

   id        short name for the address: project.html#id (letters, digits, -)
   featured  true = large row on the home page, false = "More projects"
   media     images (.webp .jpg .png .svg) or short silent clips (.mp4 .webm)
             the first one is the main picture, on the home page and the project page.
             wide: true = a large diagram that scrolls sideways on phones
   top       optional: how many media items stand side by side at the top (normally 1)
             size: [width, height] = show the whole picture without cropping
   cover     optional: a different picture for the home page
   stack     optional: one or two sentences on hardware and software
             Clip example: { src: "assets/arm.mp4", poster: "assets/arm.jpg",
                             alt: "The arm picks up a cube", caption: "Pick-and-place on the real arm." }
   ===================================================================== */

const SITE = {
  cv: "",        // e.g. "assets/Iishan_Kute_CV.pdf"  -> shows the "Download CV" button
  // Background video at the top of the home page. Set showreel to "" to go back to the arm picture.
  // TEMPORARY: the first three clips are real footage, the rest are still pictures.
  showreel: "assets/showreel.mp4",
  showreelPoster: "assets/showreel.jpg",   // still image shown while the video loads
  portrait: ""   // e.g. "assets/portrait.webp"       -> shows your photo next to "About"
};

const PROJECTS = [
  {
    id: "g1-humanoid",
    featured: true,
    title: "Agentic control of a humanoid",
    where: "Research assistant, WZL, RWTH Aachen",
    when: "Jul 2026 – now",
    summary: "Perception and grasping skills for a Unitree G1 that LLM agents call as tools over ROS 2.",
    tags: ["ROS 2", "MoveIt 2", "YOLO", "LLM agents"],
    plate: [["Robot", "Unitree G1"], ["Interface", "ROS 2"], ["Skills", "Perception, grasping"], ["Status", "Ongoing"]],
    problem: "A language model can plan a task, but it cannot see or move anything by itself. It needs robot skills that it can call and rely on.",
    role: [
      "Designed the workflows that let an agent run robot skills over ROS 2.",
      "Built the perception skill: it captures an RGB-D frame, detects objects with YOLO, segments them with SAM2, and gives their 3-D position in the robot's torso frame.",
      "Built the motion skills on top of MoveIt 2: a pre-grasp pose and a move-to-pose command.",
      "Integrated a grasping skill based on NVIDIA GraspGenX.",
      "Designed for safety: by default the arm only plans. Only the operator can switch motion on, and the agent can trigger an emergency arm hold but not release it."],
    how: "Each skill is offered to the agent as a tool. The camera image becomes a 3-D object position, then a hand target, then a collision-checked MoveIt 2 trajectory for the arm. The agent reads the result of each step before it calls the next skill.",
    results: ["The real robot picks up a cube from a table, using the perception and grasping skills (see the video)."],
    stack: "Unitree G1 with Inspire RH56 hands and a RealSense D435 camera. ROS 2 Humble, MoveIt 2, CycloneDDS, Docker, Python, OpenCV.",
    media: [
      { src: "assets/g1-grasp.mp4", poster: "assets/g1-grasp.jpg", alt: "The Unitree G1 reaches over a table, closes its hand around a red cube and lifts it. Beside it, the robot's 3-D model, camera image and depth image move in step.", caption: "Grasping demo in real time. Left: the real robot. Right: its 3-D model, camera image and depth image." },
      { src: "assets/g1-architecture.svg", wide: true, alt: "Architecture in four layers. An LLM agent calls skill components as tools. The components capture an RGB-D frame, detect objects in 3-D, compute a pre-grasp or grasp pose and send it to MoveIt 2 in the ROS 2 runtime, which drives the arms of the Unitree G1. An arm hold component can freeze the arms.", caption: "System architecture. Blue outlines are the skill components I work on; grey outlines are the robot platform." }
    ],
    links: []
  },
  {
    id: "knee-rehab",
    featured: true,
    title: "Knee rehabilitation robot",
    where: "Bachelor's thesis in a team of three, NIT Trichy",
    when: "Jan – May 2025",
    award: "Best Paper Award, IEEE IConSCEPT 2025",
    summary: "A motorised device that moves the knee through its exercise, with a classifier that flags unusual muscle activity as a possible sign of pain.",
    tags: ["Sliding mode control", "MATLAB/Simulink", "sEMG", "SVM"],
    plate: [["Mean error, no load", "1.65°"], ["Mean error, human leg", "2.98°"], ["Time to stabilise", "under 1 s"], ["Human trials", "3"]],
    problem: "Continuous passive motion devices bend and extend the knee for the patient. The controller has to follow the motion accurately while carrying a human leg, and the device should notice when the movement hurts.",
    role: ["Built the closed-loop device with a 100 W brushless motor and an orientation sensor (BNO055).", "Derived a 3rd-order model of the system.", "Designed a sliding mode controller with an exponential reaching law.", "Trained a One-Class SVM on muscle signals (sEMG, 1 kHz) to flag unusual activity."],
    how: "The orientation sensor measures the leg angle and an Arduino Mega links the hardware to Simulink, where the controller runs in real time. The classifier learns what healthy muscle signals look like and marks segments that differ. Its output can then change the exercise motion.",
    results: ["Mean absolute error of 1.65° without load and 2.98° with a human leg, measured on hardware.", "Around 49% lower RMSE than a PID controller, both without load. The PID ran on a lighter version of the device (200 g link instead of 700 g).", "The classifier reached over 99% test accuracy on data from 6 healthy participants. No patients with knee pain were available, so pain-like signals were simulated.", "Thesis grade 9/10 and a lead-author paper."],
    top: 2,
    media: [
      { src: "assets/knee-test.mp4", poster: "assets/knee-test.jpg", alt: "A person sits in a chair while the device slowly raises and lowers his leg. A monitor behind him plots the motion.", caption: "Test with a human leg. The monitor plots the motion live." },
      { src: "assets/knee-loop.svg", alt: "Flowchart. Control loop: the sliding mode controller drives the motor through an Arduino and motor driver, and an orientation sensor feeds the measured angle back. Pain detection: muscle signals are compared with healthy signals, and a prediction model sets the amplitude and frequency of the reference motion.", caption: "Control loop and pain detection." },
      { src: "assets/knee-motor.webp", size: [987, 580], alt: "Close-up of the brushless motor and the motor driver board, with a label pointing at the orientation sensor", caption: "Motor, orientation sensor (IMU) and motor driver." },
      { src: "assets/knee-power.webp", size: [907, 497], alt: "Laboratory power supply on a workbench", caption: "Power supply." },
      { src: "assets/knee-support.webp", size: [447, 693], alt: "The full device seen from above, with labels for the motor and the leg support", caption: "Full device." },
      { src: "assets/knee-device.webp", size: [478, 850], alt: "A person sits beside the desk with one leg resting in the full device", caption: "Full device in use." },
      { src: "assets/knee-light.webp", size: [407, 688], alt: "The lighter test version on a workbench, with a label for the Arduino", caption: "Lighter version, used for the PID test." },
      { src: "assets/knee-bench.webp", size: [848, 478], alt: "Lab bench with a monitor showing the tracked motion and the leg support at the side", caption: "Test bench without load." },
      { src: "assets/knee-tracking.webp", size: [1415, 730], alt: "Plot over 200 seconds: the measured angle follows a sine-wave reference and stays a few degrees below its peaks", caption: "Tracking with a human leg: reference (yellow) and measured angle (blue)." },
      { src: "assets/knee-semg.webp", size: [740, 575], alt: "sEMG electrodes with red and black leads on a thigh", caption: "sEMG electrodes for the muscle signals." }
    ],
    links: [["Paper", "https://doi.org/10.1109/IConSCEPT66142.2025.11437355"], ["Award certificate", "https://drive.google.com/file/d/1KNlb9cxgUb3Y7l4cUvQVHOfKWsxG9fQm/view"]]
  },
  {
    id: "spider-arm",
    featured: true,
    title: "Spider Arm",
    where: "Team project, Spider R&D, NIT Trichy",
    when: "Aug 2023 – May 2025",
    award: "Excellent Mention, IEEE ICMRA 2024",
    summary: "A 6-DOF robotic arm for pick-and-place and teleoperation research, built by a student team. I co-designed it.",
    tags: ["ROS 2", "MoveIt 2", "Fusion 360", "PyBullet"],
    plate: [["Joints", "6 DOF"], ["Reach", "0.7 m"], ["Payload", "0.5 kg"], ["Joint 1 reduction", "50:1"]],
    problem: "The club wanted an affordable arm of its own for long-term research on pick-and-place and teleoperation.",
    role: ["Co-designed the arm in Fusion 360, including a double-ring mechanism that carries the load at the base.", "Worked on motion planning with MoveIt 2 in ROS 2, and pick-and-place in PyBullet.", "Worked on fabrication with CNC, laser cutting and 3D printing."],
    how: "A chain drive turns the base joint, and belts drive joints 3 to 5 so the motor shafts do not carry the weight of the links. Magnetic encoders measure joint positions and limit switches shut the arm off if a joint collides.",
    results: ["Open-loop pick-and-place with 4 DOF on the real arm (see the video).", "Motion planning for the arm in MoveIt 2 and pick-and-place in PyBullet.", "Published at IEEE ICMRA 2024, and seed funding from GUJCOST through Robofest 4.0."],
    top: 2,
    media: [
      { src: "assets/arm-pick.mp4", poster: "assets/arm-pick.jpg", alt: "The real arm bends down, picks up a metal block from a chair, turns and places it on a wooden stool", caption: "Open-loop pick-and-place on the real arm. The video plays at 2x speed." },
      { src: "assets/arm-main.webp", alt: "CAD render of the Spider Arm, white with blue covers, on a black base", caption: "Spider Arm (CAD render)." },
      { src: "assets/arm-plan.mp4", poster: "assets/arm-plan.jpg", size: [770, 510], alt: "The arm model in RViz, with the planned motion shown in purple", caption: "Motion planning with MoveIt 2 in RViz." },
      { src: "assets/arm-sim.mp4", poster: "assets/arm-sim.jpg", size: [468, 324], alt: "The simulated arm picks up a small cube and places it on its other side", caption: "Pick-and-place in PyBullet simulation." },
      { src: "assets/arm-cad.mp4", poster: "assets/arm-cad.jpg", size: [1000, 524], alt: "The CAD model of the arm turning to show all sides", caption: "CAD model in Fusion 360." },
      { src: "assets/arm-joints.webp", size: [680, 786], alt: "Six CAD views, each with green arrows marking one of the six joints", caption: "The six joints of the arm." },
      { src: "assets/arm-base.webp", size: [900, 1200], alt: "Black metal base with a steel shaft and flange rising from its centre", caption: "Base with the shaft of joint 1." },
      { src: "assets/arm-links.webp", size: [1400, 1050], alt: "The upper part of the arm lying on the floor, with white links, motors and gripper", caption: "Links, motors and gripper before mounting." },
      { src: "assets/arm-standing.webp", size: [900, 1599], alt: "The assembled arm standing on its base", caption: "The assembled arm." },
      { src: "assets/arm-hold.webp", size: [1276, 720], alt: "The arm with a metal block at its end, during the pick-and-place test", caption: "During the pick-and-place test." }
    ],
    links: [["Paper", "https://doi.org/10.1109/ICMRA62519.2024.10809088"], ["CAD model", "https://nitt276.autodesk360.com/g/shares/SH512d4QTec90decfa6eb245d02f12ab5163"]]
  },
  {
    id: "reinforcement-learning",
    featured: true,
    title: "Reinforcement learning for control",
    where: "Master's course projects, RWTH Aachen",
    when: "Apr – Aug 2026",
    summary: "DQN and PPO agents in PyTorch, and a team project that trained a racing policy to generalise to unseen tracks.",
    tags: ["PyTorch", "DQN", "PPO", "TD3"],
    plate: [["Algorithms", "DQN, PPO, TD3"], ["Framework", "PyTorch"], ["Training", "RWTH HPC cluster"], ["Team project", "TD3 racing"]],
    problem: "A racing policy that memorises one track is not useful. The aim was a policy that also drives tracks it has never seen.",
    role: ["Implemented DQN and PPO agents in PyTorch, including a lunar-lander task.", "In the team project, trained a TD3 policy for an autonomous racing vehicle on RWTH's HPC cluster."],
    how: "The policy sees only relative information: lidar ranges, centerline points and vehicle dynamics. It never gets its absolute position, so it cannot simply learn one track. Layer normalisation, orthogonal initialisation and scheduled exploration noise kept training stable.",
    results: [],
    media: [{ src: "assets/rl-diagram.svg", alt: "Illustration: a racing car on a curved track with lidar rays and centerline points ahead of it", caption: "What the racing policy observes (illustration, not a simulator screenshot)." }],
    links: []
  },
  {
    id: "balancing-robots",
    featured: false,
    title: "Self-balancing mobile robots",
    where: "Research internship, University of Wuppertal (DAAD WISE)",
    when: "May – Aug 2024",
    summary: "Modelled, built and tuned three hardware variants. Stabilisation time fell from 6 s to 1.5 s.",
    tags: ["PID", "Simscape", "Arduino"],
    plate: [["Stabilisation time", "6 s to 1.5 s"], ["Overshoot", "0.2 to 0.05 rad"], ["Hardware variants", "3"]],
    problem: "A mobile inverted pendulum falls over unless its controller reacts quickly and its sensors are accurate.",
    role: ["Modelled the robot in MATLAB Simscape and designed it in Fusion 360.", "Built and tuned three variants with different motors, drivers and encoders."],
    how: "An Arduino Uno runs a PID controller. The variants compare DC and stepper drives, and different encoders.",
    results: ["Stabilisation time cut from 6 s to 1.5 s.", "Overshoot cut from 0.2 to 0.05 rad.", "Encoder error cut from 1–2° per shift to almost 0°."],
    media: [],
    links: []
  },
  {
    id: "uav-battery-swapping",
    featured: false,
    title: "UAV battery-swapping station",
    where: "Research internship, IIT Bombay",
    when: "Jun 2023 – Jun 2024",
    summary: "Designed and built a docking station with marker-guided landing. Lead-author paper at ICAS 2024.",
    tags: ["SolidWorks", "ArUco", "ESP32"],
    plate: [["Landing guidance", "ArUco markers"], ["Communication", "ESP32"], ["Paper", "ICAS 2024"]],
    problem: "Drones have to land and stop whenever the battery is empty. An automatic station could swap the battery and send them back into the air.",
    role: ["Designed the docking station in SolidWorks and fabricated it.", "Built the ESP32 communication between the docking, swapping and ground stations."],
    how: "Visual markers guide the drone to the station, which then aligns it precisely for the battery swap.",
    results: ["Docking station designed and fabricated.", "Lead-author paper with six co-authors at ICAS 2024."],
    media: [],
    links: [["Paper", "https://www.icas.org/icas_archive/icas2024/data/preview/icas2024_1116.htm"]]
  },
  {
    id: "delivery-bike",
    featured: false,
    title: "Self-balancing delivery bike",
    where: "Team entry, e-Yantra Robotics Competition, Spider R&D",
    when: "Sep 2022 – Jun 2023",
    summary: "Designed the reaction-wheel controller. All India Rank 19 among 3000+ teams, semi-finalist.",
    tags: ["LQR", "CoppeliaSim", "Octave"],
    plate: [["Rank in India", "19 of 3000+ teams"], ["Controller", "LQR"], ["Balancing", "Reaction wheel"]],
    problem: "The challenge was a two-wheeled delivery robot that balances itself and follows a route on its own.",
    role: ["Designed and tuned the LQR controller for the reaction wheel.", "Built the steering and the chassis."],
    how: "A spinning reaction wheel pushes the bike upright. Three line sensors keep it on the path.",
    results: ["Completed the simulation tasks on the challenge map.", "Built the prototype and reached the semi-finals."],
    media: [
      { src: "assets/bike-prototype.webp", alt: "3D-printed white bike prototype with a red reaction wheel", caption: "Prototype with its reaction wheel." },
      { src: "assets/bike-map.webp", alt: "Simulated challenge map with roads, bridges and a river", caption: "Challenge map in CoppeliaSim." },
      { src: "assets/bike-bridge.webp", alt: "Simulated bike crossing an orange bridge", caption: "Crossing a bridge in simulation." }
    ],
    links: []
  }
];
