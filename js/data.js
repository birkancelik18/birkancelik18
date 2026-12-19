// ============================================
// PORTFOLIO DATA
// ============================================
// This file contains all the content for your portfolio.
// To add new content, simply add objects to the arrays below.
// No HTML editing required!

// ============================================
// ABOUT SECTION
// ============================================
const aboutData = {
    name: "Birkan Celik",
    bio: "I’m a master’s student in Computer Science and Engineering at Politecnico di Milano.",
    interests: "My research focuses on human–computer interaction and biomedical signal processing.",
    profileImage: "images/birkan_furhat_selfie.jpg",
};

// ============================================
// DIMENSIONS
// ============================================
const dimensionsData = {
    hci: {
        id: "hci",
        title: "HCI",
        subtitle: "Human-Computer Interaction",
        summary: "Sketch recognition, tangible interfaces, and accessible learning tools.",
        description: "Previously researched and developed sketch recognition models by integrating human perception principles at Koc University Intelligent User Interfaces Laboratory. Worked on accessible e-learning interfaces and tangible computing to improve human-computer interaction.",
        icon: "", // Removed emoji for elegant design
        color: "#B8B8B3",
        pageContent: {
            overview: "My work in Human-Computer Interaction focuses on creating more intuitive and accessible interfaces that bridge the gap between human cognition and digital systems. Through previous research at Koc University's Intelligent User Interfaces Laboratory, I explored how we can make technology more natural and inclusive.",
            highlights: [
                "Sketch recognition using deep learning and human perception principles",
                "Accessible e-learning interfaces for diverse learners",
                "Tangible computing for improved interaction paradigms",
                "Research presented at international conferences"
            ],
            researchAreas: [
                "Sketch Recognition & Understanding",
                "Accessible Interface Design",
                "Tangible User Interfaces",
                "Human Perception in Computing"
            ]
        }
    },
    startup: {
        id: "startup",
        title: "Products & Prototypes",
        subtitle: "Personal Projects & Innovation",
        summary: "AI applications and prototypes that turn an idea into a practical tool.",
        description: "Projects I work on in my free time alongside my studies and research. These include intelligent web applications and other innovative solutions that combine technical expertise with practical applications.",
        icon: "", // Removed emoji for elegant design
        color: "#B8B8B3",
        pageContent: {
            overview: "My startup ideas represent a space for experimentation and innovation. These initiatives allow me to explore new technologies, solve interesting problems, and build solutions that combine my technical skills with creative thinking.",
            highlights: [
                "AI-powered applications",
                "Innovative problem-solving approaches",
                "Full-stack development projects"
            ],
            researchAreas: [
                "Autonomous Systems",
                "AI Applications",
                "Full-Stack Development",
                "Innovation & Prototyping"
            ]
        }
    },
    biomedical: {
        id: "biomedical",
        title: "Healthcare & AI",
        subtitle: "Healthcare Technology",
        summary: "EEG signal processing, neural interfaces, and assistive communication.",
        description: "Researching brain-computer interfaces and neural engineering at University of Essex. Preprocessing EEG data through spectral analysis and engineering deep learning models for mental state classification to improve healthcare outcomes.",
        icon: "", // Removed emoji for elegant design
        color: "#B8B8B3",
        pageContent: {
            overview: "My research in biomedical signals focuses on understanding and interpreting neural data to create assistive technologies and improve healthcare outcomes. Working with EEG data and brain-computer interfaces, I develop deep learning models that can decode mental states and neural patterns.",
            highlights: [
                "EEG signal preprocessing and spectral analysis",
                "Deep learning models for mental state classification",
                "Brain-computer interface development",
                "Neural signal to text conversion"
            ],
            researchAreas: [
                "Brain-Computer Interfaces (BCI)",
                "EEG Signal Processing",
                "Neural Engineering",
                "Assistive Technologies"
            ]
        }
    }
};

