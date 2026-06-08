import { motion } from "framer-motion";
import { BookOpen, Clock3, Cross, FileText, HeartPulse, MapPin, Shield, Stethoscope } from "lucide-react";

const styles = `
  :root {
    --bg: #fafaf9;
    --bg-soft: #f7f4ee;
    --card: #ffffff;
    --border: #e7e2d8;
    --text: #1f1b16;
    --muted: #6b6257;
    --muted-2: #8b8176;
    --shadow: 0 12px 32px rgba(24, 18, 10, 0.06);
    --radius-xl: 32px;
    --radius-lg: 28px;
    --radius-pill: 999px;
    --max: 1180px;
  }

  * { box-sizing: border-box; }
  html { scroll-behavior: smooth; }
  body {
    margin: 0;
    font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
    background: linear-gradient(180deg, var(--bg) 0%, var(--bg-soft) 45%, var(--bg) 100%);
    color: var(--text);
  }
  a { color: inherit; text-decoration: none; }

  .exhibit-shell { min-height: 100vh; }
  .site-header {
    position: sticky;
    top: 0;
    z-index: 50;
    border-bottom: 1px solid rgba(231, 226, 216, 0.9);
    background: rgba(250, 250, 249, 0.88);
    backdrop-filter: blur(16px);
  }
  .container {
    max-width: var(--max);
    margin: 0 auto;
    padding-left: 24px;
    padding-right: 24px;
  }
  .header-inner {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 20px;
    padding-top: 16px;
    padding-bottom: 16px;
  }
  .eyebrow {
    margin: 0;
    font-size: 11px;
    text-transform: uppercase;
    letter-spacing: 0.28em;
    color: var(--muted-2);
  }
  .site-title {
    margin: 6px 0 0;
    font-size: 20px;
    font-weight: 600;
  }
  .top-nav {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
  }
  .top-nav a {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 10px 14px;
    border-radius: var(--radius-pill);
    color: var(--muted);
    font-size: 14px;
    transition: background 0.2s ease, color 0.2s ease;
  }
  .top-nav a:hover { background: #fff; color: var(--text); }

  .hero {
    border-bottom: 1px solid rgba(231, 226, 216, 0.8);
  }
  .hero-grid {
    display: grid;
    grid-template-columns: minmax(0, 1.15fr) minmax(300px, 0.85fr);
    gap: 40px;
    align-items: end;
    padding-top: 56px;
    padding-bottom: 80px;
  }
  .pill {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 10px 16px;
    border-radius: var(--radius-pill);
    border: 1px solid var(--border);
    background: #fff;
    box-shadow: var(--shadow);
    color: var(--muted);
    font-size: 14px;
  }
  .hero-title {
    margin: 24px 0 0;
    max-width: 900px;
    font-size: clamp(40px, 6vw, 72px);
    line-height: 1.05;
    font-weight: 600;
    letter-spacing: -0.03em;
  }
  .hero-subtitle {
    margin: 24px 0 0;
    max-width: 760px;
    font-size: 24px;
    line-height: 1.7;
    color: var(--muted);
  }
  .card {
    background: var(--card);
    border: 1px solid var(--border);
    border-radius: var(--radius-xl);
    box-shadow: var(--shadow);
  }
  .card-inner { padding: 28px 30px; }
  .overview-copy {
    margin-top: 12px;
    display: grid;
    gap: 16px;
    font-size: 15px;
    line-height: 1.9;
    color: var(--muted);
  }


  .section-wrap {
    border-bottom: 1px solid rgba(231, 226, 216, 0.8);
    scroll-margin-top: 100px;
  }
  .section-grid {
    display: grid;
    grid-template-columns: minmax(280px, 5fr) minmax(0, 7fr);
    gap: 40px;
    padding-top: 56px;
    padding-bottom: 80px;
  }
  .section-sticky {
    position: sticky;
    top: 96px;
  }
  .section-title {
    margin: 20px 0 0;
    font-size: clamp(34px, 4.2vw, 56px);
    line-height: 1.06;
    font-weight: 600;
    letter-spacing: -0.03em;
  }
  .section-subtitle {
    margin: 16px 0 0;
    font-size: 18px;
    line-height: 1.8;
    color: var(--muted);
  }
  .side-stack {
    margin-top: 32px;
    display: grid;
    gap: 16px;
  }
  .side-card {
    border-radius: var(--radius-lg);
    border: 1px solid var(--border);
    background: #fff;
    padding: 24px;
    box-shadow: var(--shadow);
  }
  .side-card p {
    margin: 0;
    font-size: 14px;
    line-height: 1.8;
    color: var(--muted);
  }
  .side-card .label {
    margin-bottom: 12px;
    font-size: 11px;
    text-transform: uppercase;
    letter-spacing: 0.2em;
    color: var(--muted-2);
  }

  .image-frame {
    overflow: hidden;
    border-radius: var(--radius-xl);
    border: 1px solid var(--border);
    background: #fff;
    box-shadow: var(--shadow);
  }
  .image-placeholder {
    min-height: 460px;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 32px;
  }
  .tone-overview { background: linear-gradient(135deg, #f0ebe4 0%, #ffffff 48%, #ece7df 100%); }
  .tone-sacred { background: linear-gradient(135deg, #fff4df 0%, #fafaf9 52%, #ffe7cd 100%); }
  .tone-archival { background: linear-gradient(135deg, #f0f3f5 0%, #ffffff 52%, #e5ebf0 100%); }
  .tone-instrument { background: linear-gradient(135deg, #edf1f4 0%, #ffffff 52%, #e4e8ec 100%); }
  .tone-public-health { background: linear-gradient(135deg, #ebfbf2 0%, #ffffff 52%, #dbf4ec 100%); }
  .tone-textual { background: linear-gradient(135deg, #fff0f2 0%, #ffffff 52%, #fde8f3 100%); }
  .placeholder-note {
    max-width: 520px;
    border-radius: var(--radius-lg);
    border: 1px solid rgba(255,255,255,0.9);
    background: rgba(255,255,255,0.84);
    padding: 24px;
    box-shadow: var(--shadow);
    backdrop-filter: blur(10px);
  }
  .placeholder-note p { margin: 0; }
  .placeholder-note .label {
    margin-bottom: 12px;
    font-size: 11px;
    text-transform: uppercase;
    letter-spacing: 0.24em;
    color: var(--muted-2);
  }
  .placeholder-note .text {
    font-size: 16px;
    line-height: 1.8;
    color: var(--muted);
  }

  .content-card {
    margin-top: 32px;
    border-radius: var(--radius-xl);
    border: 1px solid var(--border);
    background: #fff;
    padding: 32px 36px;
    box-shadow: var(--shadow);
  }
  .content-card p {
    margin: 0 0 24px;
    font-size: 18px;
    line-height: 1.85;
  }
  .content-card p:last-child { margin-bottom: 0; }

  .takeaways {
    margin-top: 24px;
    border-radius: var(--radius-xl);
    border: 1px solid var(--border);
    background: #fff;
    padding: 28px 32px;
    box-shadow: var(--shadow);
  }
  .takeaways h4 {
    margin: 0;
    font-size: 13px;
    text-transform: uppercase;
    letter-spacing: 0.22em;
    color: var(--muted-2);
  }
  .takeaways ul {
    list-style: none;
    padding: 0;
    margin: 20px 0 0;
    display: grid;
    gap: 16px;
  }
  .takeaways li {
    display: flex;
    gap: 12px;
    align-items: flex-start;
    font-size: 17px;
    line-height: 1.75;
  }
  .dot {
    width: 10px;
    height: 10px;
    margin-top: 12px;
    border-radius: 50%;
    background: #9a8e81;
    flex: 0 0 auto;
  }

  .two-col {
    margin-top: 24px;
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 16px;
  }
  .two-col ul {
    margin: 0;
    padding-left: 18px;
  }
  .two-col li {
    margin-bottom: 8px;
    line-height: 1.7;
  }

  .footer-wrap {
    paddin :root {
    --bg: #fafaf9;
    --bg-soft: #f7f4ee;
    --card: #ffffff;
    --border: #e7e2d8;
    --text: #1f1b16;
    --muted: #6b6257;
    --muted-2: #8b8176;
    --shadow: 0 12px 32px rgba(24, 18, 10, 0.06);
    --radius-xl: 32px;
    --radius-lg: 28px;
    --radius-pill: 999px;
    --max: 1180px;
  }

  .footer-wrap .plain-list li {
  margin-bottom: 10px;
}
.footer-wrap p {
  line-height: 1.8;
}

  * { box-sizing: border-box; }
  html { scroll-behavior: smooth; }
  body {
    margin: 0;
    font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
    background: linear-gradient(180deg, var(--bg) 0%, var(--bg-soft) 45%, var(--bg) 100%);
    color: var(--text);
  }
  a { color: inherit; text-decoration: none; }
  .exhibit-shell { min-height: 100vh; }
  .site-header {
    position: sticky;
    top: 0;
    z-index: 50;
    border-bottom: 1px solid rgba(231, 226, 216, 0.9);
    background: rgba(250, 250, 249, 0.88);
    backdrop-filter: blur(16px);
  }
  .container {
    max-width: var(--max);
    margin: 0 auto;
    padding-left: 24px;
    padding-right: 24px;
  }
  .header-inner {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 20px;
    padding: 16px 24px;
  }
  .eyebrow {
    margin: 0;
    font-size: 11px;
    text-transform: uppercase;
    letter-spacing: 0.28em;
    color: var(--muted-2);
  }
  .site-title {
    margin: 6px 0 0;
    font-size: 20px;
    font-weight: 600;
  }
  .top-nav {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
  }
  .top-nav a {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 10px 14px;
    border-radius: var(--radius-pill);
    color: var(--muted);
    font-size: 14px;
    transition: background 0.2s ease, color 0.2s ease;
  }
  .top-nav a:hover { background: #fff; color: var(--text); }

  .hero {
    border-bottom: 1px solid rgba(231, 226, 216, 0.8);
  }
  .hero-grid {
    display: grid;
    grid-template-columns: minmax(0, 1.15fr) minmax(300px, 0.85fr);
    gap: 40px;
    align-items: end;
    padding: 56px 24px 80px;
  }
  .pill {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 10px 16px;
    border-radius: var(--radius-pill);
    border: 1px solid var(--border);
    background: #fff;
    box-shadow: var(--shadow);
    color: var(--muted);
    font-size: 14px;
  }
  .hero-title {
    margin: 24px 0 0;
    max-width: 900px;
    font-size: clamp(40px, 6vw, 72px);
    line-height: 1.05;
    font-weight: 600;
    letter-spacing: -0.03em;
  }
  .hero-subtitle {
    margin: 24px 0 0;
    max-width: 760px;
    font-size: 24px;
    line-height: 1.7;
    color: var(--muted);
  }
  .card {
    background: var(--card);
    border: 1px solid var(--border);
    border-radius: var(--radius-xl);
    box-shadow: var(--shadow);
  }
  .card-inner { padding: 28px 30px; }
  .overview-copy {
    margin-top: 12px;
    display: grid;
    gap: 16px;
    font-size: 15px;
    line-height: 1.9;
    color: var(--muted);
  }

  .section-wrap {
    border-bottom: 1px solid rgba(231, 226, 216, 0.8);
    scroll-margin-top: 100px;
  }
  .section-grid {
    display: grid;
    grid-template-columns: minmax(280px, 5fr) minmax(0, 7fr);
    gap: 40px;
    padding: 56px 24px 80px;
  }
  .section-sticky {
    position: sticky;
    top: 96px;
  }
  .section-title {
    margin: 20px 0 0;
    font-size: clamp(34px, 4.2vw, 56px);
    line-height: 1.06;
    font-weight: 600;
    letter-spacing: -0.03em;
  }
  .section-subtitle {
    margin: 16px 0 0;
    font-size: 18px;
    line-height: 1.8;
    color: var(--muted);
  }
  .side-stack {
    margin-top: 32px;
    display: grid;
    gap: 16px;
  }
  .side-card {
    border-radius: var(--radius-lg);
    border: 1px solid var(--border);
    background: #fff;
    padding: 24px;
    box-shadow: var(--shadow);
  }
  .side-card p,
  .side-card li { 
    margin: 0;
    font-size: 14px;
    line-height: 1.8;
    color: var(--muted);
  }
  .side-card .label {
    margin-bottom: 12px;
    font-size: 11px;
    text-transform: uppercase;
    letter-spacing: 0.2em;
    color: var(--muted-2);
  }

  .image-frame {
    overflow: hidden;
    border-radius: var(--radius-xl);
    border: 1px solid var(--border);
    background: #fff;
    box-shadow: var(--shadow);
  }
  .image-placeholder {
    min-height: 460px;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 32px;
  }
  .tone-overview { background: linear-gradient(135deg, #f0ebe4 0%, #ffffff 48%, #ece7df 100%); }
  .tone-sacred { background: linear-gradient(135deg, #fff4df 0%, #fafaf9 52%, #ffe7cd 100%); }
  .tone-archival { background: linear-gradient(135deg, #f0f3f5 0%, #ffffff 52%, #e5ebf0 100%); }
  .tone-instrument { background: linear-gradient(135deg, #edf1f4 0%, #ffffff 52%, #e4e8ec 100%); }
  .tone-public-health { background: linear-gradient(135deg, #ebfbf2 0%, #ffffff 52%, #dbf4ec 100%); }
  .tone-textual { background: linear-gradient(135deg, #fff0f2 0%, #ffffff 52%, #fde8f3 100%); }
  .placeholder-note {
    max-width: 520px;
    border-radius: var(--radius-lg);
    border: 1px solid rgba(255,255,255,0.9);
    background: rgba(255,255,255,0.84);
    padding: 24px;
    box-shadow: var(--shadow);
    backdrop-filter: blur(10px);
  }
  .placeholder-note .label {
    margin: 0 0 12px;
    font-size: 11px;
    text-transform: uppercase;
    letter-spacing: 0.24em;
    color: var(--muted-2);
  }
  .placeholder-note .text {
    margin: 0;
    font-size: 16px;
    line-height: 1.8;
    color: var(--muted);
  }

  .content-card {
    margin-top: 32px;
    border-radius: var(--radius-xl);
    border: 1px solid var(--border);
    background: #fff;
    padding: 32px 36px;
    box-shadow: var(--shadow);
  }
  .content-card p {
    margin: 0 0 24px;
    font-size: 18px;
    line-height: 1.85;
  }
  .content-card p:last-child { margin-bottom: 0; }

  .takeaways {
    margin-top: 24px;
    border-radius: var(--radius-xl);
    border: 1px solid var(--border);
    background: #fff;
    padding: 28px 32px;
    box-shadow: var(--shadow);
  }
  .takeaways h4 {
    margin: 0;
    font-size: 13px;
    text-transform: uppercase;
    letter-spacing: 0.22em;
    color: var(--muted-2);
  }
  .takeaways ul {
    list-style: none;
    padding: 0;
    margin: 20px 0 0;
    display: grid;
    gap: 16px;
  }
  .takeaways li {
    display: flex;
    gap: 12px;
    align-items: flex-start;
    font-size: 17px;
    line-height: 1.75;
  }
  .dot {
    width: 10px;
    height: 10px;
    margin-top: 12px;
    border-radius: 50%;
    background: #9a8e81;
    flex: 0 0 auto;
  }

  .two-col {
    margin-top: 24px;
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 16px;
  }
  .plain-list {
    margin: 0;
    padding-left: 18px;
  }
  .plain-list li {
    margin-bottom: 8px;
    line-height: 1.7;
  }

  .footer-wrap {
    padding: 40px 24px;
  }

  @media (max-width: 980px) {
    .top-nav { display: none; }
    .hero-grid,
    .section-grid {
      grid-template-columns: 1fr;
    }
    .section-sticky { position: static; }
  }

  @media (max-width: 640px) {
    .container { padding-left: 18px; padding-right: 18px; }
    .header-inner { padding-left: 18px; padding-right: 18px; }
    .hero-grid, .section-grid { gap: 28px; padding: 40px 18px 52px; }
    .hero-subtitle { font-size: 20px; line-height: 1.6; }
    .card-inner, .content-card, .takeaways, .side-card { padding: 22px; }
    .image-placeholder { min-height: 280px; }
    .two-col { grid-template-columns: 1fr; }
  }
`;

