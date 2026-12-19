/**
 * ====================================================================================================
 * QureSight — Multilingual Dictionary (English, Telugu, Hindi)
 * ====================================================================================================
 * Instant 0ms translations for core navigation, 8 clinical screening suites,
 * input validation messages, reports, and verdicts.
 * ====================================================================================================
 */

export type SupportedLanguage = "en" | "te" | "hi";

export interface LanguageOption {
  code: SupportedLanguage;
  label: string;
  nativeLabel: string;
  shortLabel: string;
}

export const PRIMARY_LANGUAGES: LanguageOption[] = [
  { code: "en", label: "English", nativeLabel: "English", shortLabel: "EN" },
  { code: "te", label: "Telugu", nativeLabel: "తెలుగు", shortLabel: "తెలుగు" },
  { code: "hi", label: "Hindi", nativeLabel: "हिन्दी", shortLabel: "हिन्दी" },
];

export const SPEECH_LOCALES: Record<SupportedLanguage, string> = {
  en: "en-IN",
  te: "te-IN",
  hi: "hi-IN",
};

export function getSpeechLocale(lang: SupportedLanguage): string {
  return SPEECH_LOCALES[lang] || "en-IN";
}

export const AI_SUMMARY_LANGUAGES = [
  { code: "en", name: "English", flag: "🌐" },
  { code: "te", name: "Telugu (తెలుగు)", flag: "🇮🇳" },
  { code: "hi", name: "Hindi (हिन्दी)", flag: "🇮🇳" },
  { code: "es", name: "Spanish (Español)", flag: "🇪🇸" },
  { code: "fr", name: "French (Français)", flag: "🇫🇷" },
  { code: "de", name: "German (Deutsch)", flag: "🇩🇪" },
  { code: "ja", name: "Japanese (日本語)", flag: "🇯🇵" },
  { code: "ar", name: "Arabic (العربية)", flag: "🇸🇦" },
];