// ============================================
// PROJECTS
// ============================================
// To add a new project, copy the structure below and add it to the array
// Add detailed content in the 'details' field for the project page
const projectsData = [
    {
        id: 10,
        title: "PAIR LEGAL: AI-Powered Contract Copilot",
        cardTitle: "PAIR LEGAL",
        cardSummary: "AI contract review inside Microsoft Word, with clause analysis, precedent search, and document Q&A.",
        description: "A Microsoft Word add-in that automates first-pass contract review, helps legal teams spot risks, and keeps language consistent — all without leaving Word.",
        image: "images/Pair/how_pair_legal_initiates.png",
        techStack: ["React", "Office.js", "Fluent UI", "Azure Functions", "Node.js", "OpenAI", "RAG"],
        dimensions: ["startup"],
        links: {},
        date: "2024-2025",
        details: {
            overview: "PAIR LEGAL is a contract review assistant that lives inside Microsoft Word. The idea is simple: instead of bouncing between Word, a separate AI tool, and email threads, a lawyer does the whole review in one place. It reviews a full contract automatically, explains any clause you select, searches your past contracts for similar language, and answers plain-English questions about a document. Each of those features knows the contract's context — its type, the parties, and which side you're on — so the suggestions are about your deal rather than generic boilerplate. And it does all of this without disturbing Word's formatting or track changes.",
            problem: "Contract review eats hours. A lawyer reads each clause by hand, jumps to an external AI tool to sanity-check something, then back to Word, then to an email thread — and in all that switching, real risks slip through and clauses get missed. Language drifts from one contract to the next because there is no easy way to reuse what already worked. The tools meant to help often make it worse: they mangle Word's formatting, ignore track changes, or simply don't work for teams that operate in more than one language. Reviews get slower, risk goes up, and the firm's own accumulated contract knowledge sits unused.",
            solution: "PAIR LEGAL pulls all of that back into Word. It reviews the whole document automatically and flags risks and missing clauses. Select any passage and it analyzes that clause on the spot. It searches your contract library for language you have used before, so similar deals stay consistent. And you can ask it questions about a document in plain English. Because every feature reads the same contract context and writes through Word's native track changes, nothing breaks and nothing has to leave the document.",
            methodology: [
                "Built an onboarding step that captures the contract's context — type, parties, and the side you represent — and feeds it into every later suggestion.",
                "Wrote the automatic review to scan a whole contract in seconds and return grouped suggestions, risk flags, and missing-clause alerts, each with a before/after comparison.",
                "Made every suggestion one-click: accept or reject it, and the change lands in Word as a tracked edit you can still see and undo.",
                "Added clause-level analysis that fires the moment you select text, returning a risk read, a summary, and concrete fixes through a chat-style panel.",
                "Implemented similarity search over a firm's private contract library, so lawyers can pull proven language from past deals instead of rewriting it.",
                "Added document Q&A that takes plain-English questions, including ones that span several contracts at once.",
                "Shipped full Turkish/English support with a remembered preference, so international teams aren't stuck in one language."
            ],
            results: [
                "The whole review now happens in one window, so there is no switching between tools and fewer errors from things falling through the cracks.",
                "Automatic analysis surfaces risks, missing clauses, and suggested fixes for lawyer review.",
                "Lawyers get a risk read and suggestions for any clause the instant they select it, which speeds up the call on whether to flag it.",
                "Precedent language is searchable, so contracts stay consistent with the firm's standards instead of drifting deal to deal.",
                "Finding a specific term is now a question, not a manual hunt through the document.",
                "Every edit goes through Word's own track changes, so nothing the tool does is hidden from review.",
                "Full Turkish/English support takes the language barrier off the table for international teams."
            ],
            collaborators: [
                { name: "Erge Çevik", role: "Legal Advisor", linkedin: "https://www.linkedin.com/in/erge-%C3%A7evik/" }
            ],
            gallery: [
                { src: "images/Pair/contract_pair_start_screen.png", caption: "PAIR LEGAL's main interface provides easy access to all contract review features directly in Word." },
                { src: "images/Pair/starting_form_before_initializing_the_analysis.png", caption: "Quick onboarding captures contract context to personalize AI suggestions and recommendations." },
                { src: "images/Pair/autosuggest_feature_after_listing_suggestions.png", caption: "Automatic review provides organized suggestions grouped by category for easy navigation." },
                { src: "images/Pair/autosuggest_feature_during_review.png", caption: "Review suggestions with clear before/after comparisons and one-click accept/reject controls." },
                { src: "images/Pair/select_text_and_start_chatting_with_it.png", caption: "Select any clause to get instant AI-powered analysis, risk assessment, and improvement suggestions." },
                { src: "images/Pair/find_similars_feature.png", caption: "Search your contract library to find similar clauses and ensure consistency with precedent documents." },
                { src: "images/Pair/ask_to_document.png", caption: "Ask questions about contracts in natural language and get intelligent answers from your document library." }
            ],
            subpages: [
                {
                    id: "auto-review",
                    title: "A first pass through a contract in Word",
                    content: "PAIR LEGAL shows each proposed edit beside the original clause. If you accept it, Word tracks the change. Missing clauses come with wording to review.",
                    videos: [
                        { url: "https://youtu.be/SgipTgVORs0", title: "Auto Suggest Demo" },
                        { url: "https://youtu.be/z0qE0xZ5os8", title: "Auto Review Demo" }
                    ]
                },
                {
                    id: "select-and-suggest",
                    title: "What does this payment clause ask of us?",
                    content: "Highlight a payment clause in Word and ask what your side owes. Each clause keeps its own conversation, so you can return to an unfinished question.",
                    videos: [
                        { url: "https://youtu.be/6M5UQpYsKBE", title: "Select & Get Suggestion Demo" }
                    ]
                },
                {
                    id: "find-similars",
                    title: "Choosing which past agreements to search",
                    content: "Select a clause in Word to find similar passages in agreements you've uploaded. Choose which files to search when only some precedents fit the deal."
                },
                {
                    id: "ask-document",
                    title: "Comparing termination clauses across contracts",
                    content: "Select two contracts and ask how their termination clauses differ. A follow-up like “Which one gives us more notice?” uses those same two documents."
                },
                {
                    id: "supporting-features",
                    title: "Telling the review whose side you're on",
                    content: "Enter the contract type, parties and the side you represent once. Those details follow you from the full review to a question about a single clause."
                }
            ]
        }
    },
    {
        id: 3,
        title: "Sketch Recognition Models",
        cardTitle: "Sketch Recognition",
        cardSummary: "Deep learning shaped by human perception, supported by crowdsourced data and in-person experiments.",
        description: "Sketch recognition models built around how people actually perceive drawings, developed at Koç University's Intelligent User Interfaces Laboratory (Nov 2018 – June 2024). The work combined deep learning with real-time databases and a large dataset gathered three ways: web scraping, Amazon MTurk crowdsourcing, and in-person experiments.",
        image: "images/sketch_recognition.png",
        techStack: ["Python", "Deep Learning", "TensorFlow", "PyTorch"],
        dimensions: ["hci"],
        links: {},
        date: "2018 - 2024",
        details: {
            overview: "This project develops sketch recognition models that borrow from how people read drawings. A line sketch is ambiguous on its own; what makes it legible is the perceptual shortcuts a human viewer brings to it. Building those same priors into the model produces recognition that is both more accurate and closer to how a person would label the sketch themselves.",
            problem: "Most sketch recognition systems miss the subtle cues people rely on when they look at a drawing. Without that perceptual grounding, they stumble on exactly the cases a person would find obvious.",
            solution: "I built deep learning models that fold in those perceptual principles and trained them on data gathered from several sources — web scraping for scale, Amazon MTurk for crowdsourced labels, and face-to-face experiments for controlled, high-quality samples.",
            methodology: [
                "Collected data from three complementary sources: web scraping, Amazon MTurk, and in-person experiments.",
                "Built human perception principles directly into the model architecture rather than bolting them on afterward.",
                "Developed the models in TensorFlow and PyTorch.",
                "Wired in a real-time database to keep data processing efficient as the set grew.",
                "Refined the models continuously based on user feedback."
            ],
            results: [
                "Recognition accuracy improved once perceptual principles were part of the model.",
                "Assembled a large-scale dataset spanning all three collection channels.",
                "Presented the research at the 2022 SIU Conference.",
                "Carried out as a collaboration with Koç University's Intelligent User Interfaces Laboratory (Nov 2018 – June 2024)."
            ],
            subpages: [
                {
                    id: "data-collection",
                    title: "Would you draw the whole bicycle?",
                    content: "Ask me to draw a bicycle and I might draw the whole thing. Ask where the chain came off and two circles might do. We <a href=\"https://doi.org/10.1109/SIU55565.2022.9864983\" target=\"_blank\" rel=\"noopener noreferrer\">compared popular datasets with sketches drawn in conversation</a>."
                },
                {
                    id: "model-architecture",
                    title: "Checking whether the model sees what people see",
                    content: "I used attention to give some sketch features more weight. I checked the model's predictions against viewers' labels to see whether they agreed."
                }
            ]
        }
    },
    {
        id: 4,
        title: "EEG Mental State Classification",
        cardTitle: "EEG Mental States",
        cardSummary: "I trained models on EEG recordings from an earlier Essex study of students solving math puzzles.",
        description: "I joined the University of Essex lab after the researchers published their paper on math anxiety. I worked with the same EEG recordings, cleaning the signals and training models to distinguish mental states.",
        image: "images/mental_state.png",
        techStack: ["MATLAB", "Python", "Deep Learning", "PyTorch", "TensorFlow", "EEG", "Signal Processing", "Spectral Analysis", "EEGLAB", "Independent Component Analysis"],
        dimensions: ["biomedical"],
        links: {
            github: "https://github.com/birkancelik18"
        },
        date: "2023",
        details: {
            overview: "Federica Armani and colleagues recorded brain activity as ten students solved math puzzles. Their <a href=\"https://repository.essex.ac.uk/36150/\" target=\"_blank\" rel=\"noopener noreferrer\">paper for the 2023 IEEE MetroXRAINE conference</a> explains how they collected the data and why they wanted to track mental effort as a puzzle got harder.",
            problem: "A harder puzzle might take more effort, but by the last round the student might also be tired. How much can you tell from the EEG signal alone?",
            solution: "In my later analysis, I compared the recordings from rest and puzzle solving. I used the power in different EEG frequency bands as inputs to my models.",
            methodology: [
                "I inspected the existing recordings by eye, cut noisy stretches and used independent component analysis to reduce interference from blinks and muscle movement.",
                "I measured power in five frequency bands across seven parts of each session, keeping the rest periods separate from the puzzle blocks.",
                "I trained deep learning models on those features to explore which mental states the recordings could distinguish."
            ],
            results: [
                "My analysis produced a set of EEG features for each part of the session and classifiers trained on those features. How well they would work for a new learner remains an open question."
            ],
            subpages: [
                {
                    id: "experimental-design",
                    title: "Why puzzle order matters",
                    content: "In the original Essex study, ten students turned squares green to match the totals for each row and column. The hardest grids came last, so difficulty and time on the task changed together."
                },
                {
                    id: "signal-preprocessing",
                    title: "Cleaning the puzzle recordings",
                    content: "When I revisited the Essex recordings, I could see blinks and muscle movement alongside brain activity. I cut noisy stretches and reduced those signals before training my models."
                },
                {
                    id: "spectral-analysis",
                    title: "What an EEG session average would hide",
                    content: "For my follow-up analysis, I measured five EEG frequency bands in seven parts of each session. Separating rest from puzzle blocks let me follow changes a session average would hide."
                },
                {
                    id: "deep-learning-classification",
                    title: "Training classifiers on the puzzle EEG",
                    content: "After the Essex study was published, I trained models on its EEG recordings from rest and puzzle solving. Could they distinguish fatigue from mental effort soon enough to help a new learner? That still needs testing."
                },
                {
                    id: "cognitive-states",
                    title: "One EEG signal, two possible explanations",
                    content: "One signal had two possible explanations. The <a href=\"https://repository.essex.ac.uk/36150/\" target=\"_blank\" rel=\"noopener noreferrer\">Essex paper</a> linked a rise in frontal theta activity during puzzles to both workload and fatigue. That rise alone wouldn't tell a tutor whether to offer a break."
                },
                {
                    id: "math-anxiety-findings",
                    title: "What faster puzzle solving doesn't tell us",
                    content: "The Essex researchers found that the five students with higher math anxiety solved medium and hard puzzles faster than the five with lower anxiety. The comparison doesn't tell us whether they were rushing to escape discomfort."
                },
                {
                    id: "neuroadaptive-applications",
                    title: "When should a tutor change the next puzzle?",
                    content: "In the Essex paper, the higher-anxiety group finished harder puzzles faster. I'd test whether a break helps before letting a tutor treat speed as readiness for harder work."
                }
            ]
        }
    },
    {
        id: 5,
        title: "KART-ON Kodlama Oyunları: Accessible Programming Education",
        cardTitle: "KART-ON",
        cardSummary: "Physical programming cards, everyday objects, and a smartphone make learning to code more accessible.",
        description: "KART-ON Coding Games, built at TÜBİTAK/Koç University, lets children program games by arranging physical cards that a camera reads. Built with p5.js and Teachable Machine, it brings early coding within reach without a computer — a smartphone and some everyday objects stand in for the programming blocks.",
        image: "images/karton.png",
        techStack: ["JavaScript", "p5.js", "Teachable Machine", "Computer Vision", "Mobile Development", "Tangible Interfaces"],
        dimensions: ["hci"],
        links: {},
        date: "Jan - July 2021",
        details: {
            overview: "KART-ON Kodlama Oyunları (KART-ON Coding Games) teaches children to program by building games out of physical cards. A camera reads the cards with computer vision, so there's no need for a computer — a smartphone or tablet is enough. I built the platform during the TUBITAK 2247-C Stajyer Araştırmacı Burs Programı (Research Intern Scholarship Program) at Koç University, supervised by Prof. Dr. Tevfik Metin Sezgin. The aim throughout was early programming education that reaches disadvantaged groups and narrows the opportunity gap, using tools cheap enough that almost any classroom can afford them.",
            problem: "Teaching programming usually means computers and equipment, and that price tag shuts out disadvantaged groups and schools on tight budgets. Yet picking up coding early is one of the things that helps level the playing field — so the cost barrier hits exactly the students who would benefit most. The budget gap between private and public schools only widens the divide, and the tangible programming interfaces already described in the literature tend to be expensive in their own right.",
            solution: "KART-ON removes the computer from the equation, using a smartphone and everyday objects as the programming blocks. Teachable Machine handles card recognition and p5.js runs the games. A child codes by laying out physical cards; the camera reads them, and a custom compiler interprets the sequence and plays it out. The platform ships with a clone of Google's Dinosaur game and supports a range of programming scenarios. Because it costs so little to run, schools with small budgets can use it too — which is the whole point, closing the gap between the institutions that can afford coding equipment and the ones that can't.",
            methodology: [
                "Added a clone of Google's Dinosaur game so children could code and play within the platform.",
                "Designed a set of example programming cards — a tangible interface that maps physical objects to programming concepts.",
                "Integrated Teachable Machine for card recognition, using transfer learning to identify the cards from the camera feed.",
                "Wrote a custom compiler that interprets a card sequence and runs every possible programming scenario behind the scenes.",
                "Built the platform on the p5.js library, using instance mode so a game can be reconfigured on the fly.",
                "Added in-app educational pages and guidance cues so the platform can be used without an instructor present.",
                "Designed the interface around three panels: the camera feed, the recognized card sequence, and the game output.",
                "Created cards for concepts like 'when touch screen,' 'when hit cactus,' 'jump,' and 'run,' which teach if/else structures and basic programming logic."
            ],
            results: [
                "Delivered a working platform where children code games by arranging physical cards.",
                "Took the computer out of early programming education — a smartphone or tablet is all it needs.",
                "Cut costs sharply by using everyday objects as programming blocks instead of specialized equipment.",
                "Let children learn programming logic (if/else, event handling) without first learning a language like Python or Java.",
                "Encouraged algorithmic thinking and creativity by letting children design their own scenarios beyond the built-in game.",
                "Made the experience self-guided through built-in lessons and instructions.",
                "Showed that programming education can be both affordable and accessible, a small push toward equal opportunity.",
                "Fed into Koç University's research on early programming education and accessible e-learning interfaces."
            ],
            subpages: [
                {
                    id: "platform-architecture",
                    title: "From a row of cards to a running game",
                    content: "The camera reads the cards. A compiler turns their order into game rules. The game shows which cards the camera recognized, so children can check which instructions the dinosaur received."
                },
                {
                    id: "dinosaur-game",
                    title: "What if the cactus triggered the jump?",
                    content: "Tap to clear a cactus in one game. Rearrange the cards and hitting the cactus makes the dinosaur jump. Those are two of our <a href=\"https://github.com/birkancelik18/karton-games#readme\" target=\"_blank\" rel=\"noopener noreferrer\">five card sequences</a>."
                },
                {
                    id: "programming-concepts",
                    title: "Two cards for a jump",
                    content: "Two cards make the dinosaur jump on a tap. Swap “when touch screen” for “when hit cactus” and the jump stays the same. Only its trigger changes."
                },
                {
                    id: "accessibility-impact",
                    title: "What a classroom needs to run KART-ON",
                    content: "The phone supplies the camera and screen. The program sits on the table. A teacher needs a set of cards and a device the school can share."
                },
                {
                    id: "challenges-solutions",
                    title: "Writing a compiler for a child’s cards",
                    content: "The hardest part for me was the compiler. Children could arrange cards in any order, so I had to test combinations beyond the ones shown in the lesson."
                }
            ]
        }
    },
    {
        id: 7,
        title: "Health Big Data: Fetal Biosignals Integration Pipeline",
        cardTitle: "Health Big Data",
        cardSummary: "An integration pipeline connecting fetal biosignals and clinical records through the OMOP data model.",
        description: "An end-to-end pipeline for biosignal and clinical data from pregnant women and their fetuses, collected across several hospitals in Italy. It profiles, cleans, integrates, and migrates fetal heart rate (FHR), uterine contraction (TOCO), and clinical metadata into a relational SQLite database mapped to the OMOP Common Data Model — with a FastAPI service and a graphical interface on top for clinicians and researchers.",
        image: "images/hbd.png",
        techStack: ["Python", "FastAPI", "SQLite", "Pandas", "SciPy", "OMOP CDM", "Data Integration", "Signal Processing", "Data Cleaning", "API Development", "Web Interface"],
        dimensions: ["biomedical"],
        links: {
            github: "https://github.com/birkancelik18"
        },
        date: "2024-2025",
        details: {
            overview: "This project built an end-to-end pipeline for biosignal and clinical data gathered from pregnant women and their fetuses across several Italian hospitals. The data covers fetal heart rate (FHR), uterine contraction (TOCO), and fetal movement perception (FMP) signals, plus the clinical metadata around them. The sources were heterogeneous and messy, so we profiled, cleaned, and integrated them carefully — chasing down missing values, outliers, duplicates, and identifiers that didn't line up. The cleaned data went into a 17GB relational SQLite database whose schema we mapped to the OMOP Common Data Model for interoperability. On top sits a FastAPI REST API for structured access and a graphical interface that lets clinicians and researchers browse patient records, examinations, and processed CTG signals.",
            problem: "Pulling healthcare data together from many hospitals is hard: it's heterogeneous, full of gaps, inconsistently identified, and rarely interoperable. The stakes are real — about 15% of pregnancies count as high-risk and call for continuous electronic FHR monitoring during labor — yet most existing CTG datasets come from a single site, leave out the raw signals, or aren't public. On top of that, CTG signals pick up artifacts whenever a sensor shifts or the mother moves, leaving noise, false spikes, and missing values that have to be dealt with before the data can tell you anything.",
            solution: "We built a pipeline that takes those problems on through systematic profiling, cleaning, and harmonization. It profiles each source database to understand its structure and quality; processes the FHR and TOCO signals with interpolation and spike detection; assigns globally unique identifiers to resolve patient and examination IDs that overlap across databases; migrates everything into a standardized SQLite database mapped to the OMOP CDM; exposes the result through a FastAPI REST API; and wraps it all in a graphical interface for clinical exploration and visualization.",
            methodology: [
                "Data profiling: Examined structure, missing values, outliers, duplicates, and distributions across the REGISTRY_PCC, EXAMINATION_CTG, EVENTS_CTG, TRACES_CTG, and VARIABLES_CTG tables drawn from several Microsoft Access databases.",
                "Data cleaning: Dropped invalid dates, handled missing values (removing columns with over 90% missingness), corrected implausible gestational ages, and deduplicated across databases.",
                "Signal processing: Wrote process_fhr_signal and process_toco_signal in SciPy to flag invalid samples (<50 or >200 bpm), interpolate gaps shorter than 15 seconds linearly, and correct spikes with cubic spline interpolation.",
                "Data integration: Minted globally unique identifiers for patients and examinations across the source databases, lifting uniqueness from 22.9% to 100% for patients and 29.8% to 100% for examinations.",
                "Database design: Laid out a relational schema (REGISTRY_PCC, EXAMINATION_CTG, TRACES_CTG, EVENTS_CTG, PARAMETERS_CTG) that preserves referential integrity and keeps traceability through source_file fields.",
                "OMOP mapping: Translated the Italian table and column names into English and mapped the key clinical concepts (patient identifiers, birth dates, examination types, gestational metrics) to OMOP Common Data Model concepts and concept IDs.",
                "API development: Built a FastAPI REST API with endpoints for listing tables, retrieving data (JSON/CSV), filtering by patient or examination, accessing raw or processed traces, and pulling parameters, events, and OMOP mapping information.",
                "User interface: Built a dashboard for patient search and examination listing, CTG visualization with zoom and pan, an examination-details panel, computed-parameter display, and CSV/JSON export with configurable formats."
            ],
            results: [
                "Merged data from 7 source databases into one 17GB SQLite database.",
                "Cleaned the CTG traces down to 81,531 records, 39% fewer than the original 133,919 after deduplication and validation.",
                "Brought patient and examination identifiers to 100% uniqueness, up from 22.9% and 29.8%.",
                "Shipped a FastAPI service with 10+ endpoints covering JSON/CSV export, filtering, and OMOP-compliant access.",
                "Built an interactive web interface for searching patients, viewing examinations, panning and zooming CTG traces, and exporting in multiple formats.",
                "Mapped the schema to the OMOP Common Data Model so it interoperates with standardized healthcare data models.",
                "Backed the pipeline with 19 validation test cases, hitting 100% coverage on the critical ones.",
                "Built signal processing that handles artifacts, missing values, and spikes in FHR and TOCO using 15-second interpolation windows.",
                "Documented the privacy considerations and re-identification risks that come with anonymized health data."
            ],
            subpages: [
                {
                    id: "data-management",
                    title: "Seven hospital databases, one impossible date",
                    content: "One hospital record gave the year as 1070. Another put a pregnancy at 320 weeks. Patient numbers repeated across databases, so we assigned new IDs before joining the records."
                },
                {
                    id: "signal-processing",
                    title: "Why long gaps stayed in the heart-rate trace",
                    content: "We estimated missing heart-rate readings across gaps under 15 seconds. We left longer gaps visible because a smooth curve could pass for something the monitor actually recorded."
                },
                {
                    id: "omop-mapping",
                    title: "Giving a hospital field a shared meaning",
                    content: "Two hospitals can use different field names for gestational age. We mapped them to a shared clinical concept in OMOP so researchers can check what they’re comparing."
                },
                {
                    id: "api-interface",
                    title: "From an examination to its trace",
                    content: "Open an examination and switch between raw and cleaned heart-rate traces. Compare the software's estimates with what the monitor recorded on either side of a gap."
                },
                {
                    id: "privacy-considerations",
                    title: "What anonymized records didn't tell us",
                    content: "The hospitals sent anonymized records. A date and a location together could still identify someone in a small community. To assess that risk, we needed to know what each hospital had removed."
                }
            ]
        }
    },
    {
        id: 8,
        title: "Thought2Text: Brain Computer Interface using P300 Signals to Generate Text",
        cardTitle: "Thought2Text",
        cardSummary: "A P300 brain-computer interface that turns EEG responses into text for assistive communication.",
        description: "A P300-based brain-computer interface (BCI) that lets people type using brain activity alone. Built to help individuals with severe motor disabilities, it reaches 90% accuracy and an 11 bits/min information transfer rate with an 8-channel g.tec EEG device and the classic row-column paradigm.",
        image: "images/thought2text.png",
        techStack: ["Python", "MATLAB", "EEG", "Signal Processing", "Machine Learning", "BCI", "LDA", "XDAWN", "MNE-Python", "Lab Streaming Layer"],
        dimensions: ["biomedical"],
        links: {
            github: "https://github.com/birkancelik18"
        },
        date: "2024",
        details: {
            teamPhoto: "images/thought2text_team.png",
            team: "Arda Gürsul (72728) & Birkan Çelik (68813)",
            advisors: "Beren Semiz & Hakan Ürey",
            overview: "Thought2Text is a BCI that turns P300 brain signals into text, built first and foremost for people with severe motor disabilities — ALS, spinal cord injuries, neuromuscular disorders. It runs on an 8-channel g.tec g.Nautilus Research EEG device, with electrodes placed around the parietal and occipital lobes. Using the row-column paradigm Farwell and Donchin introduced, it reaches 90% accuracy and an 11 bits/min information transfer rate, which works out to one letter every 4.5 seconds — on par with the state of the art.",
            problem: "Roughly 5.4 million people worldwide live with paralysis, and 72.1% of them are under 65. Stroke is the leading cause at 33.7%, followed by multiple sclerosis, spinal cord injury, and cerebral palsy. When paralysis takes away the ability to communicate, ordinary interfaces — keyboards, touchscreens, even eye-trackers — stop being an option. BCIs are the promising way forward, but in practice they tend to struggle with data quality, signal-to-noise ratio, and holding up reliably in real time.",
            solution: "We built Thought2Text as a P300 speller running on a non-invasive 8-channel g.tec g.Nautilus Research EEG device. The user looks at a 6x6 matrix and focuses on the letter or number they want while rows and columns flash in random order. When the row or column containing that character lights up, the brain produces a P300 — a positive deflection about 300ms after the stimulus — and the system uses that response to work out which character the user meant and display it. Behind the interface sit the full signal processing pipeline, XDAWN spatial filtering, and a Linear Discriminant Analysis (LDA) classifier that together make the detection reliable.",
            methodology: [
                "EEG device setup: We landed on the 8-channel g.tec g.Nautilus Research device after first trying the Emotiv EPOC+ (14-channel) and Biopac (4-channel). The g.tec gave 35% better accuracy and steadier results, even though it needs electro-gel.",
                "Lab Streaming Layer (LSL): We used LSL middleware to stream and synchronize data from multiple sources, which kept the system modular and made swapping hardware or software components painless.",
                "EEG recording and stimulation: The 6x6 matrix flashes each row and column for 50ms with 25ms between flashes, running 5 cycles of 12 flashes (6 rows + 6 columns) per letter, with every target and non-target stimulus marked for later analysis.",
                "Signal processing: A 50Hz notch filter removes powerline noise and a 4th-order Butterworth bandpass (1-20Hz) isolates the P300 frequency range. We then trained XDAWN spatial filters to raise the signal-to-signal-plus-noise ratio (SSNR) by emphasizing the channels most likely to carry the P300.",
                "Classifier training: The classifier draws a binary line between target segments (the focused letter's row or column) and non-target ones, with data segments averaged to bring out the P300. We compared Linear Discriminant Analysis (LDA), Support Vector Machine (SVM), and Multi-Layer Perceptron (MLP); LDA won. Since only 2 of every 12 flashes are targets, we handled the class imbalance with weighted loss functions.",
                "Real-time text generation: The real-time pipeline turns brain signals into letters. Calibration takes about 20 minutes per new user, after which they can type at 4.5 seconds per letter."
            ],
            results: [
                "90% accuracy in typing experiments — 9 of every 10 letters identified correctly.",
                "An 11 bits/min information transfer rate, right alongside the state-of-the-art 12 bits/min.",
                "A typing speed of 4.5 seconds per letter.",
                "Better behavior under fatigue: 60% accuracy tired, versus 50% for state-of-the-art models.",
                "82% accuracy on average across multiple users in single-session train/test runs.",
                "A 35% accuracy jump after moving from the Emotiv EPOC+ to the g.tec g.Nautilus.",
                "A working implementation of Farwell and Donchin's row-column paradigm with modern signal processing.",
                "Consistent offline results confirming the system is stable."
            ],
            subpages: [
                {
                    id: "p300-signals",
                    title: "How the speller finds a letter in a flashing grid",
                    content: "Watch one letter as rows and columns flash. We detect the brain response to its row and column, then select their intersection, following <a href=\"https://digitalcommons.usf.edu/psy_facpub/293/\" target=\"_blank\" rel=\"noopener noreferrer\">Farwell and Donchin's design</a>."
                },
                {
                    id: "signal-processing",
                    title: "Why some EEG channels count more than others",
                    content: "Some electrodes captured the response to a flash more clearly than others. We trained a filter on each user's brain recordings to give those channels more weight."
                },
                {
                    id: "classification",
                    title: "How a mostly right classifier can fail at spelling",
                    content: "Only two of twelve flashes include the letter you're watching. A classifier could call every flash a miss, get ten right and never help you spell a word."
                },
                {
                    id: "system-architecture",
                    title: "Matching each flash to the EEG recording",
                    content: "The flashes and the headset readings arrived on separate streams. We used Lab Streaming Layer to give them a common clock and match each brain response to its flash."
                },
                {
                    id: "performance-evaluation",
                    title: "How tiredness changed spelling accuracy",
                    content: "In ten consecutive trials, our speller picked 90 of 100 intended letters. In the fatigue test, accuracy fell to 60%. That’s roughly four errors per ten letters."
                },
                {
                    id: "applications",
                    title: "Before the first letter",
                    content: "Before a new user can spell a letter, we fit the electrodes and record about 20 minutes of calibration data. Typing still requires watching the flashes."
                },
                {
                    id: "literature-comparison",
                    title: "How I'd compare faces, sounds and flashing rows",
                    content: "Our speller flashes rows and columns. Others use faces or sounds. To see which cue helps, I'd test them with the same people at the same pace."
                }
            ]
        }
    },
    {
        id: 11,
        title: "Socrates AI: Real-Time Clinical Mentorship",
        cardTitle: "Socrates AI",
        cardSummary: "A clinical mentorship prototype that asks better questions to support a physician’s reasoning.",
        description: "Socrates AI, built at the HSIL Hackathon (Harvard Health Systems Innovation Lab), is a clinical mentorship tool that listens in on a consultation and prompts the physician with sharper questions instead of handing over a diagnosis. The hackathon — a two-day event run simultaneously in 30+ countries under the theme 'Building High-Value Health Systems: Leveraging AI' — came to Milan on April 10–11, 2026, at MIND – Milano Innovation District, the first time Italy hosted it.",
        image: "images/socrates_demo.png",
        techStack: ["Healthcare AI", "Clinical Decision Support", "Real-time NLP", "Mentorship Design", "LLM"],
        dimensions: ["hci", "biomedical"],
        links: {},
        date: "2026",
        details: {
            overview: "The HSIL Hackathon, run by Harvard's Health Systems Innovation Lab, is one of the largest healthcare innovation events in the world — held simultaneously across 30+ countries with 500+ teams, and built around going from idea to working prototype in two days. The 2026 theme was 'Building High-Value Health Systems: Leveraging AI'.\n\nThe Milan edition (April 10–11, 2026) was a first for Italy. It ran at MIND – Milano Innovation District (Fondazione Triulza), with interdisciplinary teams pulled from the University of Milan, Politecnico di Milano, and Human Technopole, alongside partners including Federated Innovation @MIND and the Italian Society for AI in Medicine.\n\nIt was a genuinely inspiring room — engineers, clinicians, designers, and entrepreneurs all circling one urgent question: how can AI improve patient care, efficiency, and the sustainability of the system without hollowing out the people at its center?\n\nThat question is what led us to Socrates AI. AI is going to end up in clinicians' daily workflows no matter what, and the risk we kept coming back to is what that does to training — whether we end up with physicians who lean on AI so heavily they never build the instincts that come from working cases themselves. University hospitals, where the next generation of doctors is formed, are where this hits first and hardest, and they're exactly where AI integration most needs to be done right. Socrates AI is designed for them: a training tool that embeds mentorship directly into the residency experience.",
            problem: "AI is going to land in clinicians' daily workflows whether we plan for it or not, and that brings a problem that's easy to miss. Lean on it too hard and you can end up training physicians who struggle with even routine diagnoses, because the skill was never theirs to begin with. Diagnosis is learned actively — through practice, repetition, and the hard work of thinking a case through. If AI quietly removes those reps, especially for residents, the underlying skill never forms. The long-term risk is a generation of doctors who look capable on paper but haven't earned the depth that experience builds.",
            solution: "Socrates AI doesn't try to replace the clinician — it trains one. Built for university hospitals, where residents are formed, it listens to the conversation between patient and physician during a consultation and, rather than offering a diagnosis, suggests sharper questions to ask. Those prompts nudge the resident to think more broadly and surface angles they might have missed — the kind of question an experienced consultant would raise in a later review, except now it arrives in the moment. Dropped into a residency program, Socrates puts expert-level guidance inside every consultation, turning everyday clinical work into continuous mentorship.",
            methodology: [
                "Pinned down the core tension at the hackathon: most healthcare AI optimizes for how fast it produces an answer, not for the quality of the clinician's own reasoning.",
                "Settled on a Socratic interaction model — the system guides thinking through pointed questions instead of handing over a diagnosis.",
                "Designed the listening to be passive and real-time, living on the resident's screen without interrupting or taking over the consultation.",
                "Built a continuous dialogue analysis loop that watches for gaps — unexplored symptoms, unasked differentials, missing red flags — and raises them as prompts.",
                "Wrote each prompt as a mentor-level question, the kind a senior consultant would ask in a ward review, now present in every consultation.",
                "Made the difficulty adaptive: as the resident gets better, Socrates raises the sophistication of its cues.",
                "Aimed it at university hospitals and teaching institutions, where residents learn through supervised practice.",
                "Pitched the concept to the HSIL panel, showing it addresses a real long-term risk in how medicine is taught under AI."
            ],
            results: [
                "A human-centered AI framework that sharpens clinical judgment instead of going around it.",
                "Real-time mentorship at scale — expert-level guidance for every resident in every consultation at a university hospital.",
                "An adaptive learning loop that tunes the difficulty of its prompts to the clinician's current skill.",
                "A clear principle for adopting AI responsibly in healthcare: it should enhance us, not replace us.",
                "A template for bringing AI into other high-stakes fields where professional skill still has to be built, not bypassed.",
                "A reminder that although this tension will show up wherever AI lands, healthcare is where it starts — and how we handle it here will set the precedent everywhere else."
            ],
            subpages: [
                {
                    id: "the-problem-with-ai-in-medicine",
                    title: "What does the resident still get to practice?",
                    content: "At the Milan hackathon, we built Socrates to prompt the resident's next question. The aim was to leave the work of reaching a diagnosis with the resident."
                },
                {
                    id: "how-socrates-works",
                    title: "How Socrates prompts a resident",
                    content: "When a patient mentions something the resident hasn't explored, our Socrates prototype puts a question on screen. We kept the prompts silent so the patient could keep talking.",
                    videos: [
                        { url: "https://youtu.be/vjRRTCLOyP8", title: "Socrates AI Demo" }
                    ]
                },
                {
                    id: "mentorship-at-scale",
                    title: "Which prompts would residents use?",
                    content: "After a rotation with Socrates, I'd ask residents which prompt changed their next question and which they ignored. Offering guidance doesn't tell us whether anyone used it."
                },
                {
                    id: "visit-simulation",
                    title: "Replaying a simulated visit",
                    image: "images/socrates_as_case_simulation_tool.png",
                    content: "After a simulated visit, Socrates shows which signs the resident missed. Replaying the case lets them try different questions and compare what they uncover."
                },
                {
                    id: "aperetivo",
                    title: "L'aperitivo",
                    image: "images/aperetivo.jpg",
                    plain: true,
                    content: "In another country, we would probably have been coding nonstop for 48 hours. But this is Italy. At the end of day one, we went for aperitivo.\n\nParticipants and organizers sat together and just talked. Somewhere in that conversation I thought, “I already won this hackathon.”\n\nI am so glad I got to meet every single person at that table."
                }
            ]
        }
    },
    {
        id: 9,
        title: "ATLAS: Your Intelligent Travel Assistant",
        cardTitle: "ATLAS",
        cardSummary: "A conversational travel assistant for personalized flight search, route tracking, and notifications.",
        description: "A mobile travel assistant that personalizes flight recommendations from real-time flight data. Built with Flutter, Python FastAPI, and Firebase, with an LLM agent powered by OpenAI GPT-4 Turbo. It does personalized flight search, route tracking, push notifications, and a conversational interface you can just talk to.",
        image: "images/atlas.png",
        techStack: ["Flutter", "Python", "FastAPI", "Firebase", "LangChain", "OpenAI GPT-4", "Kiwi Tequila API", "Dart", "Cloud Functions"],
        dimensions: ["startup"],
        links: {
            github: "https://github.com/birkancelik18"
        },
        date: "Spring 2024",
        details: {
            teamPhoto: "images/atlas_2.png",
            overview: "ATLAS is a mobile travel assistant that takes the grind out of planning a trip: it learns what you care about and suggests flights in real time. Flight data comes from the Kiwi Tequila API, and personalization algorithms filter it against a traveler persona — business, budget-conscious, eco-friendly, family, and so on. The point of difference is that the assistant keeps working in the background once it knows your preferences, pinging you when a flight you'd actually want turns up. We built it as a team at Koç University.",
            problem: "Planning travel is slow and overwhelming, mostly because of information overload. Ordinary flight sites make you filter through endless options by hand, and most of them forget those filters the next time you search, so you start over again and again. There's little real personalization in the recommendations, and keeping an eye on price changes is left entirely to you.",
            solution: "ATLAS answers all of that with an assistant that works in the background. At signup it builds a persona using session-based recommendation, then filters every later result against it automatically. It tracks specific flights and routes and pushes a notification when a price drops or a better deal appears. And the built-in LLM agent lets you search and track flights through plain conversation — much like talking to someone at a travel agency.",
            methodology: [
                "Built the Flutter app for iOS and Android with a clean, approachable interface.",
                "Wrote the personalization with content-based filtering and session-based recommendation.",
                "Created a persona system (adventurous, budget-conscious, business, eco-friendly, family) seeded from signup preferences.",
                "Stood up FastAPI backend services for flight search and for talking to the LLM agent.",
                "Pulled real-time flight data from the Kiwi Tequila API.",
                "Used Firebase for authentication, Cloud Firestore for user data, and Cloud Functions for background jobs.",
                "Built the LLM service on LangChain with OpenAI's GPT-4 Turbo.",
                "Gave the agent custom tools for flight search, route tracking, time checks, and airport-code lookup via a FAISS vector database.",
                "Added push notifications for price alerts and flight reminders.",
                "Built flight tracking with price-history graphs and alternative-date suggestions."
            ],
            results: [
                "Shipped a working app with the full feature set.",
                "Personalization that filters flights to a user's preferences without being asked.",
                "A conversational LLM agent that steers a conversation to gather what it needs, and does it in a natural, human way.",
                "Background tracking that watches flight prices and notifies users at the right moment.",
                "A 4-5 second average response time for the LLM agent.",
                "A modular microservice architecture that scales and adapts easily to other apps.",
                "User testing came back positive, especially on the tracking features and the LLM interface.",
                "Voice interaction that makes the app usable for visually impaired travelers."
            ],
            subpages: [
                {
                    id: "personalization",
                    title: "Why ATLAS ranks the same flights differently",
                    content: "A direct flight can matter more than the lowest price. ATLAS asks about that trade-off at signup and ranks the first search using your answers."
                },
                {
                    id: "llm-agent",
                    title: "How ATLAS handles “two weeks from today”",
                    content: "ATLAS remembers the destination you've given it. Say “two weeks from today” and it checks today's date to calculate departure without restarting the conversation."
                },
                {
                    id: "push-notifications",
                    title: "When ATLAS lets an old search go quiet",
                    content: "ATLAS stops reminders for an old search after three notifications without a purchase. Route tracking runs separately, checking for cheaper flights twice a day."
                },
                {
                    id: "system-architecture",
                    title: "Where a flight search goes after you tap Search",
                    content: "A flight search passes from the Flutter app to our Python service. The service translates the request for Kiwi's flight API and sends the results back."
                }
            ]
        }
    },
    {
        id: 12,
        title: "Adaptive Prevention of Computer Vision Syndrome with Edge-Based Camera-Only Smart Glasses",
        cardTitle: "Vision Care Glasses",
        cardSummary: "Camera-only smart glasses that recognize screen use on-device and prompt regular visual breaks.",
        description: "Camera-only smart glasses that fight Computer Vision Syndrome (CVS) by enforcing the 20-20-20 rule on their own. A front-facing micro-camera feeds an on-device edge AI model (MobileNetV1) that tells active screen use apart from ordinary near-work in real time, and once you've looked at a screen for 20 unbroken minutes, a soft haptic buzz reminds you to look away. Everything runs on an ESP32 microcontroller — no cloud, so privacy and battery both stay intact.",
        image: "images/smart_glass_image_cvs.jpg",
        techStack: ["MobileNetV1", "Edge Impulse", "TensorFlow", "Computer Vision", "Edge AI", "ESP32 / ESP-EYE", "int8 Quantization", "Haptic Feedback", "SolidWorks", "3D Printing"],
        dimensions: ["hci", "biomedical"],
        links: {
            github: "https://github.com/birkancelik18",
            pdf: "docs/reports/Adaptive%20Prevention%20of%20Computer%20Vision%20Syndrome%20with%20Edge-Based%20Camera-Only%20Smart%20Glasses.pdf"
        },
        date: "2025 - 2026",
        details: {
            teamPhoto: "images/group_photo_cvs_helper.jpg",
            team: "Andrea Florian, Birkan Çelik, Edoardo Meschi, Matteo Maiani & Mattia Rocco",
            overview: "Developed at Politecnico di Milano, this is a camera-only pair of smart glasses built to mitigate Computer Vision Syndrome (CVS) — the strain that comes from long stretches of near-vision screen use — without any help from the wearer. It's not a static timer. A front-facing micro-camera and an edge processor running a local AI model read the wearer's first-person view in real time, telling active, light-emitting screen use apart from ordinary near-work, and deliver a discreet haptic buzz once screen time crosses an unbroken threshold. Because all the vision runs on-device, the wearer's privacy is never at risk, and the design sidesteps the latency, battery drain, and bulky multi-sensor rigs that weigh down other wearables. The takeaway is that you can put a genuinely demanding vision task directly on a wearable edge device — a private, low-power approach to CVS that would scale across all kinds of screens.",
            problem: "As screens have become inescapable, Computer Vision Syndrome (CVS) has risen with them — recent meta-analyses put the pooled global prevalence at 66% among device users, climbing as high as 94.5% in university cohorts. Long, unbroken near-vision work suppresses the blink reflex and brings on visual exhaustion, tension headaches, dry eyes, and worse sleep. The clinically endorsed 20-20-20 rule — every 20 minutes, look at something 20 feet away for 20 seconds — is a proven counter, but actually sticking to it is the hard part. The existing fixes each fall down somewhere: software timers are blind to context and interrupt you mid-focus until you start ignoring them; external webcams are tied to one spot and raise privacy worries; multi-sensor wearables (RGB + IMU + LiDAR) are bulky, run hot, and drain fast; and egocentric-vision systems that stream video to the cloud throw away privacy and flatten the battery in minutes.",
            solution: "The glasses rely on nothing but the feed from an embedded forward-facing micro-camera, and they run every bit of inference locally on an ESP32 microcontroller. A lightweight MobileNetV1 classifier samples the wearer's field of view at 1 FPS and returns the probability that an active, light-emitting screen is in view. A rolling timer adds up continuous screen time, and once it hits an unbroken 20 minutes, the microprocessor fires a haptic motor — a discreet buzz, no flashing alerts or sounds — to prompt the wearer to look away. It then counts down a 20-second break, and it's adaptive: any natural pause of 20 or more screen-free seconds resets the main timer, so it never nags you when you've already rested your eyes. To keep the model honest in the real world, confounders like bright windows and reflective surfaces were folded into the screen-absent class, widening the classifier's decision boundary.",
            methodology: [
                "Custom egocentric dataset: Built a purpose-made dataset of about 982 annotated frames of first-person, head-mounted footage, specifically to close the gap between public third-person datasets and what the glasses actually see — their field of view, lens distortion, and screen glare. Two binary classes: screen-active (looking at a screen) and screen-absent (looking away). The training set held 686 images (370 screen-active, 316 screen-absent).",
                "Dataset diversity and confounders: Captured a range of screen types (monitors, laptops, smartphones), lighting (daylight, fluorescent, low-light), and the viewing distances and head tilts typical of CVS posture. Bright windows, glossy reflective surfaces, and external TVs and projectors went in deliberately as negatives, so the model learns what actually makes a screen emissive instead of jumping at anything bright.",
                "Edge ML architecture: Used transfer learning on a pre-trained MobileNetV1 (96x96 input, width multiplier alpha=0.1, 27,648 input features), whose depthwise separable convolutions are what make real-time inference on a microcontroller possible. The original dense head was swapped for a custom 8-neuron layer with 0.1 dropout and a 2-node output for the binary screen vs. no-screen decision.",
                "Training: Ran 40 epochs on the Edge Impulse platform at a 0.0005 learning rate with GPU acceleration, data augmentation on for variance and better generalization, and images resized to 96x96 in 'fit shortest' mode.",
                "Adaptive 20-20-20 logic and haptic feedback: A rolling exposure timer triggers a haptic micro-vibration after 20 continuous minutes of detected screen use, counts down a 20-second break, and resets itself whenever a natural 20+ second screen-free break occurs — so the wearer is never interrupted needlessly.",
                "Edge deployment and optimization: Compiled the model into an Arduino library with the Edge Impulse EON Compiler, which cut RAM by 18% and Flash by 34% with no loss of accuracy, targeting an Espressif ESP-EYE (ESP32 @ 240MHz). The int8 quantized model needs just 194.9 KB RAM and 182.1 KB Flash, with a total inference latency of 934 ms per image (15 ms DSP + 919 ms neural network).",
                "Physical prototype: Modeled the wearable in SolidWorks around the ESP32 camera module's dimensions and 3D-printed it, with a frontal camera for the egocentric viewpoint and a dedicated housing for the haptic motor wired to the processing unit."
            ],
            results: [
                "94.87% accuracy (int8) and 95.51% (float32) on a completely unseen hold-out test set (N=156), with a macro-average F1 holding at 0.95 for both — the model spots a screen's presence and absence equally well, with no bias either way.",
                "Quantizing to int8 cost almost nothing in accuracy while cutting the compute load, which is the whole proof that demanding computer vision can live directly on-device.",
                "On-device inference in the sub-second class (934 ms per image) on an ESP32, with a tiny memory footprint (194.9 KB RAM, 182.1 KB Flash).",
                "The EON Compiler trimmed RAM by 18% and Flash by 34% with no accuracy lost.",
                "A working 3D-printed prototype with the ESP32 camera board and haptic motor, proving the interaction is physically feasible.",
                "No cloud at all — the visual stream is processed locally, which protects privacy and avoids streaming latency and fast battery drain.",
                "Folding real-world confounders (bright windows, reflective surfaces, external displays) into the negative class made the classifier more robust and cut false alarms."
            ],
            subpages: [
                {
                    id: "20-20-20-rule",
                    title: "When the glasses should leave you alone",
                    content: "Our glasses buzz after 20 continuous minutes with a screen in view. Any 20-second screen-free break resets the timer. A break you take on your own counts."
                },
                {
                    id: "egocentric-dataset",
                    title: "Why a bright window belongs in the training photos",
                    content: "A bright rectangle could be a monitor or a window. We photographed both from the glasses frame and labeled windows as screen-absent, so brightness alone wouldn't mean screen time."
                },
                {
                    id: "edge-ml-model",
                    title: "One more miss in 156 images",
                    content: "Our screen detector got 149 of 156 unseen test images right. The smaller eight-bit model got 148 right on the same images, so fitting it on the glasses cost one correct prediction in that test."
                },
                {
                    id: "hardware-prototype",
                    title: "Almost a second to process one image",
                    content: "We 3D-printed a frame around the camera board and vibration motor. Processing one image would take an estimated 934 milliseconds, almost the whole second between frames."
                },
                {
                    id: "privacy-future-work",
                    title: "Keeping camera images on the glasses",
                    content: "We process camera images on the glasses without sending pictures of the room to a server. Whether the reminders reduce eye strain still needs testing with wearers."
                }
            ]
        }
    },
    {
        id: 13,
        title: "Addiction Kitchen: A Serious Game About Addictive Design",
        cardTitle: "Addiction Kitchen",
        cardSummary: "A browser game where you cook the most addictive app you can, then taste it yourself.",
        description: "A serious game about the design tricks that keep people in apps and games. You build a hook loop from ten real mechanics for a demanding boss, watch what it does to a tester's day, play your own creation for a minute, and then learn to spot the same tricks on your own phone.",
        image: "images/addiction-kitchen/kitchen.png",
        techStack: ["Serious Games", "Persuasive Design", "Dark Patterns", "JavaScript", "HTML / CSS", "Digital Well-being"],
        dimensions: ["hci"],
        links: {
            live: "https://birkancelik18.github.io/addiction-kitchen/",
            github: "https://github.com/birkancelik18/addiction-kitchen"
        },
        date: "2026",
        details: {
            overview: "Addiction Kitchen grew out of a literature review on addictive design for the E-health Methods and Applications course at Politecnico di Milano. Instead of warning players about manipulative design, it puts them in the designer's chair: the boss of DopaMine Studios wants a Hook-Score of E, and the player gets there by combining notifications, streaks, likes, mystery boxes, near misses, endless play and paid shortcuts. The game then turns around. The player tastes their own recipe, reads a nutrition-style label of what it would do to a tester, sees which tricks the kitchen used on them, and practises spotting the tricks in made-up apps. Every claim in the game was checked against peer-reviewed research, and the articles below explain what held up, what is extrapolated and what remains untested.",
            problem: "Gaming disorder is rare, but the design techniques that stretch play and spending are common and well documented. Knowing that such techniques exist does not protect people from them, and most awareness material either blames the player or lists tricks without letting anyone feel them work.",
            solution: "A short browser game built on the inoculation idea: play the manipulator, then get feedback. One trick changes exactly one thing in a phone preview, so cause and effect stay visible. Testers push back when a recipe is too pushy or too expensive, a five-colour label summarises the result, and the session ends with recognition practice and one concrete action.",
            methodology: [
                "Ran a targeted review of the peer-reviewed evidence on addictive design, vulnerable groups and prevention, checking each source at least at abstract level.",
                "Rewrote every in-game claim to match what the studies support, and marked what is contested, extrapolated or untested.",
                "Designed the play loop around inoculation research: role reversal, a taste test, a label, feedback exercises and a debrief.",
                "Kept chest and spin odds low and the exposure short, because generous practice gambling encourages real gambling.",
                "Wrote an exhaustive self-check that plays all 1,024 recipes, and a study mode that records a quiz before and after play."
            ],
            results: [
                "A complete, playable game that runs from a single HTML page, open source under the MIT licence.",
                "Ten tricks, four testers and eight recognition screens, each tied to a published finding or labelled as an extrapolation.",
                "Not yet evaluated with players: the study mode is built, the study is not run. Similar interventions show small, short-lived effects, and a fair test needs about 400 players per arm."
            ],
            gallery: [
                { src: "images/addiction-kitchen/intro.png", caption: "Four testers, each vulnerable to different tricks." },
                { src: "images/addiction-kitchen/kitchen.png", caption: "The kitchen: pantry and pot on the left, a live phone preview, and the tester's day and brain on the right." },
                { src: "images/addiction-kitchen/taste.png", caption: "The taste test: one minute inside the game you cooked." },
                { src: "images/addiction-kitchen/results.jpg", caption: "The label: grade, the tester's day, what the kitchen did to you, and antidotes." },
                { src: "images/addiction-kitchen/spot.png", caption: "Spot the trick: recognition practice with feedback." }
            ],
            subpages: [
                {
                    id: "why-a-serious-game",
                    title: "Why I put the player in charge of the tricks",
                    image: "images/addiction-kitchen/intro.png",
                    content: "You build a game that's hard to quit. Then you <a href=\"https://birkancelik18.github.io/addiction-kitchen/\" target=\"_blank\" rel=\"noopener noreferrer\">play it yourself</a> for a minute. I borrowed that role reversal from <a href=\"https://doi.org/10.5334/joc.91\" target=\"_blank\" rel=\"noopener noreferrer\">research on spotting misinformation</a>. Whether players then spot tricks in other apps is untested."
                },
                {
                    id: "evidence-behind-each-trick",
                    title: "The research behind ten game ingredients",
                    image: "images/addiction-kitchen/kitchen.png",
                    content: "I set the scores. Spending in this game is simulated. <a href=\"https://doi.org/10.1126/science.1077349\" target=\"_blank\" rel=\"noopener noreferrer\">Mystery Box</a> makes you wait for a reward, <a href=\"https://doi.org/10.1111/j.1360-0443.2010.03050.x\" target=\"_blank\" rel=\"noopener noreferrer\">Sugar Rush</a> celebrates a loss, <a href=\"https://doi.org/10.1509/jmkr.43.1.39\" target=\"_blank\" rel=\"noopener noreferrer\">Snack Size</a> puts a goal within reach and <a href=\"https://doi.org/10.1016/j.neuron.2008.12.031\" target=\"_blank\" rel=\"noopener noreferrer\">Almost Jackpot</a> invites another try.\n\n<a href=\"https://doi.org/10.1177/0956797616645673\" target=\"_blank\" rel=\"noopener noreferrer\">Heart Rain</a> shows likes, <a href=\"https://doi.org/10.1093/jcr/ucac029\" target=\"_blank\" rel=\"noopener noreferrer\">Daily Streak</a> gives you a streak to protect and <a href=\"https://doi.org/10.1016/j.chb.2021.106839\" target=\"_blank\" rel=\"noopener noreferrer\">Last Seen</a> plays on missing out.\n\n<a href=\"https://doi.org/10.1145/2858036.2858359\" target=\"_blank\" rel=\"noopener noreferrer\">Ping!</a> interrupts you, <a href=\"https://doi.org/10.1145/3173574.3173828\" target=\"_blank\" rel=\"noopener noreferrer\">Bottomless Bowl</a> autoplays the next item and <a href=\"https://doi.org/10.1007/s10551-021-04970-6\" target=\"_blank\" rel=\"noopener noreferrer\">Pay to Skip</a> charges you to avoid waiting."
                },
                {
                    id: "design-decisions",
                    title: "Why the taste test lasts one minute",
                    image: "images/addiction-kitchen/results.jpg",
                    content: "I wanted players to feel the pull of a mystery chest without spending the whole session opening them. People who practised with inflated payouts later bet more in <a href=\"https://doi.org/10.1007/s10899-014-9479-9\" target=\"_blank\" rel=\"noopener noreferrer\">an experiment</a>. I capped the taste test at one minute and put the debrief next. I haven't tested whether that helps."
                },
                {
                    id: "limits-and-evaluation",
                    title: "Did the kitchen teach anyone to spot a trick?",
                    image: "images/addiction-kitchen/spot.png",
                    content: "All eight practice screens contain a trick. Even a perfect score leaves me wondering whether that player would trust an ordinary screen. I haven't tested the game with players yet. I'd mix ordinary screens into the next test and see which ones they leave alone. The <a href=\"https://github.com/birkancelik18/addiction-kitchen\" target=\"_blank\" rel=\"noopener noreferrer\">study code</a> is public."
                }
            ]
        }
    }
];

