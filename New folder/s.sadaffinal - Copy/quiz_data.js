const quizData = [
  {
    "subject": "Mathematics",
    "q": "If f(x)=2x^2-3x+1, what is f(2)?",
    "options": [
      "3",
      "5",
      "7",
      "9"
    ],
    "answer": "3",
    "explanation": "f(2)=2*(2^2)-3*2+1 = 8-6+1 = 3."
  },
  {
    "subject": "Mathematics",
    "q": "Solve for x: 2x + 5 = 13.",
    "options": [
      "3",
      "4",
      "5",
      "6"
    ],
    "answer": "4",
    "explanation": "2x = 8 → x = 4."
  },
  {
    "subject": "Mathematics",
    "q": "What is the area of a circle with radius 7? (Use πr²)",
    "options": [
      "49π",
      "14π",
      "7π",
      "154π"
    ],
    "answer": "49π",
    "explanation": "Area = π * r^2 = π * 7^2 = 49π."
  },
  {
    "subject": "Mathematics",
    "q": "If the angles of a triangle are in ratio 2:3:4, what is the smallest angle?",
    "options": [
      "20°",
      "30°",
      "40°",
      "50°"
    ],
    "answer": "40°",
    "explanation": "Sum = 180; parts = 2+3+4=9; smallest = 2/9*180 = 40°."
  },
  {
    "subject": "Mathematics",
    "q": "What is the value of √144?",
    "options": [
      "10",
      "11",
      "12",
      "13"
    ],
    "answer": "12",
    "explanation": "√144 = 12."
  },
  {
    "subject": "Mathematics",
    "q": "If a sequence is arithmetic with first term 3 and common difference 5, what is the 4th term?",
    "options": [
      "13",
      "18",
      "8",
      "15"
    ],
    "answer": "18",
    "explanation": "Terms: 3,8,13,18 → 4th = 18."
  },
  {
    "subject": "Mathematics",
    "q": "What is 15% of 200?",
    "options": [
      "20",
      "25",
      "30",
      "35"
    ],
    "answer": "30",
    "explanation": "0.15*200 = 30."
  },
  {
    "subject": "Mathematics",
    "q": "Solve: (x-2)(x+3)=0. One solution is x = ?",
    "options": [
      "2",
      "-3",
      "3",
      "-2"
    ],
    "answer": "-3",
    "explanation": "Set each factor zero: x-2=0 → x=2; x+3=0 → x=-3. One solution is -3."
  },
  {
    "subject": "Mathematics",
    "q": "What is the decimal equivalent of 3/4?",
    "options": [
      "0.25",
      "0.5",
      "0.75",
      "0.85"
    ],
    "answer": "0.75",
    "explanation": "3÷4 = 0.75."
  },
  {
    "subject": "Mathematics",
    "q": "The perimeter of a square is 36 cm. Its area is:",
    "options": [
      "81 cm²",
      "72 cm²",
      "64 cm²",
      "36 cm²"
    ],
    "answer": "81 cm²",
    "explanation": "Side = 36/4 = 9 → area = 9^2 = 81 cm²."
  },
  {
    "subject": "Mathematics",
    "q": "If sinθ=1/2 and 0°<θ<90°, θ equals:",
    "options": [
      "30°",
      "45°",
      "60°",
      "90°"
    ],
    "answer": "30°",
    "explanation": "sin30° = 1/2."
  },
  {
    "subject": "Mathematics",
    "q": "What is 7 × 8 × 0 ?",
    "options": [
      "0",
      "56",
      "15",
      "7"
    ],
    "answer": "0",
    "explanation": "Any product with 0 equals 0."
  },
  {
    "subject": "Mathematics",
    "q": "Simplify: 5(2x - 3) =",
    "options": [
      "10x -15",
      "7x -3",
      "10x +15",
      "2x -15"
    ],
    "answer": "10x -15",
    "explanation": "Distribute: 5*2x - 5*3 =10x -15."
  },
  {
    "subject": "Mathematics",
    "q": "If a and b are roots of x^2 - 5x +6 =0, what is a+b?",
    "options": [
      "5",
      "6",
      "-5",
      "1"
    ],
    "answer": "5",
    "explanation": "Sum of roots = 5 (coefficient of x with sign changed)."
  },
  {
    "subject": "Mathematics",
    "q": "What is the LCM of 12 and 15?",
    "options": [
      "60",
      "180",
      "30",
      "45"
    ],
    "answer": "60",
    "explanation": "Prime factors: 12=2^2*3, 15=3*5 → LCM=2^2*3*5=60."
  },
  {
    "subject": "Mathematics",
    "q": "Convert 0.2 to fraction.",
    "options": [
      "1/4",
      "1/5",
      "2/5",
      "1/2"
    ],
    "answer": "1/5",
    "explanation": "0.2 = 1/5."
  },
  {
    "subject": "Mathematics",
    "q": "If probability of an event is 0.25, odds in favor are:",
    "options": [
      "1:3",
      "1:4",
      "3:1",
      "4:1"
    ],
    "answer": "1:3",
    "explanation": "Odds = p/(1-p) = 0.25/0.75 = 1/3 → 1:3."
  },
  {
    "subject": "Mathematics",
    "q": "What is derivative of f(x)=x^2 at x=3?",
    "options": [
      "3",
      "6",
      "9",
      "12"
    ],
    "answer": "6",
    "explanation": "f'(x)=2x → f'(3)=6."
  },
  {
    "subject": "Mathematics",
    "q": "If matrix [[1,2],[3,4]] determinant is:",
    "options": [
      "-2",
      "2",
      "-1",
      "1"
    ],
    "answer": "-2",
    "explanation": "det=1*4 - 2*3 = 4-6 = -2."
  },
  {
    "subject": "Mathematics",
    "q": "What is the sum of interior angles of a quadrilateral?",
    "options": [
      "180°",
      "360°",
      "270°",
      "90°"
    ],
    "answer": "360°",
    "explanation": "Sum = (n-2)*180 = (4-2)*180 =360°."
  },
  {
    "subject": "Physics",
    "q": "What is SI unit of force?",
    "options": [
      "Newton",
      "Joule",
      "Watt",
      "Pascal"
    ],
    "answer": "Newton",
    "explanation": "Force unit is Newton (N)."
  },
  {
    "subject": "Physics",
    "q": "Which law states F=ma?",
    "options": [
      "Newton's First Law",
      "Newton's Second Law",
      "Newton's Third Law",
      "Law of Gravitation"
    ],
    "answer": "Newton's Second Law",
    "explanation": "F=ma is Newton's second law."
  },
  {
    "subject": "Physics",
    "q": "Speed of light in vacuum is approximately:",
    "options": [
      "3×10^6 m/s",
      "3×10^7 m/s",
      "3×10^8 m/s",
      "3×10^9 m/s"
    ],
    "answer": "3×10^8 m/s",
    "explanation": "Approximately 3×10^8 m/s."
  },
  {
    "subject": "Physics",
    "q": "Unit of electric current is:",
    "options": [
      "Volt",
      "Ohm",
      "Ampere",
      "Coulomb"
    ],
    "answer": "Ampere",
    "explanation": "Current unit is Ampere (A)."
  },
  {
    "subject": "Physics",
    "q": "What is the resistance of a conductor if V=10V and I=2A?",
    "options": [
      "2Ω",
      "5Ω",
      "20Ω",
      "0.2Ω"
    ],
    "answer": "5Ω",
    "explanation": "R=V/I=10/2=5Ω."
  },
  {
    "subject": "Physics",
    "q": "Which device converts chemical energy to electrical energy?",
    "options": [
      "Motor",
      "Battery",
      "Generator",
      "Transformer"
    ],
    "answer": "Battery",
    "explanation": "Battery converts chemical to electrical energy."
  },
  {
    "subject": "Physics",
    "q": "What is the acceleration due to gravity near Earth's surface (approx)?",
    "options": [
      "9.8 m/s²",
      "8.9 m/s²",
      "10.8 m/s²",
      "1.6 m/s²"
    ],
    "answer": "9.8 m/s²",
    "explanation": "Standard g ≈ 9.8 m/s²."
  },
  {
    "subject": "Physics",
    "q": "A concave mirror can produce a virtual image when object is:",
    "options": [
      "Beyond centre of curvature",
      "Between focus and pole",
      "At centre of curvature",
      "At infinity"
    ],
    "answer": "Between focus and pole",
    "explanation": "Between pole and focus, image is virtual and erect."
  },
  {
    "subject": "Physics",
    "q": "Unit of frequency is:",
    "options": [
      "Hertz",
      "Newton",
      "Tesla",
      "Watt"
    ],
    "answer": "Hertz",
    "explanation": "Frequency unit is Hz."
  },
  {
    "subject": "Physics",
    "q": "Which phenomenon demonstrates wave nature of light?",
    "options": [
      "Photoelectric effect",
      "Interference",
      "Photoemission",
      "Compton scattering"
    ],
    "answer": "Interference",
    "explanation": "Interference shows wave properties."
  },
  {
    "subject": "Physics",
    "q": "What is power if 50 J of work is done in 5 s?",
    "options": [
      "250 W",
      "10 W",
      "0.1 W",
      "5 W"
    ],
    "answer": "10 W",
    "explanation": "Power = work/time =50/5=10 W."
  },
  {
    "subject": "Physics",
    "q": "Which gas is used in incandescent bulb to prevent filament oxidizing?",
    "options": [
      "Argon",
      "Oxygen",
      "Nitrogen",
      "Hydrogen"
    ],
    "answer": "Argon",
    "explanation": "Inert gas like argon is used."
  },
  {
    "subject": "Physics",
    "q": "Unit of pressure is:",
    "options": [
      "Pascal",
      "Newton",
      "Joule",
      "Watt"
    ],
    "answer": "Pascal",
    "explanation": "Pressure = Pascal (Pa)."
  },
  {
    "subject": "Physics",
    "q": "Which color of visible light has highest frequency?",
    "options": [
      "Red",
      "Green",
      "Blue",
      "Violet"
    ],
    "answer": "Violet",
    "explanation": "Violet has highest frequency among visible."
  },
  {
    "subject": "Physics",
    "q": "Ohm's law relates which quantities?",
    "options": [
      "Voltage, Power, Energy",
      "Voltage, Resistance, Current",
      "Charge, Current, Time",
      "Mass, Acceleration, Force"
    ],
    "answer": "Voltage, Resistance, Current",
    "explanation": "V=IR relates V, I, R."
  },
  {
    "subject": "Physics",
    "q": "What is momentum of a 2 kg mass moving at 3 m/s?",
    "options": [
      "6 kg·m/s",
      "5 kg·m/s",
      "3 kg·m/s",
      "1.5 kg·m/s"
    ],
    "answer": "6 kg·m/s",
    "explanation": "p=mv=2*3=6 kg·m/s."
  },
  {
    "subject": "Physics",
    "q": "Which ray causes fluorescence in certain materials?",
    "options": [
      "Alpha rays",
      "Beta rays",
      "Ultraviolet rays",
      "Infrared rays"
    ],
    "answer": "Ultraviolet rays",
    "explanation": "UV often causes fluorescence."
  },
  {
    "subject": "Physics",
    "q": "The process of conversion of gas to liquid is called:",
    "options": [
      "Sublimation",
      "Condensation",
      "Evaporation",
      "Deposition"
    ],
    "answer": "Condensation",
    "explanation": "Gas to liquid = condensation."
  },
  {
    "subject": "Physics",
    "q": "A transformer works on the principle of:",
    "options": [
      "Electrolysis",
      "Electromagnetic induction",
      "Photoelectric effect",
      "Magnetic resonance"
    ],
    "answer": "Electromagnetic induction",
    "explanation": "Transformer uses EM induction."
  },
  {
    "subject": "Physics",
    "q": "Which instrument measures atmospheric pressure?",
    "options": [
      "Thermometer",
      "Barometer",
      "Ammeter",
      "Voltmeter"
    ],
    "answer": "Barometer",
    "explanation": "Barometer measures pressure."
  },
  {
    "subject": "Chemistry",
    "q": "What is chemical formula for water?",
    "options": [
      "H2O",
      "CO2",
      "O2",
      "NaCl"
    ],
    "answer": "H2O",
    "explanation": "Water is H2O."
  },
  {
    "subject": "Chemistry",
    "q": "pH of a neutral solution at 25°C is:",
    "options": [
      "0",
      "7",
      "14",
      "1"
    ],
    "answer": "7",
    "explanation": "Neutral pH = 7 at 25°C."
  },
  {
    "subject": "Chemistry",
    "q": "Which is a noble gas?",
    "options": [
      "Oxygen",
      "Nitrogen",
      "Argon",
      "Hydrogen"
    ],
    "answer": "Argon",
    "explanation": "Argon is noble gas."
  },
  {
    "subject": "Chemistry",
    "q": "Atomic number equals number of:",
    "options": [
      "Neutrons",
      "Protons",
      "Electrons only",
      "Protons + Neutrons"
    ],
    "answer": "Protons",
    "explanation": "Atomic number = protons."
  },
  {
    "subject": "Chemistry",
    "q": "Which acid is present in vinegar?",
    "options": [
      "Sulfuric acid",
      "Acetic acid",
      "Hydrochloric acid",
      "Nitric acid"
    ],
    "answer": "Acetic acid",
    "explanation": "Vinegar contains acetic acid (CH3COOH)."
  },
  {
    "subject": "Chemistry",
    "q": "Which of the following is a covalent compound?",
    "options": [
      "NaCl",
      "H2O",
      "KBr",
      "MgO"
    ],
    "answer": "H2O",
    "explanation": "H2O has covalent bonds."
  },
  {
    "subject": "Chemistry",
    "q": "What is the molar mass of CO2 (C=12, O=16)?",
    "options": [
      "44 g/mol",
      "28 g/mol",
      "32 g/mol",
      "12 g/mol"
    ],
    "answer": "44 g/mol",
    "explanation": "CO2 = 12 + 16*2 =44 g/mol."
  },
  {
    "subject": "Chemistry",
    "q": "Which element is most electronegative?",
    "options": [
      "Cesium",
      "Fluorine",
      "Oxygen",
      "Chlorine"
    ],
    "answer": "Fluorine",
    "explanation": "Fluorine is most electronegative."
  },
  {
    "subject": "Chemistry",
    "q": "Rusting of iron is an example of:",
    "options": [
      "Combustion",
      "Oxidation",
      "Reduction",
      "Neutralization"
    ],
    "answer": "Oxidation",
    "explanation": "Rusting = oxidation of iron."
  },
  {
    "subject": "Chemistry",
    "q": "Which gas is released during photosynthesis?",
    "options": [
      "Oxygen",
      "Carbon dioxide",
      "Nitrogen",
      "Hydrogen"
    ],
    "answer": "Oxygen",
    "explanation": "Photosynthesis releases O2."
  },
  {
    "subject": "Chemistry",
    "q": "Which gas is commonly used in balloons?",
    "options": [
      "Helium",
      "Nitrogen",
      "Oxygen",
      "Carbon dioxide"
    ],
    "answer": "Helium",
    "explanation": "Helium is lighter than air and non-reactive."
  },
  {
    "subject": "Chemistry",
    "q": "The process of a solid turning directly into gas is called:",
    "options": [
      "Sublimation",
      "Condensation",
      "Melting",
      "Freezing"
    ],
    "answer": "Sublimation",
    "explanation": "Sublimation = solid → gas."
  },
  {
    "subject": "Chemistry",
    "q": "Which of these is an alkali metal?",
    "options": [
      "Calcium",
      "Sodium",
      "Aluminum",
      "Iron"
    ],
    "answer": "Sodium",
    "explanation": "Sodium is alkali metal."
  },
  {
    "subject": "Chemistry",
    "q": "Formula of common salt is:",
    "options": [
      "KCl",
      "NaCl",
      "CaCl2",
      "MgCl2"
    ],
    "answer": "NaCl",
    "explanation": "Common salt is sodium chloride."
  },
  {
    "subject": "Chemistry",
    "q": "Which particle has negative charge?",
    "options": [
      "Proton",
      "Neutron",
      "Electron",
      "Alpha particle"
    ],
    "answer": "Electron",
    "explanation": "Electron is negatively charged."
  },
  {
    "subject": "Chemistry",
    "q": "Catalyst in a chemical reaction:",
    "options": [
      "Is consumed",
      "Lowers activation energy",
      "Increases activation energy",
      "Is product"
    ],
    "answer": "Lowers activation energy",
    "explanation": "Catalyst lowers activation energy."
  },
  {
    "subject": "Chemistry",
    "q": "Which bond involves sharing of electron pairs?",
    "options": [
      "Ionic bond",
      "Covalent bond",
      "Metallic bond",
      "Hydrogen bond"
    ],
    "answer": "Covalent bond",
    "explanation": "Covalent involves sharing electrons."
  },
  {
    "subject": "Chemistry",
    "q": "What is the valency of oxygen?",
    "options": [
      "1",
      "2",
      "3",
      "4"
    ],
    "answer": "2",
    "explanation": "Oxygen commonly has valency 2."
  },
  {
    "subject": "Chemistry",
    "q": "Which is a greenhouse gas?",
    "options": [
      "Oxygen",
      "Nitrogen",
      "Carbon dioxide",
      "Helium"
    ],
    "answer": "Carbon dioxide",
    "explanation": "CO2 is greenhouse gas."
  },
  {
    "subject": "Chemistry",
    "q": "The pH scale measures:",
    "options": [
      "Temperature",
      "Acidity/Basicity",
      "Concentration of salt",
      "Density"
    ],
    "answer": "Acidity/Basicity",
    "explanation": "pH measures acidity/basicity."
  },
  {
    "subject": "Biology",
    "q": "Which organ pumps blood through the body?",
    "options": [
      "Lungs",
      "Heart",
      "Liver",
      "Kidney"
    ],
    "answer": "Heart",
    "explanation": "Heart pumps blood."
  },
  {
    "subject": "Biology",
    "q": "Where does photosynthesis occur in plant cells?",
    "options": [
      "Mitochondria",
      "Chloroplast",
      "Nucleus",
      "Ribosome"
    ],
    "answer": "Chloroplast",
    "explanation": "Photosynthesis occurs in chloroplasts."
  },
  {
    "subject": "Biology",
    "q": "Human DNA is stored in which cell organelle?",
    "options": [
      "Nucleus",
      "Cytoplasm",
      "Mitochondria",
      "Ribosome"
    ],
    "answer": "Nucleus",
    "explanation": "DNA is in nucleus."
  },
  {
    "subject": "Biology",
    "q": "Which blood cells help fight infection?",
    "options": [
      "Red blood cells",
      "White blood cells",
      "Platelets",
      "Plasma"
    ],
    "answer": "White blood cells",
    "explanation": "WBCs fight infection."
  },
  {
    "subject": "Biology",
    "q": "What carries oxygen in blood?",
    "options": [
      "Platelets",
      "Hemoglobin",
      "Plasma proteins",
      "Bile"
    ],
    "answer": "Hemoglobin",
    "explanation": "Hemoglobin in RBCs carries oxygen."
  },
  {
    "subject": "Biology",
    "q": "Which organ is responsible for filtering blood?",
    "options": [
      "Liver",
      "Kidney",
      "Heart",
      "Lungs"
    ],
    "answer": "Kidney",
    "explanation": "Kidneys filter blood and form urine."
  },
  {
    "subject": "Biology",
    "q": "Which process produces gametes?",
    "options": [
      "Mitosis",
      "Meiosis",
      "Binary fission",
      "Budding"
    ],
    "answer": "Meiosis",
    "explanation": "Meiosis produces gametes (sex cells)."
  },
  {
    "subject": "Biology",
    "q": "Which kingdom do mushrooms belong to?",
    "options": [
      "Plantae",
      "Animalia",
      "Fungi",
      "Protista"
    ],
    "answer": "Fungi",
    "explanation": "Mushrooms are fungi."
  },
  {
    "subject": "Biology",
    "q": "What is the primary function of roots?",
    "options": [
      "Photosynthesis",
      "Anchorage and absorption",
      "Reproduction",
      "Seed dispersal"
    ],
    "answer": "Anchorage and absorption",
    "explanation": "Roots anchor plant and absorb water/nutrients."
  },
  {
    "subject": "Biology",
    "q": "Which vitamin is synthesized in the skin by sunlight?",
    "options": [
      "Vitamin C",
      "Vitamin A",
      "Vitamin D",
      "Vitamin B12"
    ],
    "answer": "Vitamin D",
    "explanation": "Skin synthesizes Vitamin D."
  },
  {
    "subject": "Biology",
    "q": "Which part of the neuron receives signals?",
    "options": [
      "Axon",
      "Dendrite",
      "Myelin sheath",
      "Synapse"
    ],
    "answer": "Dendrite",
    "explanation": "Dendrites receive signals."
  },
  {
    "subject": "Biology",
    "q": "Which gas do organisms breathe in for respiration?",
    "options": [
      "Carbon dioxide",
      "Oxygen",
      "Nitrogen",
      "Hydrogen"
    ],
    "answer": "Oxygen",
    "explanation": "Organisms inhale O2 for aerobic respiration."
  },
  {
    "subject": "Biology",
    "q": "What is the basic unit of life?",
    "options": [
      "Organ",
      "Tissue",
      "Cell",
      "Organ system"
    ],
    "answer": "Cell",
    "explanation": "Cell is basic unit of life."
  },
  {
    "subject": "Biology",
    "q": "Which blood group is universal donor?",
    "options": [
      "O+",
      "O-",
      "AB+",
      "AB-"
    ],
    "answer": "O-",
    "explanation": "O negative is universal donor."
  },
  {
    "subject": "Biology",
    "q": "Which macromolecule enzymes are made of?",
    "options": [
      "Carbohydrates",
      "Lipids",
      "Proteins",
      "Nucleic acids"
    ],
    "answer": "Proteins",
    "explanation": "Enzymes are proteins."
  },
  {
    "subject": "Biology",
    "q": "Plants store energy mainly as:",
    "options": [
      "Protein",
      "Starch",
      "Glycogen",
      "Fat"
    ],
    "answer": "Starch",
    "explanation": "Plants store glucose as starch."
  },
  {
    "subject": "Biology",
    "q": "Which is NOT a vertebrate?",
    "options": [
      "Fish",
      "Frog",
      "Snake",
      "Octopus"
    ],
    "answer": "Octopus",
    "explanation": "Octopus is an invertebrate (mollusc)."
  },
  {
    "subject": "Biology",
    "q": "Which organelle is called the powerhouse of the cell?",
    "options": [
      "Chloroplast",
      "Ribosome",
      "Mitochondria",
      "Golgi apparatus"
    ],
    "answer": "Mitochondria",
    "explanation": "Mitochondria produce ATP."
  },
  {
    "subject": "Biology",
    "q": "Which process releases energy by breaking glucose?",
    "options": [
      "Photosynthesis",
      "Respiration",
      "Transpiration",
      "Fermentation"
    ],
    "answer": "Respiration",
    "explanation": "Cellular respiration breaks glucose to release energy."
  },
  {
    "subject": "Biology",
    "q": "Which blood component helps in clotting?",
    "options": [
      "Red blood cells",
      "Platelets",
      "White blood cells",
      "Plasma"
    ],
    "answer": "Platelets",
    "explanation": "Platelets aid clotting."
  },
  {
    "subject": "English",
    "q": "Choose the correct antonym of 'ancient'.",
    "options": [
      "Old",
      "Modern",
      "Antique",
      "Aged"
    ],
    "answer": "Modern",
    "explanation": "Antonym of ancient is modern."
  },
  {
    "subject": "English",
    "q": "Fill in: She _____ to school every day.",
    "options": [
      "go",
      "goes",
      "gone",
      "going"
    ],
    "answer": "goes",
    "explanation": "Third person singular requires 'goes'."
  },
  {
    "subject": "English",
    "q": "Choose correct plural of 'child'.",
    "options": [
      "childs",
      "children",
      "childes",
      "child"
    ],
    "answer": "children",
    "explanation": "Plural of child is children."
  },
  {
    "subject": "English",
    "q": "Identify the noun: 'The cat chased the mouse.'",
    "options": [
      "cat",
      "chased",
      "the",
      "mouse (verb)"
    ],
    "answer": "cat",
    "explanation": "'cat' is a noun (subject)."
  },
  {
    "subject": "English",
    "q": "Which is a past tense verb?",
    "options": [
      "run",
      "ran",
      "running",
      "runs"
    ],
    "answer": "ran",
    "explanation": "'ran' is past tense of run."
  },
  {
    "subject": "English",
    "q": "Synonym of 'happy' is:",
    "options": [
      "sad",
      "angry",
      "joyful",
      "tame"
    ],
    "answer": "joyful",
    "explanation": "joyful is synonym of happy."
  },
  {
    "subject": "English",
    "q": "Choose correct article: 'I saw ___ elephant.'",
    "options": [
      "a",
      "an",
      "the",
      "no article"
    ],
    "answer": "an",
    "explanation": "'elephant' begins with vowel sound → 'an'."
  },
  {
    "subject": "English",
    "q": "Select correct sentence:",
    "options": [
      "She don't like it.",
      "She doesn't like it.",
      "She didn't likes it.",
      "She not like it."
    ],
    "answer": "She doesn't like it.",
    "explanation": "Correct third person negative is 'doesn't'."
  },
  {
    "subject": "English",
    "q": "What is an adjective in 'The tall man'? ",
    "options": [
      "the",
      "tall",
      "man",
      "None"
    ],
    "answer": "tall",
    "explanation": "'tall' describes man → adjective."
  },
  {
    "subject": "English",
    "q": "Choose correct pronoun: '___ am going to the market.'",
    "options": [
      "He",
      "She",
      "I",
      "They"
    ],
    "answer": "I",
    "explanation": "'I am going' is correct."
  },
  {
    "subject": "English",
    "q": "Which word is a conjunction?",
    "options": [
      "and",
      "quick",
      "blue",
      "run"
    ],
    "answer": "and",
    "explanation": "'and' connects words/clauses."
  },
  {
    "subject": "English",
    "q": "Pick the correctly spelled word:",
    "options": [
      "accomodate",
      "accommodate",
      "acommodate",
      "accomadate"
    ],
    "answer": "accommodate",
    "explanation": "Correct spelling: accommodate."
  },
  {
    "subject": "English",
    "q": "Which sentence is interrogative?",
    "options": [
      "He goes to school.",
      "Do you like tea?",
      "She is reading.",
      "They play."
    ],
    "answer": "Do you like tea?",
    "explanation": "Interrogative sentence asks a question."
  },
  {
    "subject": "English",
    "q": "Choose the correct preposition: 'She sat ___ the chair.'",
    "options": [
      "in",
      "on",
      "at",
      "by"
    ],
    "answer": "on",
    "explanation": "One sits on a chair."
  },
  {
    "subject": "English",
    "q": "Find the adjective: 'The blue car is fast.'",
    "options": [
      "blue",
      "car",
      "is",
      "fast"
    ],
    "answer": "blue",
    "explanation": "'blue' describes car, adjective."
  },
  {
    "subject": "English",
    "q": "Which is an adverb in 'He runs quickly'?",
    "options": [
      "He",
      "runs",
      "quickly",
      "None"
    ],
    "answer": "quickly",
    "explanation": "'quickly' modifies verb → adverb."
  },
  {
    "subject": "English",
    "q": "Fill: 'They have _____ their homework.'",
    "options": [
      "do",
      "did",
      "done",
      "doing"
    ],
    "answer": "done",
    "explanation": "Present perfect uses 'have done'."
  },
  {
    "subject": "English",
    "q": "Choose formal synonym of 'get':",
    "options": [
      "obtain",
      "take",
      "grab",
      "fetch"
    ],
    "answer": "obtain",
    "explanation": "Obtain is formal for get."
  },
  {
    "subject": "English",
    "q": "Which is a sentence fragment?",
    "options": [
      "Went to store.",
      "She went to store.",
      "He went home.",
      "They study."
    ],
    "answer": "Went to store.",
    "explanation": "'Went to store.' lacks subject → fragment."
  },
  {
    "subject": "English",
    "q": "Select correct tense: 'By next year I _____ 25.'",
    "options": [
      "will be",
      "am",
      "was",
      "have been"
    ],
    "answer": "will be",
    "explanation": "Future tense: will be 25."
  },
  {
    "subject": "GK",
    "q": "Which is the largest planet in our solar system?",
    "options": [
      "Earth",
      "Saturn",
      "Jupiter",
      "Mars"
    ],
    "answer": "Jupiter",
    "explanation": "Jupiter is largest planet."
  },
  {
    "subject": "GK",
    "q": "Who is known as the Father of the Nation in India?",
    "options": [
      "Jawaharlal Nehru",
      "Mahatma Gandhi",
      "B.R. Ambedkar",
      "Subhas Chandra Bose"
    ],
    "answer": "Mahatma Gandhi",
    "explanation": "Mahatma Gandhi is referred as Father of the Nation."
  },
  {
    "subject": "GK",
    "q": "Which city is the capital of France?",
    "options": [
      "London",
      "Berlin",
      "Rome",
      "Paris"
    ],
    "answer": "Paris",
    "explanation": "Paris is capital of France."
  },
  {
    "subject": "GK",
    "q": "What is the currency of Japan?",
    "options": [
      "Yen",
      "Dollar",
      "Euro",
      "Rupee"
    ],
    "answer": "Yen",
    "explanation": "Japan's currency is Yen."
  },
  {
    "subject": "GK",
    "q": "Which continent is Australia in?",
    "options": [
      "Asia",
      "Africa",
      "Australia",
      "Europe"
    ],
    "answer": "Australia",
    "explanation": "Australia is both country and continent."
  },
  {
    "subject": "GK",
    "q": "Which organ is used by humans to see?",
    "options": [
      "Ear",
      "Eye",
      "Nose",
      "Tongue"
    ],
    "answer": "Eye",
    "explanation": "Eyes are for vision."
  },
  {
    "subject": "GK",
    "q": "Which is the longest river in the world (commonly)?",
    "options": [
      "Amazon",
      "Nile",
      "Ganges",
      "Yangtze"
    ],
    "answer": "Nile",
    "explanation": "Traditionally Nile considered longest."
  },
  {
    "subject": "GK",
    "q": "Which is the largest ocean on Earth?",
    "options": [
      "Atlantic",
      "Indian",
      "Pacific",
      "Arctic"
    ],
    "answer": "Pacific",
    "explanation": "Pacific Ocean is largest."
  },
  {
    "subject": "GK",
    "q": "What does 'UN' stand for?",
    "options": [
      "United Nations",
      "Universal Network",
      "United Network",
      "Union Nations"
    ],
    "answer": "United Nations",
    "explanation": "UN = United Nations."
  },
  {
    "subject": "GK",
    "q": "Who wrote the play 'Romeo and Juliet'?",
    "options": [
      "Charles Dickens",
      "William Shakespeare",
      "Mark Twain",
      "Leo Tolstoy"
    ],
    "answer": "William Shakespeare",
    "explanation": "Shakespeare wrote Romeo and Juliet."
  },
  {
    "subject": "GK",
    "q": "Which country hosted the 2016 Summer Olympics?",
    "options": [
      "China",
      "Brazil",
      "UK",
      "Russia"
    ],
    "answer": "Brazil",
    "explanation": "Rio de Janeiro, Brazil hosted 2016 Olympics."
  },
  {
    "subject": "GK",
    "q": "What gas do plants absorb?",
    "options": [
      "Oxygen",
      "Nitrogen",
      "Carbon dioxide",
      "Helium"
    ],
    "answer": "Carbon dioxide",
    "explanation": "Plants absorb CO2 for photosynthesis."
  },
  {
    "subject": "GK",
    "q": "Which is the smallest prime number?",
    "options": [
      "0",
      "1",
      "2",
      "3"
    ],
    "answer": "2",
    "explanation": "2 is the smallest prime."
  },
  {
    "subject": "GK",
    "q": "Who invented the telephone?",
    "options": [
      "Thomas Edison",
      "Alexander Graham Bell",
      "Nikola Tesla",
      "Guglielmo Marconi"
    ],
    "answer": "Alexander Graham Bell",
    "explanation": "Bell is credited for telephone invention."
  },
  {
    "subject": "GK",
    "q": "Which metal is liquid at room temperature?",
    "options": [
      "Iron",
      "Mercury",
      "Gold",
      "Aluminium"
    ],
    "answer": "Mercury",
    "explanation": "Mercury is liquid at room temp."
  },
  {
    "subject": "GK",
    "q": "Which language has the most native speakers?",
    "options": [
      "English",
      "Mandarin Chinese",
      "Spanish",
      "Hindi"
    ],
    "answer": "Mandarin Chinese",
    "explanation": "Mandarin has highest native speakers."
  },
  {
    "subject": "GK",
    "q": "Which is the tallest mountain in the world above sea level?",
    "options": [
      "K2",
      "Kangchenjunga",
      "Mount Everest",
      "Lhotse"
    ],
    "answer": "Mount Everest",
    "explanation": "Everest is highest above sea level."
  },
  {
    "subject": "GK",
    "q": "What is the main ingredient of glass?",
    "options": [
      "Sand (Silica)",
      "Limestone",
      "Clay",
      "Wood"
    ],
    "answer": "Sand (Silica)",
    "explanation": "Glass primarily made from silica sand."
  },
  {
    "subject": "GK",
    "q": "Which organelle is present in plant but not animal cells?",
    "options": [
      "Mitochondria",
      "Chloroplast",
      "Nucleus",
      "Ribosome"
    ],
    "answer": "Chloroplast",
    "explanation": "Chloroplasts present in plants for photosynthesis."
  },
  {
    "subject": "GK",
    "q": "Which device is used to measure temperature?",
    "options": [
      "Barometer",
      "Thermometer",
      "Ammeter",
      "Voltmeter"
    ],
    "answer": "Thermometer",
    "explanation": "Thermometer measures temperature."
  }
];