const sections = [
  {
    id: "intro",
    eyebrow: "Introduction",
    icon: BookOpen,
    title: "An Introduction",
    subtitle:
      "Core question: How did different forms of protection, care, and intervention shape the experience of pregnancy and childbirth across time?",
    body: [
      "Pregnancy and childbirth were not always understood in the same way, but across time they were repeatedly surrounded by systems that promised protection. Sometimes that protection came through prayer and sacred objects. Later, it came through hospital records, obstetrical instruments, public-health advice, and new theories about pain relief.",
      "What interests me most is that these systems of protection were never neutral. They could offer comfort, knowledge, or even lifesaving help, but they could also shift authority away from pregnant women and toward institutions, experts, and technologies. Historians Jacqueline Wolf, Thomas Schlumbohm, and Judith Walzer Leavitt help frame this tension: care could become a way of managing risk, building professional authority, or limiting women’s control over their own births."
    ],
    lensTitle: "Thesis",
    lens: "This exhibit argues that over time, pregnancy and childbirth were increasingly framed as conditions requiring protection, supervision, and intervention. Across sources ranging from a medieval birth scroll to hospital charts, forceps, public-health writing, and painless childbirth literature, I show that these changing systems of care reshaped not only how birth was managed, but also what women were expected to feel, fear, and endure. Women’s experiences were increasingly interpreted through institutions and ideas that both promised care and imposed expectations about pain, sacrifice, and maternal duty.",
    imageSrc: "/images/victorian-childbirth.jpg",
    imageAlt: "A woman in bed after giving birth. Engraving by J. Wood, 1830. Courtesy of the Wellcome Collection.",
  },
  {
    id: "sacred-protection",
    eyebrow: "Sacred Protection",
    icon: Cross,
    title: "Sacred Protection",
    subtitle: "Birth Scroll with Prayers and Invocations to Saints Quiricus and Julitta · c. 1500 · Wellcome Collection",
    body: [
      "This birth scroll comes from a time in which childbirth was dangerous but not yet primarily framed through hospital medicine. Its prayers and images offered protection through devotion, and the object itself could be touched, worn, or wrapped around the body during labor. In that sense, care was spiritual, physical, and emotional all at once.",
      "What stands out to me is how intimate this kind of protection feels. The scroll suggests that pregnancy and childbirth were not only bodily events, but moments of fear, uncertainty, and hope that called for sacred help. Before later institutions claimed authority over birth, protection could mean closeness to saints, prayer, and the physical presence of a religious object on the laboring body."
    ],
    lensTitle: "Historical significance",
    lens: "This establishes a starting point before modern medical authority dominates the story. Protection is embodied and meaningful, but not yet institutionalized through records, tools, or clinical surveillance.",
    takeaways: [
      "Protection did not begin with medicine.",
      "Childbirth could be understood through ritual, touch, and embodied faith.",
      "The pregnant body was vulnerable, but not yet primarily interpreted through clinical systems."
    ],
    imageSrc: "/images/birth-scroll.png",
    imageAlt: "A birth scroll created around 1500, manuscript on parchment. Wellcome Collection, MS.632",
  },
  {
    id: "recording-the-body",
    eyebrow: "Recording the Pregnant Body",
    icon: FileText,
    title: "Recording the Pregnant Body",
    subtitle: "Earliest Surviving Maternity Charts · 1877 · Queen Charlotte’s Hospital / London Archives",
    body: [
      "By the late nineteenth century, childbirth was increasingly documented through hospital forms, case notes, and observation. This maternity chart records names, ages, occupations, addresses, labor details, and outcomes, turning a woman’s experience of birth into a structured institutional record. The pregnant body becomes legible through categories.",
      "This source feels very different from the birth scroll. Instead of protection through prayer, it offers protection through monitoring, documentation, and the authority of the hospital. But that change also comes with a shift in power. Schlumbohm’s work on lying-in hospitals shows that these institutions were not simply places where pregnant women received care. They were also teaching institutions, where women’s bodies became central to the training of medical students and the production of obstetrical knowledge. In Göttingen, for example, patient care was structurally secondary to the education of male practitioners, and women could be observed, examined, and even subjected to intervention in ways shaped by the needs of instruction rather than by their own comfort or choice."
    ],
    lensTitle: "Historical lens",
    lens: "What Schlumbohm helped me see is that the maternity hospital was never just a neutral space of care. It could offer food, shelter, and a place to give birth, especially for poor unmarried women, but it also depended on those same women as clinical material. Their pregnancies and labors were not only being managed; they were being watched, studied, and used to train future obstetricians, which makes the idea of “care” feel much more conflicted than it first appears.",
    takeaways: [
      "Pregnancy and labor became things to record, classify, and monitor.",
      "The woman appears as both patient and case.",
      "Institutional care also made women’s experiences legible through someone else’s language."
    ],
    imageSrc: "/images/birth-charts.png",
    imageAlt: "Archive reference: H27/QC/B/07/001. Queen Charlotte’s Hospital / London Archives",
  },
  {
    id: "instrumental-intervention",
    eyebrow: "Instrumental Intervention",
    icon: Stethoscope,
    title: "Instrumental Intervention",
    subtitle: "Replica of the First Obstetrical Forceps · Original invention: early 1600s · Science Museum, London",
    body: [
      "The obstetrical forceps represent another major shift: childbirth becomes something that can be physically acted upon with specialized tools. These instruments were designed to grasp and guide the baby’s head in difficult labor, promising help in situations where waiting for birth to progress naturally seemed too dangerous.",
      "At first glance, forceps can look like straightforward evidence of medical progress. But they also raise harder questions about who had the authority to intervene, when intervention was judged necessary, and whose experience mattered in that decision. Schlumbohm shows that forceps could be used not only for rescue, but also for teaching and professional training, while Wolf Wolf helped me see that intervention in childbirth was not just becoming more common because medicine had better tools. It was also becoming tied to new ways of defining risk and to growing medical authority over labor. As doctors increasingly claimed the power to decide what counted as danger, consent could still exist formally, but in practice it could feel constrained by fear, urgency, and the pressure to do whatever seemed safest for the baby."
    ],
    lensTitle: "Historical lens",
    lens: "Taken together, Schlumbohm and Wolf show that intervention was shaped not only by medical need, but also by pedagogy, institutional power, and changing standards of consent.",
    takeaways: [
      "Birth was not only watched or prayed over; it was acted upon.",
      "Tools promised safety while expanding professional authority.",
      "Systems of care changed what could be done to the pregnant body."
    ],
    imageSrc: "/images/forceps.png",
    imageAlt: "Science Museum, London, replica of the first obstetrical forceps and later versions",
  },
  {
    id: "risk-beyond-labor",
    eyebrow: "Risk Beyond the Delivery Room",
    icon: HeartPulse,
    title: "Risk Beyond the Delivery Room",
    subtitle: "Queen Charlotte’s Quarterly · 1930s · Queen Charlotte’s Maternity Hospital",
    body: [
      "These pages from Queen Charlotte’s Quarterly connect maternal health to nutrition, physical fitness, fresh air, and everyday living conditions. Pregnancy here is no longer treated only as something that happens in labor. It becomes a broader condition to be managed across daily life, with medical and public-health advice shaping what women should eat, how they should behave, and how their bodies should be prepared for birth.",
      "This source widens the idea of care, but it also widens the field of supervision. Risk is no longer confined to the delivery room; it extends into the whole pregnant life. Wolf’s work helps illuminate this shift by showing how twentieth-century obstetrics increasingly framed pregnancy and childbirth through anticipatory risk, making danger feel visible, urgent, and in need of expert management."
    ],
    lensTitle: "Historical lens",
    lens: "Public-health care expanded concern for mothers, but it also expanded responsibility, discipline, and surveillance around pregnancy.",
    takeaways: [
      "Maternal health became linked to diet, environment, and daily habits.",
      "Care extended beyond the moment of birth.",
      "Pregnancy became something to manage before trouble even appeared."
    ],
    imageSrc: "/images/quarterly.png",
    imageAlt: "Issues from Queen Charlotte’s Quarterly. London Archive",
  },
  {
    id: "challenging-suffering",
    eyebrow: "Expectation of Suffering",
    icon: Shield,
    title: "Challenging the Expectation of Suffering",
    subtitle: "Painless Childbirth by Marguerite Tracy · early twentieth century · Wellcome Collection",
    body: [
      "This book argues that childbirth pain was not simply a natural fact of womanhood, but something shaped by fear, expectation, and social attitudes toward women. It challenged the idea that women were simply meant to suffer in labor and helped make painless childbirth a public issue rather than a private complaint. The tension is clear in the opening quotations. One invokes Martin Luther’s stark claim that if a woman dies in childbearing, “that matters not,” because “she is there to do it,” while the next argues that it is inconsistent for the Church to oppose painless childbirth if it does not oppose painless surgery. Read together, these statements frame childbirth pain as a contested moral issue rather than a simple biological fact. What makes this source so valuable is that it reveals how suffering in childbirth was shaped by cultural expectations about womanhood and maternity. The book does not present pain as merely private or inevitable; instead, it shows that pain was interpreted through ideas about duty, sacrifice, and what women were supposed to endure. In that sense, it helps show that the management of childbirth was never only medical, but also social, moral, and deeply gendered.",
      "Leavitt helps complicate it by showing that women who demanded twilight sleep were trying to claim the right to decide the kind of delivery they would have, even though that same movement ended up strengthening more physician-managed, hospital-based births."
    ],
    lensTitle: "Historical lens",
    lens: "Leavitt shows that pain relief could be a feminist demand for control, but it could also be absorbed into systems that further limited women’s autonomy.",
    takeaways: [
      "Childbirth pain became a psychological, political, and moral issue.",
      "Women’s demands for relief exposed deeper struggles over authority and maternal duty.",
      "Resistance to suffering could still strengthen institutional control."
    ],
    imageSrc: "/images/twilight-sleep.png",
    imageAlt: "Wellcome Archive. Excerpts from Painless Childbirth by Marguerite Tracy",
  },
  {
    id: "conclusion",
    eyebrow: "Conclusion",
    icon: Clock3,
    title: "What Changed, and What Persisted",
    subtitle: "Five primary sources, one changing history of care",
    body: [
      "Across these five sources, the forms of protection around pregnancy and childbirth change dramatically. A medieval birth scroll offers spiritual defense through prayer and sacred touch. A hospital chart transforms labor into institutional knowledge. Forceps make intervention mechanical and professional. Public-health writing expands risk into everyday pregnancy. A book on painless childbirth challenges the expectation that women should simply suffer.",
      "What ties them together is not that pregnancy was always understood as the same kind of danger, but that it was increasingly interpreted through larger systems that claimed to protect women while also shaping what women were expected to feel, fear, and endure. Looking at these sources together makes it easier to see why pregnancy could be imagined not only as hopeful, but also as something surrounded by pressure, vulnerability, and expectation."
    ],
    lensTitle: "Key Themes",
    lens: "protection, authority, pain, maternal duty",
    imageSrc: "/images/efm.jpg",
    imageAlt: "Lamaze International showing that routine continuous Electronic Fetal Monitoring (EFM) provides no benefit for babies.",
  }
];