// ============================================
// EXPERIENCE / TIMELINE
// ============================================
// Minimal "highlight reel": one line per role. `sort` (YYYYMM start) drives the
// newest-first order; `period` is the short label shown on the right.
const experienceData = [
    { id: 1, sort: 202502, period: "2025 — Now", title: "M.Sc. Computer Science & Engineering", organization: "Politecnico di Milano", type: "education" },
    { id: 2, sort: 202401, period: "2024 — 25",  title: "Applied AI Engineer",                  organization: "Novus",                  type: "work" },
    { id: 3, sort: 202309, period: "2023",       title: "Research Intern",                      organization: "University of Essex · BCI Lab", type: "work" },
    { id: 4, sort: 202305, period: "2023",       title: "Machine Learning Fellow",              organization: "Google ML Bootcamp",     type: "work" },
    { id: 5, sort: 202206, period: "2022",       title: "Robotics & Autonomous Driving Intern", organization: "Delivers.AI",            type: "work" },
    { id: 7, sort: 202101, period: "2021",       title: "STAR Research Intern",                 organization: "TÜBİTAK",                type: "work" },
    { id: 6, sort: 201811, period: "2018 — 24",  title: "Undergraduate Researcher",             organization: "Koç University · IUI Lab", type: "work" },
    { id: 8, sort: 201909, period: "2019 — 24",  title: "B.Sc. Electrical & Computer Engineering", organization: "Koç University",      type: "education" }
];

// ============================================
// CONTACT INFORMATION
// ============================================
const contactData = {
    email: "birkancelik18@hotmail.com",
    alternateEmail: "birkan.celik@mail.polimi.it",
    phone: "",
    location: "Milano, Italy",
    socialLinks: {
        github: "https://github.com/birkancelik18",
        linkedin: "", // Add your LinkedIn if available
        twitter: "" // Optional
    }
};