export const INSTANT_TRANSLATIONS: Record<"te" | "hi", Record<string, string>> = {
  te: {
    // Brand & Navigation
    "Clinical Intelligence Suite": "క్లినికల్ ఇంటెలిజెన్స్ సూట్",
    "Clinical Core": "క్లినికల్ కోర్",
    "Clinical Workstation": "క్లినికల్ వర్క్‌స్టేషన్",
    "Patient Intake Hub": "రోగి నమోదు కేంద్రం",
    "Patient Case History": "రోగి కేసు చరిత్ర",
    "Intelligence & Compute": "ఇంటెలిజెన్స్ & కంప్యూట్",
    "Clinical Analytics": "క్లినికల్ విశ్లేషణలు",
    "Clinical Insights": "క్లినికల్ అంతర్దృష్టులు",
    "Evidence Matrix": "ఆధారాల పట్టిక",
    "Benchmarks": "బెంచ్‌మార్క్‌లు",
    "Hardware": "హార్డ్‌వేర్",
    "Quantum Lab": "క్వాంటం ల్యాబ్",
    "Observatory": "అబ్జర్వేటరీ",
    "Model Arena": "మోడల్ అరీనా",
    "Notifications": "నోటిఫికేషన్‌లు",
    "Settings": "సెట్టింగ్‌లు",
    "Account": "ఖాతా",
    "Sign In": "సైన్ ఇన్",
    "Sign Up": "సైన్ అప్",
    "Sign Out": "సైన్ అవుట్",
    "Welcome Back": "తిరిగి స్వాగతం",
    "Quantum Simulator": "క్వాంటం సిమ్యులేటర్",
    "Active": "యాక్టివ్",
    "Locked": "లాక్ చేయబడింది",
    "Back to Screening Terminals": "స్క్రీనింగ్ టెర్మినల్స్‌కు తిరిగి వెళ్ళండి",
    "Back to Screening Studio": "స్క్రీనింగ్ స్టూడియోకు తిరిగి వెళ్ళండి",

    // Suites & Intake
    "Breast Cytopathology Biopsy Studio": "రొమ్ము కణజాల బయాప్సీ స్టూడియో",
    "12-Lead Electrocardiogram (ECG)": "12-లీడ్ ఎలక్ట్రోకార్డియోగ్రామ్ (ECG)",
    "Cardiovascular Hemodynamics (CAD)": "హృదయ రక్తప్రసరణ (CAD)",
    "Hepatic Functional Panel": "కాలేయ పనితీరు పరీక్ష",
    "Nephrology & Renal Function": "మూత్రపిండాల పనితీరు విభాగం",
    "Chronic Kidney Disease (CKD) Studio": "దీర్ఘకాలిక మూత్రపిండ వ్యాధి (CKD) స్టూడియో",
    "Thoracic Radiograph (CXR)": "ఛాతీ ఎక్స్-రే (CXR)",
    "Hepatitis C Staging & Fibrosis": "హెపటైటిస్ సి & ఫైబ్రోసిస్ నిర్ధారణ",
    "Cognitive Profile & Neurological Studio": "మెదడు & నాడీ సంబంధిత స్టూడియో",

    // Forms & Actions
    "Single Patient": "ఒకే రోగి",
    "Batch Screening": "బ్యాచ్ స్క్రీనింగ్",
    "Patient Information & Intake Details": "రోగి సమాచారం & నమోదు వివరాలు",
    "Patient Clinical Intake Profile": "రోగి క్లినికల్ ప్రొఫైల్",
    "Patient Full Name": "రోగి పూర్తి పేరు",
    "Patient ID": "రోగి ID",
    "Patient ID / MRN": "రోగి ID / MRN",
    "Age (Years)": "వయస్సు (సంవత్సరాలు)",
    "Gender": "లింగం",
    "Female": "స్త్రీ",
    "Male": "పురుషుడు",
    "Cell Measurements": "కణాల కొలతలు",
    "Upload Report": "రిపోర్ట్ అప్‌లోడ్",
    "Upload Lab Report": "ల్యాబ్ రిపోర్ట్ అప్‌లోడ్",
    "Auto-fill from Lab Report (.PDF, .CSV, .JSON)": "ల్యాబ్ రిపోర్ట్ నుండి ఆటో-ఫిల్ (.PDF, .CSV, .JSON)",
    "Reset": "రీసెట్",
    "Run Inference": "పరీక్ష ప్రారంభించండి",
    "Evaluate Renal Panel": "మూత్రపిండ పరీక్ష విశ్లేషించండి",
    "Start New Patient Screening": "కొత్త రోగి స్క్రీనింగ్ ప్రారంభించండి",
    "Start New": "కొత్తది ప్రారంభించండి",
    "Translate": "అనువదించు",
    "Cancel": "రద్దు చేయి",
    "Apply to Screening Form": "స్క్రీనింగ్ ఫారమ్‌కు వర్తింపజేయి",

    // Results, Explainability & Reports
    "Dual-Engine Comparison": "ద్వంద్వ ఇంజిన్ పోలిక",
    "Classical Baseline Ensemble": "క్లాసికల్ బేస్‌లైన్ మోడల్",
    "Classical Baseline": "క్లాసికల్ బేస్‌లైన్",
    "Quantum Model (8-Qubit VQC)": "క్వాంటం మోడల్ (8-క్యూబిట్ VQC)",
    "Quantum VQC (4-Qubit)": "క్వాంటం VQC (4-క్యూబిట్)",
    "Top Contributing Features & Biomarker Drivers": "ప్రధాన కారక లక్షణాలు & బయోమార్కర్లు",
    "Biomarker Risk Drivers & Attributions": "బయోమార్కర్ ప్రమాద కారకాలు",
    "Download 1-Page Clinician Report (.pdf)": "1-పేజీ వైద్యుని రిపోర్ట్ డౌన్‌లోడ్ (.pdf)",
    "1-Page Clinician Report (.pdf)": "1-పేజీ వైద్యుని రిపోర్ట్ (.pdf)",
    "View Comprehensive Diagnostic Dossier & Explainability": "పూర్తి డయాగ్నస్టిక్ రిపోర్ట్ & వివరణ చూడండి",
    "Clinical Recommendation:": "వైద్యుల సిఫార్సు:",
    "Recommended Clinical Follow-Up": "తదుపరి వైద్య సలహా",
    "Input Validation Rejected": "ఇన్‌పుట్ చెల్లుబాటు తిరస్కరించబడింది",
    "Risk Score": "రిస్క్ స్కోర్",
    "Estimated GFR (CKD-EPI 2021)": "అంచనా వేసిన GFR (CKD-EPI 2021)",
    "Consensus": "సమ్మతి",
    "Concordant": "ఏకీభవించింది",
    "Discordant": "భిన్నాభిప్రాయం",

    // Outcomes
    "Benign": "సాధారణ (బినైన్)",
    "Malignant": "క్యాన్సర్ ప్రమాదం (మాలిగ్నెంట్)",
    "Normal Kidney Function": "సాధారణ మూత్రపిండ పనితీరు",
    "Chronic Kidney Disease Likely": "దీర్ఘకాలిక మూత్రపిండ వ్యాధి అవకాశం ఉంది",
    "Normal": "సాధారణం",
    "Myocardial Infarction": "గుండెపోటు (మయోకార్డియల్ ఇన్ఫార్క్షన్)",
    "History of MI": "గత గుండెపోటు చరిత్ర",
    "Abnormal Heartbeat": "అసాధారణ గుండె స్పందన",
    "Normal / Low Risk": "సాధారణ / తక్కువ ప్రమాదం",
    "Abnormal / High Risk": "అసాధారణ / అధిక ప్రమాదం",
    "LOW RISK": "తక్కువ ప్రమాదం",
    "MODERATE RISK": "మధ్యస్థ ప్రమాదం",
    "HIGH RISK": "అధిక ప్రమాదం",
    "CRITICAL RISK": "తీవ్ర ప్రమాదం",
    "BORDERLINE": "సరిహద్దు స్థాయి",

    // Biomarker Names
    "Cell Size (Radius)": "కణ పరిమాణం (వ్యాసార్థం)",
    "Surface Texture": "ఉపరితల ఆకృతి",
    "Cell Perimeter": "కణ చుట్టుకొలత",
    "Nuclear Area": "కణ కేంద్రక వైశాల్యం",
    "Border Smoothness": "అంచు మృదుత్వం",
    "Compactness": "సాంద్రత (కాంపాక్ట్‌నెస్)",
    "Indentation Depth": "లోతు గీతలు (కాంకేవిటీ)",
    "Indentation Count": "గీతల సంఖ్య",
    "Serum Creatinine": "సీరం క్రియాటినిన్",
    "Albuminuria": "అల్బుమినూరియా",
    "Blood Urea Nitrogen": "బ్లడ్ యూరియా నైట్రోజన్",
    "Hemoglobin": "హీమోగ్లోబిన్",
    "Systolic BP": "సిస్టోలిక్ బిపి",
    "Platform Language": "ప్లాట్‌ఫారమ్ భాష",

    // R5: Onboarding (5 short steps)
    "Quick Start Guide": "త్వరిత ప్రారంభ మార్గదర్శి",
    "Replay Guide": "మార్గదర్శిని మళ్ళీ చూడండి",
    "Skip": "దాటవేయి",
    "Next": "తదుపరి",
    "Back": "వెనుకకు",
    "Finish": "పూర్తి",
    "Step": "దశ",
    "of": "లో",
    "Choose Your Language": "మీ భాషను ఎంచుకోండి",
    "Switch between English, Telugu, and Hindi at any time from the top bar. Your choice is saved automatically.": "పై బార్ నుండి ఎప్పుడైనా ఇంగ్లీష్, తెలుగు లేదా హిందీలోకి మార్చవచ్చు. మీ ఎంపిక స్వయంచాలకంగా సేవ్ అవుతుంది.",
    "Open a Screening Studio": "స్క్రీనింగ్ స్టూడియోను తెరవండి",
    "Visit the Patient Intake Hub to pick a validated clinical screening terminal such as Breast Cytology, CAD, CKD, or Liver Panel.": "రొమ్ము సైటాలజీ, గుండె (CAD), మూత్రపిండ (CKD), లేదా కాలేయ పరీక్షల కోసం రోగి నమోదు కేంద్రాన్ని తెరవండి.",
    "Enter or Upload Lab Data": "ల్యాబ్ డేటాను నమోదు చేయండి లేదా అప్‌లోడ్ చేయండి",
    "Fill in patient biomarkers manually or upload a PDF, CSV, or JSON report to auto-fill values for screening.": "రోగి బయోమార్కర్లను మాన్యువల్‌గా నమోదు చేయండి లేదా PDF, CSV, JSON రిపోర్ట్ అప్‌లోడ్ చేసి ఆటో-ఫిల్ చేయండి.",
    "Review Risk & Alerts": "ప్రమాదం & హెచ్చరికలను పరిశీలించండి",
    "Compare classical and quantum model results with clear severity icons, text labels, and contributing biomarkers.": "స్పష్టమైన ఐకాన్‌లు, టెక్స్ట్ లేబుల్‌లు మరియు ప్రధాన బయోమార్కర్లతో క్లాసికల్ & క్వాంటం ఫలితాలను పోల్చి చూడండి.",
    "Listen Safely & Export": "సురక్షితంగా వినండి & రిపోర్ట్ డౌన్‌లోడ్ చేయండి",
    "Use the voice button to hear a non-sensitive status cue in your language, or export a 1-page clinician PDF report.": "మీ భాషలో సురక్షిత స్థితి సందేశాన్ని వినడానికి వాయిస్ బటన్‌ను ఉపయోగించండి లేదా 1-పేజీ వైద్యుని PDF రిపోర్ట్ డౌన్‌లోడ్ చేయండి.",
    "Start Screening": "స్క్రీనింగ్ ప్రారంభించండి",
    "Close guide": "మార్గదర్శిని మూసివేయండి",

    // R5: Alert Severities & Notifications
    "SUCCESS": "విజయం",
    "WARNING": "హెచ్చరిక",
    "ERROR": "లోపం",
    "INFO": "సమాచారం",
    "QUANTUM": "క్వాంటం",
    "HIGH": "అధికం",
    "MODERATE": "మధ్యస్థం",
    "LOW": "తక్కువ",
    "CRITICAL": "తీవ్రం",
    "Dismiss alert": "హెచ్చరికను మూసివేయండి",
    "No unread notifications": "చదవని నోటిఫికేషన్‌లు లేవు",
    "You are all caught up. Patient reports will appear here.": "మీరు అన్నీ చూశారు. రోగి రిపోర్ట్‌లు ఇక్కడ కనిపిస్తాయి.",
    "Mark all read": "అన్నీ చదివినట్లు గుర్తించు",
    "All Read": "అన్నీ చదివారు",
    "View all": "అన్నీ చూడండి",
    "Open Notification Center": "నోటిఫికేషన్ కేంద్రాన్ని తెరవండి",
    "Loading...": "లోడ్ అవుతోంది...",
    "No records found": "రికార్డులు కనుగొనబడలేదు",
    "Something went wrong. Please try again.": "ఏదో లోపం జరిగింది. దయచేసి మళ్ళీ ప్రయత్నించండి.",
    "Retry": "మళ్ళీ ప్రయత్నించండి",
    "View Details": "వివరాలు చూడండి",

    // R5: Voice & Audio Controls
    "Voice Status Readout": "వాయిస్ స్థితి సందేశం",
    "Speak Status": "స్థితిని వినిపించు",
    "Stop Speech": "ఆపండి",
    "Speaking...": "మాట్లాడుతోంది...",
    "Mute Audio": "ఆడియో మ్యూట్ చేయి",
    "Unmute Audio": "ఆడియో ఆన్ చేయి",
    "Audio Volume": "ఆడియో వాల్యూమ్",
    "Audio Cue": "ఆడియో సూచన",
    "Include clinical details (patient-sensitive)": "వైద్య వివరాలను కూడా చదువు (సున్నితమైన సమాచారం)",
    "By default, only a non-sensitive severity status is spoken. Patient names and lab values are never read aloud automatically.": "డిఫాల్ట్‌గా సురక్షిత స్థితి సందేశం మాత్రమే వినిపిస్తుంది. రోగి పేర్లు మరియు ల్యాబ్ విలువలు ఆటోమేటిక్‌గా చదవబడవు.",
    "Speech playback is not supported in this browser. Showing text announcement instead.": "ఈ బ్రౌజర్‌లో వాయిస్ ప్లేబ్యాక్ అందుబాటులో లేదు. బదులుగా టెక్స్ట్ సందేశం చూపబడుతోంది.",
    "Requested voice is unavailable on this device. Falling back to available voice or text announcement.": "ఎంచుకున్న భాష వాయిస్ ఈ పరికరంలో అందుబాటులో లేదు. అందుబాటులో ఉన్న వాయిస్ లేదా టెక్స్ట్ సందేశం ఉపయోగించబడుతోంది.",
    "Screening complete. Please review the result on screen.": "స్క్రీనింగ్ పూర్తయింది. దయచేసి స్క్రీన్‌పై ఫలితాన్ని పరిశీలించండి.",
    "High risk status detected. Please review the clinical alert immediately.": "అధిక ప్రమాద స్థితి గుర్తించబడింది. దయచేసి వెంటనే వైద్య హెచ్చరికను పరిశీలించండి.",
    "Critical alert detected. Immediate clinician review is recommended.": "తీవ్రమైన హెచ్చరిక గుర్తించబడింది. తక్షణ వైద్య సమీక్ష సిఫార్సు చేయబడింది.",
    "Low risk status detected. Review the summary on screen.": "తక్కువ ప్రమాద స్థితి గుర్తించబడింది. స్క్రీన్‌పై సారాంశాన్ని పరిశీలించండి.",
    "Borderline or moderate status detected. Follow-up review is advised.": "మధ్యస్థ లేదా సరిహద్దు స్థితి గుర్తించబడింది. తదుపరి సమీక్ష సూచించబడింది.",

    // R5: Accessibility & Navigation
    "Skip to main content": "ప్రధాన కంటెంట్‌కు వెళ్ళండి",
    "Toggle navigation sidebar": "నావిగేషన్ మెనూను తెరవండి లేదా మూసివేయండి",
    "Switch language": "భాషను మార్చండి",
    "User Account Settings": "వినియోగదారు ఖాతా సెట్టింగ్‌లు",
    "Model Benchmarks": "మోడల్ బెంచ్‌మార్క్‌లు",
    "Performance Tracking": "పనితీరు ట్రాకింగ్",
    "Dataset Explorer": "డేటాసెట్ ఎక్స్‌ప్లోరర్",
    "Compute & Hardware": "కంప్యూట్ & హార్డ్‌వేర్",
    "Open Screening Hub": "స్క్రీనింగ్ హబ్ తెరవండి",
    "Search by ID, name, or prediction...": "ID, పేరు లేదా ఫలితం ద్వారా వెతకండి...",
    "All Risk": "అన్ని ప్రమాదాలు",
    "All Consensus": "అన్ని సమ్మతులు",
    "Action": "చర్య",
    "High Risk": "అధిక ప్రమాదం",
    "Low Risk": "తక్కువ ప్రమాదం",
    "Borderline": "సరిహద్దు స్థాయి",
    "Error": "లోపం",
    "No data available": "డేటా అందుబాటులో లేదు",
    "Close": "మూసివేయి",
    "Save": "సేవ్ చేయి",
    "Confirm": "నిర్ధారించు",
    "Help": "సహాయం",
  },
  hi: {
    // Brand & Navigation
    "Clinical Intelligence Suite": "क्लिनिकल इंटेलिजेंस सूट",
    "Clinical Core": "क्लिनिकल कोर",
    "Clinical Workstation": "क्लिनिकल वर्कस्टेशन",
    "Patient Intake Hub": "मरीज़ पंजीकरण केंद्र",
    "Patient Case History": "मरीज़ केस इतिहास",
    "Intelligence & Compute": "इंटेलिजेंस और कंप्यूट",
    "Clinical Analytics": "क्लिनिकल एनालिटिक्स",
    "Clinical Insights": "क्लिनिकल अंतर्दृष्टि",
    "Evidence Matrix": "साक्ष्य तालिका",
    "Benchmarks": "बेंचमार्क",
    "Hardware": "हार्डवेयर",
    "Quantum Lab": "क्वांटम लैब",
    "Observatory": "ऑब्जर्वेटरी",
    "Model Arena": "मॉडल एरिना",
    "Notifications": "सूचनाएं",
    "Settings": "सेटिंग्स",
    "Account": "खाता",
    "Sign In": "साइन इन करें",
    "Sign Up": "साइन अप करें",
    "Sign Out": "साइन आउट",
    "Welcome Back": "वापसी पर स्वागत है",
    "Quantum Simulator": "क्वांटम सिम्युलेटर",
    "Active": "सक्रिय",
    "Locked": "लॉक किया गया",
    "Back to Screening Terminals": "स्क्रीनिंग टर्मिनल पर वापस जाएं",
    "Back to Screening Studio": "स्क्रीनिंग स्टूडियो पर वापस जाएं",

    // Suites & Intake
    "Breast Cytopathology Biopsy Studio": "स्तन कोशिका बायोप्सी स्टूडियो",
    "12-Lead Electrocardiogram (ECG)": "12-लीड इलेक्ट्रोकार्डियोग्राम (ECG)",
    "Cardiovascular Hemodynamics (CAD)": "हृदय रक्तसंचार जांच (CAD)",
    "Hepatic Functional Panel": "लिवर कार्यप्रणाली जांच",
    "Nephrology & Renal Function": "नेफ्रोलॉजी एवं किडनी जांच",
    "Chronic Kidney Disease (CKD) Studio": "क्रोनिक किडनी रोग (CKD) स्टूडियो",
    "Thoracic Radiograph (CXR)": "छाती का एक्स-रे (CXR)",
    "Hepatitis C Staging & Fibrosis": "हेपेटाइटिस सी और फाइब्रोसिस जांच",
    "Cognitive Profile & Neurological Studio": "मस्तिष्क एवं न्यूरोलॉजिकल स्टूडियो",

    // Forms & Actions
    "Single Patient": "एकल मरीज़",
    "Batch Screening": "बैच स्क्रीनिंग",
    "Patient Information & Intake Details": "मरीज़ की जानकारी और विवरण",
    "Patient Clinical Intake Profile": "मरीज़ का क्लिनिकल विवरण",
    "Patient Full Name": "मरीज़ का पूरा नाम",
    "Patient ID": "मरीज़ ID",
    "Patient ID / MRN": "मरीज़ ID / MRN",
    "Age (Years)": "आयु (वर्ष)",
    "Gender": "लिंग",
    "Female": "महिला",
    "Male": "पुरुष",
    "Cell Measurements": "कोशिका माप",
    "Upload Report": "रिपोर्ट अपलोड करें",
    "Upload Lab Report": "लैब रिपोर्ट अपलोड करें",
    "Auto-fill from Lab Report (.PDF, .CSV, .JSON)": "लैब रिपोर्ट से स्वतः भरें (.PDF, .CSV, .JSON)",
    "Reset": "रीसेट करें",
    "Run Inference": "जांच चलाएं",
    "Evaluate Renal Panel": "किडनी पैनल का विश्लेषण करें",
    "Start New Patient Screening": "नए मरीज़ की जांच शुरू करें",
    "Start New": "नया शुरू करें",
    "Translate": "अनुवाद करें",
    "Cancel": "रद्द करें",
    "Apply to Screening Form": "जांच फ़ॉर्म में लागू करें",

    // Results, Explainability & Reports
    "Dual-Engine Comparison": "डुअल-इंजन तुलना",
    "Classical Baseline Ensemble": "क्लासिकल बेसलाइन मॉडल",
    "Classical Baseline": "क्लासिकल बेसलाइन",
    "Quantum Model (8-Qubit VQC)": "क्वांटम मॉडल (8-क्यूबिट VQC)",
    "Quantum VQC (4-Qubit)": "क्वांटम VQC (4-क्यूबिट)",
    "Top Contributing Features & Biomarker Drivers": "प्रमुख योगदानकर्ता लक्षण एवं बायोमार्कर",
    "Biomarker Risk Drivers & Attributions": "बायोमार्कर जोखिम कारण",
    "Download 1-Page Clinician Report (.pdf)": "1-पेज क्लिनिशियन रिपोर्ट डाउनलोड करें (.pdf)",
    "1-Page Clinician Report (.pdf)": "1-पेज क्लिनिशियन रिपोर्ट (.pdf)",
    "View Comprehensive Diagnostic Dossier & Explainability": "संपूर्ण डायग्नोस्टिक रिपोर्ट और व्याख्या देखें",
    "Clinical Recommendation:": "चिकित्सीय सलाह:",
    "Recommended Clinical Follow-Up": "अनुशंसित चिकित्सीय जांच",
    "Input Validation Rejected": "इनपुट मान अमान्य (अस्वीकृत)",
    "Risk Score": "जोखिम स्कोर",
    "Estimated GFR (CKD-EPI 2021)": "अनुमानित GFR (CKD-EPI 2021)",
    "Consensus": "सहमति",
    "Concordant": "सहमति (समान)",
    "Discordant": "असहमति (भिन्न)",

    // Outcomes
    "Benign": "सामान्य (बिनाइन)",
    "Malignant": "घातक / कैंसर संदेह (मैलिग्नेंट)",
    "Normal Kidney Function": "सामान्य किडनी कार्यप्रणाली",
    "Chronic Kidney Disease Likely": "क्रोनिक किडनी रोग की संभावना",
    "Normal": "सामान्य",
    "Myocardial Infarction": "हार्ट अटैक (मायोकार्डियल इन्फार्क्शन)",
    "History of MI": "पूर्व हार्ट अटैक का इतिहास",
    "Abnormal Heartbeat": "असामान्य हृदय गति",
    "Normal / Low Risk": "सामान्य / कम जोखिम",
    "Abnormal / High Risk": "असामान्य / उच्च जोखिम",
    "LOW RISK": "कम जोखिम",
    "MODERATE RISK": "मध्यम जोखिम",
    "HIGH RISK": "उच्च जोखिम",
    "CRITICAL RISK": "गंभीर जोखिम",
    "BORDERLINE": "सीमा रेखा (बॉर्डरलाइन)",

    // Biomarker Names
    "Cell Size (Radius)": "कोशिका आकार (त्रिज्या)",
    "Surface Texture": "सतह की बनावट",
    "Cell Perimeter": "कोशिका परिधि",
    "Nuclear Area": "केंद्रक क्षेत्रफल",
    "Border Smoothness": "किनारे की चिकनाई",
    "Compactness": "सघनता",
    "Indentation Depth": "कटाव की गहराई",
    "Indentation Count": "कटाव की संख्या",
    "Serum Creatinine": "सीरम क्रिएटिनिन",
    "Albuminuria": "एल्ब्यूमिन्यूरिया",
    "Blood Urea Nitrogen": "ब्लड यूरिया नाइट्रोजन",
    "Hemoglobin": "हीमोग्लोबिन",
    "Systolic BP": "सिस्टोलिक बीपी",
    "Platform Language": "प्लेटफ़ॉर्म भाषा",

    // R5: Onboarding (5 short steps)
    "Quick Start Guide": "त्वरित प्रारंभ मार्गदर्शिका",
    "Replay Guide": "गाइड फिर से देखें",
    "Skip": "छोड़ें",
    "Next": "आगे",
    "Back": "पीछे",
    "Finish": "समाप्त",
    "Step": "चरण",
    "of": "में से",
    "Choose Your Language": "अपनी भाषा चुनें",
    "Switch between English, Telugu, and Hindi at any time from the top bar. Your choice is saved automatically.": "शीर्ष बार से कभी भी अंग्रेज़ी, तेलुगु या हिंदी में बदलें। आपकी पसंद अपने-आप सहेजी जाती है।",
    "Open a Screening Studio": "स्क्रीनिंग स्टूडियो खोलें",
    "Visit the Patient Intake Hub to pick a validated clinical screening terminal such as Breast Cytology, CAD, CKD, or Liver Panel.": "स्तन साइटोलॉजी, हृदय (CAD), किडनी (CKD) या लिवर जांच चुनने के लिए मरीज़ पंजीकरण केंद्र खोलें।",
    "Enter or Upload Lab Data": "लैब डेटा दर्ज करें या अपलोड करें",
    "Fill in patient biomarkers manually or upload a PDF, CSV, or JSON report to auto-fill values for screening.": "मरीज़ के बायोमार्कर स्वयं भरें या जांच हेतु स्वतः भरने के लिए PDF, CSV या JSON रिपोर्ट अपलोड करें।",
    "Review Risk & Alerts": "जोखिम और अलर्ट की समीक्षा करें",
    "Compare classical and quantum model results with clear severity icons, text labels, and contributing biomarkers.": "स्पष्ट आइकन, टेक्स्ट लेबल और प्रमुख बायोमार्कर के साथ क्लासिकल और क्वांटम मॉडल परिणामों की तुलना करें।",
    "Listen Safely & Export": "सुरक्षित सुनें और रिपोर्ट निर्यात करें",
    "Use the voice button to hear a non-sensitive status cue in your language, or export a 1-page clinician PDF report.": "अपनी भाषा में गैर-संवेदनशील स्थिति संदेश सुनने के लिए वॉइस बटन का उपयोग करें या 1-पेज PDF रिपोर्ट डाउनलोड करें।",
    "Start Screening": "स्क्रीनिंग शुरू करें",
    "Close guide": "गाइड बंद करें",

    // R5: Alert Severities & Notifications
    "SUCCESS": "सफल",
    "WARNING": "चेतावनी",
    "ERROR": "त्रुटि",
    "INFO": "सूचना",
    "QUANTUM": "क्वांटम",
    "HIGH": "उच्च",
    "MODERATE": "मध्यम",
    "LOW": "कम",
    "CRITICAL": "गंभीर",
    "Dismiss alert": "अलर्ट बंद करें",
    "No unread notifications": "कोई अपठित सूचना नहीं",
    "You are all caught up. Patient reports will appear here.": "आपने सभी सूचनाएं देख ली हैं। मरीज़ की रिपोर्ट यहाँ दिखाई देंगी।",
    "Mark all read": "सभी पढ़ा हुआ चिह्नित करें",
    "All Read": "सभी पढ़े गए",
    "View all": "सभी देखें",
    "Open Notification Center": "सूचना केंद्र खोलें",
    "Loading...": "लोड हो रहा है...",
    "No records found": "कोई रिकॉर्ड नहीं मिला",
    "Something went wrong. Please try again.": "कुछ गलत हो गया। कृपया पुनः प्रयास करें।",
    "Retry": "पुनः प्रयास करें",
    "View Details": "विवरण देखें",

    // R5: Voice & Audio Controls
    "Voice Status Readout": "वॉइस स्थिति संदेश",
    "Speak Status": "स्थिति सुनाएं",
    "Stop Speech": "रोकें",
    "Speaking...": "बोल रहा है...",
    "Mute Audio": "ऑडियो म्यूट करें",
    "Unmute Audio": "ऑडियो चालू करें",
    "Audio Volume": "ऑडियो वॉल्यूम",
    "Audio Cue": "ऑडियो संकेत",
    "Include clinical details (patient-sensitive)": "चिकित्सीय विवरण शामिल करें (संवेदनशील जानकारी)",
    "By default, only a non-sensitive severity status is spoken. Patient names and lab values are never read aloud automatically.": "डिफ़ॉल्ट रूप से केवल गैर-संवेदनशील स्थिति संदेश बोला जाता है। मरीज़ के नाम और लैब मान स्वतः नहीं पढ़े जाते।",
    "Speech playback is not supported in this browser. Showing text announcement instead.": "इस ब्राउज़र में वॉइस प्लेबैक समर्थित नहीं है। इसके बजाय टेक्स्ट संदेश दिखाया जा रहा है।",
    "Requested voice is unavailable on this device. Falling back to available voice or text announcement.": "चयनित भाषा की आवाज़ इस डिवाइस पर उपलब्ध नहीं है। उपलब्ध आवाज़ या टेक्स्ट संदेश का उपयोग किया जा रहा है।",
    "Screening complete. Please review the result on screen.": "स्क्रीनिंग पूरी हुई। कृपया स्क्रीन पर परिणाम की समीक्षा करें।",
    "High risk status detected. Please review the clinical alert immediately.": "उच्च जोखिम की स्थिति मिली है। कृपया तुरंत चिकित्सीय अलर्ट की समीक्षा करें।",
    "Critical alert detected. Immediate clinician review is recommended.": "गंभीर अलर्ट मिला है। तत्काल चिकित्सक समीक्षा की सलाह दी जाती है।",
    "Low risk status detected. Review the summary on screen.": "कम जोखिम की स्थिति मिली है। स्क्रीन पर सारांश की समीक्षा करें।",
    "Borderline or moderate status detected. Follow-up review is advised.": "मध्यम या सीमा-रेखा स्थिति मिली है। अनुवर्ती समीक्षा की सलाह दी जाती है।",

    // R5: Accessibility & Navigation
    "Skip to main content": "मुख्य सामग्री पर जाएं",
    "Toggle navigation sidebar": "नेविगेशन मेन्यू खोलें या बंद करें",
    "Switch language": "भाषा बदलें",
    "User Account Settings": "उपयोगकर्ता खाता सेटिंग्स",
    "Model Benchmarks": "मॉडल बेंचमार्क",
    "Performance Tracking": "प्रदर्शन ट्रैकिंग",
    "Dataset Explorer": "डेटासेट एक्सप्लोरर",
    "Compute & Hardware": "कंप्यूट और हार्डवेयर",
    "Open Screening Hub": "स्क्रीनिंग हब खोलें",
    "Search by ID, name, or prediction...": "ID, नाम या परिणाम से खोजें...",
    "All Risk": "सभी जोखिम",
    "All Consensus": "सभी सहमति",
    "Action": "कार्रवाई",
    "High Risk": "उच्च जोखिम",
    "Low Risk": "कम जोखिम",
    "Borderline": "सीमा रेखा",
    "Error": "त्रुटि",
    "No data available": "कोई डेटा उपलब्ध नहीं",
    "Close": "बंद करें",
    "Save": "सहेजें",
    "Confirm": "पुष्टि करें",
    "Help": "सहायता",
  },
};

