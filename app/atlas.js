const atlas=[
  {
    "id": 1,
    "name": "Vertebral trabeculae",
    "shape": "A cutaway through the body of one vertebra reveals a fine connected network.",
    "site": "Inside a vertebra",
    "job": "Distribute loads through the spongy interior of a vertebra.",
    "chapter": 0,
    "group": "Osteoporosis",
    "photo": "Vertebra with a broad body and posterior processes"
  },
  {
    "id": 2,
    "name": "Incomplete refill",
    "shape": "A shallow excavated surface remains between sparse cells at its edges.",
    "site": "Bone surface",
    "job": "Leaves a net deficit after a remodeling cycle.",
    "chapter": 1,
    "group": "Osteoporosis",
    "photo": ""
  },
  {
    "id": 3,
    "name": "Trabecular loss",
    "shape": "An enlarged view shows thin interrupted plates with wide irregular gaps.",
    "site": "Trabecular bone",
    "job": "Reduces the number of internal paths available to carry forces.",
    "chapter": 2,
    "group": "Osteoporosis",
    "photo": ""
  },
  {
    "id": 4,
    "name": "Compression fracture",
    "shape": "The front of the middle vertebral body is shorter than the back, forming a wedge.",
    "site": "Vertebral compression",
    "job": "Reduces vertebral height when weakened bone gives way.",
    "chapter": 3,
    "group": "Osteoporosis",
    "photo": "Spine and pelvis in lateral view"
  },
  {
    "id": 5,
    "name": "DXA scanner",
    "shape": "A narrow scanning arm sits over a long flat examination table.",
    "site": "Hip and lumbar spine",
    "job": "Uses two X-ray energies to estimate bone mineral content and projected area.",
    "chapter": 4,
    "group": "Osteoporosis",
    "photo": "Pelvic model with paired hip sockets"
  },
  {
    "id": 6,
    "name": "Areal density comparison",
    "shape": "Two blocks have equal front areas. The right block has fewer struts.",
    "site": "Projected bone area",
    "job": "Illustrates the effect of less mineral per unit of projected area.",
    "chapter": 5,
    "group": "Osteoporosis",
    "photo": ""
  },
  {
    "id": 7,
    "name": "Femoral neck",
    "shape": "A narrow region joins the rounded head to the upper shaft of a thigh bone.",
    "site": "Femoral neck example",
    "job": "Provides a standard hip measurement site for a diagnostic T-score.",
    "chapter": 6,
    "group": "Osteoporosis",
    "photo": "Femur with a rounded head and a long shaft"
  },
  {
    "id": 8,
    "name": "Fracture risk comparison",
    "shape": "Two vertebral bodies have similar outer contours but different internal networks.",
    "site": "Interpreting the result",
    "job": "Illustrates why external shape alone cannot establish skeletal strength.",
    "chapter": 7,
    "group": "Osteoporosis",
    "photo": ""
  }
];
const problems=[["Incomplete refill", "What if each remodeling cycle leaves a small deficit?", 1], ["Same area", "What if mineral content falls while projected area stays constant?", 5], ["At the boundary", "What if the same woman has a valid total hip T-score of minus two point five?", 6], ["Different fall history", "Two people have the same density. What if one falls frequently?", 7]];
const questions=[
  [
    "What drives progressive loss of bone mass?",
    [
      "Resorption exceeds formation",
      "Each pit is fully refilled",
      "Formation exceeds resorption"
    ],
    0,
    "Repeated incomplete replacement produces a cumulative deficit."
  ],
  [
    "Why does losing trabecular connections matter?",
    [
      "Blood calcium must fall",
      "Fewer paths distribute load",
      "The cortex immediately thickens"
    ],
    1,
    "The network helps spread forces across the vertebral body."
  ],
  [
    "Which change can accelerate bone loss after menopause?",
    [
      "Closure of the growth plates",
      "A fall in estrogen",
      "A rise in collagen production alone"
    ],
    1,
    "Reduced estrogen can increase resorption relative to formation."
  ],
  [
    "Which finding suggests vertebral compression?",
    [
      "Loss of anterior body height",
      "Enlargement of every disc",
      "A wider intact growth plate"
    ],
    0,
    "A weakened vertebral body can collapse into a wedge."
  ],
  [
    "Why does DXA use two X-ray energies?",
    [
      "To measure plasma calcium",
      "To distinguish mineral from soft tissue",
      "To count individual osteoclasts"
    ],
    1,
    "The tissues attenuate the two energies differently."
  ],
  [
    "What is the usual unit of areal bone mineral density?",
    [
      "Grams per square centimeter",
      "Milligrams per deciliter",
      "Grams per cubic centimeter"
    ],
    0,
    "DXA divides estimated mineral content by projected area."
  ],
  [
    "What does a T-score of \u22122.7 mean?",
    [
      "2.7 grams of mineral",
      "2.7 percent bone loss",
      "2.7 standard deviations below a young adult mean"
    ],
    2,
    "A T-score expresses distance from the reference mean in standard deviation units."
  ],
  [
    "A postmenopausal woman has a valid femoral neck T-score of \u22122.5. How is this classified?",
    [
      "Normal density",
      "Below average but above the osteoporosis threshold",
      "Osteoporosis by density"
    ],
    2,
    "The density criterion includes scores at or below \u22122.5 at a valid diagnostic site."
  ],
  [
    "Which comparison is generally preferred for a 32-year-old man?",
    [
      "An age-matched Z-score",
      "The postmenopausal T-score threshold alone",
      "A count of osteons"
    ],
    0,
    "A Z-score compares density with an appropriate age-matched reference group."
  ],
  [
    "Why can fracture risk differ at equal density?",
    [
      "DXA directly counts every strut",
      "Fall history and other factors differ",
      "Both people must have identical risk"
    ],
    1,
    "Clinical history and skeletal architecture add information beyond areal density."
  ]
];