/* ------------------------------------------------------------------
   THIS IS THE ONLY FILE YOU NEED TO EDIT.

   Rules:
   - Keep text inside "double quotes", with a comma at the end of the line.
   - Leave a value as "" and the site hides it.

   TO ADD A PROJECT: copy the block below, paste it just under
   "projects: [", and fill it in.

    {
      title: "My new project",
      when: "January 2027",
      tools: "Python, PyTorch",
      about: "What problem it solves, and what I built.",
      points: ["One thing I did", "Another thing I did"],
      result: "One number I measured",
      image: "my-picture.png",
      code: "https://github.com/yourname/project",
      demo: "",
      big: true
    },

   image: upload the picture next to this file and write its exact name.
   big:   true = large project, false = short entry under "More projects".
   ------------------------------------------------------------------ */

window.PORTFOLIO = {

  // COLOURS. Pick one: "mist" (light), "night" (dark), "sky" (blue), "leaf" (green), "plum" (pink)
  theme: "night", //theme: "mist",
  // Optional: your own highlight colour, such as "#1149B8". Leave "" to use the theme's colour.
  accent: "",

  name: "Namrata Parvat",
  headline: "I build AI for problems with physics in them.",
  intro: "AI engineer with an MS (Research) in Applied Mechanics from IIT Delhi. I work on reinforcement learning, computer vision, and neural networks that respect the laws of physics.",
  lookingFor: "I'm looking for an AI engineer role in India.",

  email: "namrataparvat@gmail.com",
  github: "https://github.com/itznamrata",
  linkedin: "https://www.linkedin.com/in/namrata-parvat-24437b1a8",
  resume: "",

  projects: [
    {
      title: "Teaching an agent to control airflow over a wing",
      when: "MS (Research) thesis, IIT Delhi",
      tools: "PPO, TensorFlow, TensorForce, PySensors, FEniCS, Gmsh, HPC",
      about: "Vortices peeling off a wing raise drag and make lift unsteady. The goal is a controller that reduces both by pulsing small jets on the surface.",
      points: [
        "Built a 2D airfoil simulation in FEniCS, covering smooth, separated and unsteady flow. It extends an open-source cylinder environment (Rabault et al., 2019).",
        "Trained a PPO controller to run the jets on its own, without changing the wing's shape.",
        "Rewrote the jet model so jets sit at any point along the wing and blow along the local surface normal.",
        "Used PySensors to cut the number of pressure sensors the controller needs, and trained in parallel on HPC clusters."
      ],
      result: "",
      image: "",
      animation: "wing",
      code: "",
      demo: "",
      big: true
    },
    {
      title: "Spotting crowds with computer vision",
      when: "CoreView Systems",
      tools: "Python, OpenCV, YOLO, Android, PHP, MySQL",
      about: "A system to prevent overcrowding in public places. YOLO detects people on camera, and the system raises an alert when they stand too close together.",
      points: [
        "Built the AI-based distancing system in Python, with YOLO-based proximity alerts.",
        "Built the Android app that lets customers join a virtual queue instead of a physical one, backed by PHP REST APIs and a MySQL database."
      ],
      result: "",
      image: "",
      animation: "crowd",
      code: "",
      demo: "",
      big: true
    },
    {
      title: "A classification toolkit, written from scratch",
      when: "Course project, January to March 2025",
      tools: "NumPy, SciPy, PyTorch",
      about: "I wrote the learning algorithms by hand to understand what the libraries do: gradient descent variants, logistic regression, softmax for multiple classes, and neural networks with manual backpropagation. I checked each one against PyTorch autograd on real-world datasets.",
      points: [],
      result: "",
      image: "",
      animation: "network",
      code: "",
      demo: "",
      big: true
    },
    {
      title: "Solving fluid flow with a neural network",
      when: "March to May 2025",
      tools: "PyTorch, OpenFOAM",
      about: "Physics-informed networks for 2D and 3D lid-driven cavity flow, with the Navier-Stokes equations built into the loss. I validated velocity and pressure against OpenFOAM.",
      points: [], result: "", image: "", code: "", demo: "",
      big: false
    },
    {
      title: "Faster search with a learned objective",
      when: "March to May 2025",
      tools: "scikit-learn",
      about: "Simulated annealing guided by a random forest that predicts how good each candidate is. I compared convergence, solution quality and compute cost with and without it.",
      points: [], result: "", image: "", code: "", demo: "",
      big: false
    },
    {
      title: "Discovering equations from data",
      when: "September to December 2024",
      tools: "PyMC, scikit-learn",
      about: "Bayesian sparse regression with spike-and-slab priors and MCMC, used to recover the governing equations of nonlinear systems. Tested on the Duffing oscillator.",
      points: [], result: "", image: "", code: "", demo: "",
      big: false
    }
  ],

  skills: [
    { title: "Machine learning", text: "Deep and reinforcement learning, computer vision, physics-informed networks, Bayesian methods, optimization" },
    { title: "Libraries", text: "PyTorch, TensorFlow, TensorForce, scikit-learn, OpenCV, PyMC, NumPy, SciPy, Pandas, Matplotlib" },
    { title: "Programming", text: "Python, C, MATLAB, Linux, Git and GitHub, REST APIs, MySQL, Jupyter" },
    { title: "Simulation and compute", text: "FEniCS, Gmsh, ParaView, PySensors, Singularity containers, parallel training on HPC" }
  ],

  background: [
    { title: "Education", lines: [
      "MS (Research), Applied Mechanics, IIT Delhi",
      "B.Tech, Mechanical Engineering, GPA 9.91, SVERI's College of Engineering, Pandharpur, 2022"
    ] },
    { title: "Posters", lines: [
      "International Symposium on AI Driven CFD, IIT Gandhinagar, January 2026",
      "AI-driven flow control for drag reduction, Industry-Academia Interaction, December 2025"
    ] },
    { title: "Teaching at IIT Delhi", lines: [
      "Ran tutorials and evaluations for Engineering Mechanics, a course of about 600 students, as part of the teaching team.",
      "Also assisted Mechanics of Solids, and Mechanics of Solids and Fluids, 2025 to 2026."
    ] }
  ]
};