export interface TranslationParityReport {
  totalKeys: number;
  missingInTe: string[];
  missingInHi: string[];
  emptyInTe: string[];
  emptyInHi: string[];
  isValid: boolean;
}

export function getTranslationParityReport(): TranslationParityReport {
  const teKeys = Object.keys(INSTANT_TRANSLATIONS.te);
  const hiKeys = Object.keys(INSTANT_TRANSLATIONS.hi);
  const allKeys = Array.from(new Set([...teKeys, ...hiKeys]));

  const missingInTe = allKeys.filter((k) => !(k in INSTANT_TRANSLATIONS.te));
  const missingInHi = allKeys.filter((k) => !(k in INSTANT_TRANSLATIONS.hi));
  const emptyInTe = teKeys.filter((k) => !INSTANT_TRANSLATIONS.te[k]?.trim());
  const emptyInHi = hiKeys.filter((k) => !INSTANT_TRANSLATIONS.hi[k]?.trim());

  return {
    totalKeys: allKeys.length,
    missingInTe,
    missingInHi,
    emptyInTe,
    emptyInHi,
    isValid:
      missingInTe.length === 0 &&
      missingInHi.length === 0 &&
      emptyInTe.length === 0 &&
      emptyInHi.length === 0,
  };
}

export function lookupInstantTranslation(text: string, lang: SupportedLanguage): string | null {
  if (lang === "en") return text;
  const dict = INSTANT_TRANSLATIONS[lang];
  if (!dict) return null;

  const trimmed = text.trim();
  if (dict[trimmed]) {
    const leading = text.match(/^\s*/)?.[0] || "";
    const trailing = text.match(/\s*$/)?.[0] || "";
    return `${leading}${dict[trimmed]}${trailing}`;
  }

  const collapsed = trimmed.replace(/\s+/g, " ");
  if (dict[collapsed]) {
    const leading = text.match(/^\s*/)?.[0] || "";
    const trailing = text.match(/\s*$/)?.[0] || "";
    return `${leading}${dict[collapsed]}${trailing}`;
  }

  return null;
}