function SectionImagePlaceholder({ label, tone = "overview" }) {
  return (
    <div className={`image-placeholder tone-${tone}`}>
      <div className="placeholder-note">
        <p className="label">Image placement</p>
        <p className="text">{label}</p>
      </div>
    </div>
  );
}

function SectionImage({ src, alt, label, tone = "overview" }) {
  if (src) {
    return (
      <img
        src={src}
        alt={alt || label || "Exhibit image"}
        style={{
          width: "100%",
          display: "block",
          objectFit: "cover",
          maxHeight: "720px"
        }}
      />
    );
  }

  return (
    <div className={`image-placeholder tone-${tone}`}>
      <div className="placeholder-note">
        <p className="label">Image placement</p>
        <p className="text">{label}</p>
      </div>
    </div>
  );
}

function SideCard({ title, children }) {
  return (
    <div className="side-card">
      <p className="label">{title}</p>
      <div>{children}</div>
    </div>
  );
}

export default function ManagingBirthExhibit() {
  return (
    <div className="exhibit-shell">
      <style>{styles}</style>

      <header className="site-header">
        <div className="container header-inner">
          <div>
            <p className="eyebrow">History of Pregnancy and Childbirth</p>
            <h1 className="site-title">Managing Birth</h1>
          </div>
          <nav className="top-nav">
            {sections.map((section) => {
              const Icon = section.icon;
              return (
                <a key={section.id} href={`#${section.id}`}>
                  <Icon size={16} />
                  <span>{section.eyebrow}</span>
                </a>
              );
            })}
          </nav>
        </div>
      </header>

      <main>
        <section className="hero">
          <div className="container hero-grid">
            <div>
              <div className="pill">
                <MapPin size={16} />
                <span>Archives, museums, and the history of childbirth and pregnancy</span>
              </div>
              <h2 className="hero-title">Managing Birth: Pregnancy, Pain, and Protection Across Time</h2>
              <p className="hero-subtitle">
                How did different forms of protection, care, and intervention shape the experience of pregnancy and childbirth across time?
              </p>
            </div>
            <div className="card">
              <div className="card-inner">
                <p className="eyebrow">Exhibit overview</p>
                <div className="overview-copy">
                  <p>
                    This digital exhibit traces five primary sources, from a medieval birth scroll to twentieth-century writing on painless childbirth.
                
                    Together they show a growing tendency to frame pregnancy and childbirth as conditions requiring protection, supervision, and intervention.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {sections.map((section, index) => {
          const Icon = section.icon;
          return (
            <section key={section.id} id={section.id} className="section-wrap">
              <div className="container section-grid">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45 }}
                >
                  <div className="section-sticky">
                    <div className="pill">
                      <Icon size={16} />
                      <span>{section.eyebrow}</span>
                    </div>
                    <h3 className="section-title">{section.title}</h3>
                    <p className="section-subtitle">{section.subtitle}</p>

                    <div className="side-stack">
                      {section.meta &&
                        section.meta.map((item) => (
                          <SideCard key={item}>
                            <p>{item}</p>
                          </SideCard>
                        ))}

                      {section.lens && (
                        <SideCard title={section.lensTitle || "Historical lens"}>
                          <p>{section.lens}</p>
                        </SideCard>
                      )}
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.18 }}
                  transition={{ duration: 0.5, delay: 0.05 }}
                >
                  <div className="image-frame">
                    <SectionImage
                      src={section.imageSrc}
                      alt={section.imageAlt}
                      label={section.imageLabel}
                      tone={section.imageTone}
                    />
                  </div>

                  <div className="content-card">
                    {section.body.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>

                  {section.takeaways && (
                    <div className="takeaways">
                      <h4>Why this matters</h4>
                      <ul>
                        {section.takeaways.map((item) => (
                          <li key={item}>
                            <span className="dot" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {index === 0 && (
                    <div className="two-col">
                      <SideCard title="Primary sources">
                        <ul className="plain-list">
                          <li>Birth scroll with prayers and invocations</li>
                          <li>1877 Queen Charlotte’s maternity chart</li>
                          <li>Replica of the first obstetrical forceps</li>
                          <li>Queen Charlotte’s Quarterly</li>
                          <li><em>Painless Childbirth</em> by Marguerite Tracy</li>
                        </ul>
                      </SideCard>
                      <SideCard title="Secondary sources">
                        <ul className="plain-list">
                          <li>Jacqueline H. Wolf, “Risk and Reputation: Obstetricians, Cesareans, and Consent”</li>
                          <li>Thomas Schlumbohm, “The Pregnant Women are here for the Sake of the Teaching Institution”</li>
                          <li>Judith Walzer Leavitt, “Birthing and Anesthesia: The Debate over Twilight Sleep”</li>
                        </ul>
                      </SideCard>
                    </div>
                  )}
                </motion.div>
              </div>
            </section>
          );
        })}
      </main>

      <footer className="container footer-wrap">
        <div className="side-card">
          <p className="label">Credits and References</p>

          <div style={{ display: "grid", gap: "18px" }}>
            <div>
              <p style={{ fontWeight: 600, marginBottom: "8px" }}>Primary Sources</p>
              <ul className="plain-list">
                <li><em>Birth Scroll with Prayers and Invocations to Saints Quiricus and Julitta</em>, c. 1500, Wellcome Collection, MS.632.</li>
                <li><em>Earliest Surviving Maternity Charts</em>, 1877, Queen Charlotte’s Hospital records, London Archives, H27/QC/B/07/001.</li>
                <li><em>Replica of the First Obstetrical Forceps</em>, Science Museum, London.</li>
                <li><em>Queen Charlotte’s Quarterly</em>, 1930s issues, Queen Charlotte’s Maternity Hospital records, London Archives, H27/QC/Y/02/001 and H27/QC/Y/02/002.</li>
                <li>Marguerite Tracy, <em>Painless Childbirth: A General Survey of All Painless Methods with Special Stress on Twilight Sleep</em>, copy consulted at the Wellcome Collection.</li>
              </ul>
            </div>

            <div>
              <p style={{ fontWeight: 600, marginBottom: "8px" }}>Secondary Sources</p>
              <ul className="plain-list">
                <li>Jacqueline H. Wolf, “Risk and Reputation: Obstetricians, Cesareans, and Consent.”</li>
                <li>Thomas Schlumbohm, “The Pregnant Women are Here for the Sake of the Teaching Institution.”</li>
                <li>Judith Walzer Leavitt, “Birthing and Anesthesia: The Debate over Twilight Sleep.”</li>
              </ul>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
