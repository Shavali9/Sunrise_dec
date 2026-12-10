import { hospitals, type Hospital } from './data'
import { doctorRows } from './doctorsData'
import p1 from './data/profiles-1.json'
import p2 from './data/profiles-2.json'
import p3 from './data/profiles-3.json'

/* ------------------------------------------------------------------ *
 * Content model for the multi-branch site. Everything here is data:   *
 * adding a branch (e.g. /trivandrum) = one entry in `hospitals`       *
 * (data.ts) + one entry in `branchInfo` below. All pages are driven   *
 * from these tables.                                                  *
 * Clinical copy is general patient information and needs review and   *
 * sign-off by Sunrise's doctors before launch.                        *
 * ------------------------------------------------------------------ */

export const hosp = (id: string) => `/hospitals/${id}`
export const GROUP_TEL = '+914842660000'
export const GROUP_PHONE = '+91 484 266 0000'
export const GROUP_WA = 'https://wa.me/914842660000'

export type Department = { slug: string; name: string; blurb: string; treatments: string[] }
export const departments: Department[] = [
  { slug: 'general-surgery', name: 'Laparoscopic & General Surgery', blurb: 'Keyhole and open surgery for hernia, gallbladder and anorectal conditions.', treatments: ['hernia-surgery', 'piles-surgery', 'fissure-treatment', 'gallbladder-removal'] },
  { slug: 'gynaecology', name: 'Gynaecology, Obstetrics & Infertility', blurb: 'Women’s health, laparoscopic gynaecology, pregnancy care and fertility treatment.', treatments: ['laparoscopic-hysterectomy', 'ivf-treatment'] },
  { slug: 'orthopaedics', name: 'Orthopaedics', blurb: 'Joint, bone and sports injury care, including joint replacement.', treatments: ['knee-replacement'] },
  { slug: 'paediatrics', name: 'Paediatrics & Neonatology', blurb: 'Child health from newborn care to adolescence.', treatments: [] },
  { slug: 'developmental-paediatrics', name: 'Developmental Paediatrics', blurb: 'Assessment and support for children’s development and behaviour.', treatments: [] },
  { slug: 'ent', name: 'ENT', blurb: 'Ear, nose and throat care for children and adults.', treatments: [] },
  { slug: 'plastic-surgery', name: 'Plastic Surgery', blurb: 'Reconstructive and cosmetic surgery.', treatments: [] },
  { slug: 'dermatology', name: 'Dermatology & Cosmetology', blurb: 'Skin, hair and nail care.', treatments: [] },
  { slug: 'urology', name: 'Urology', blurb: 'Kidney stones, prostate and urinary tract care for men and women.', treatments: ['kidney-stone-removal', 'prostate-enlargement-treatment'] },
  { slug: 'nephrology', name: 'Nephrology', blurb: 'Kidney disease care and dialysis.', treatments: ['dialysis'] },
  { slug: 'neurology', name: 'Neurology', blurb: 'Care for brain and nerve conditions.', treatments: [] },
  { slug: 'neurosurgery', name: 'Neurosurgery', blurb: 'Surgery for brain, spine and nerve conditions.', treatments: [] },
  { slug: 'cardiology', name: 'Cardiology & Cardiothoracic Surgery', blurb: 'Diagnosis and treatment of heart and blood-vessel conditions.', treatments: ['angioplasty'] },
  { slug: 'pulmonology', name: 'Pulmonology', blurb: 'Lung and breathing conditions.', treatments: [] },
  { slug: 'gastroenterology', name: 'Gastroenterology', blurb: 'Digestive, liver and endoscopy services.', treatments: [] },
  { slug: 'general-medicine', name: 'General Medicine', blurb: 'Adult internal medicine for acute and long-term conditions.', treatments: [] },
  { slug: 'family-medicine', name: 'Family Medicine', blurb: 'Continuing care for individuals and families.', treatments: [] },
  { slug: 'endocrinology', name: 'Endocrinology', blurb: 'Hormone and metabolic conditions.', treatments: [] },
  { slug: 'diabetology', name: 'Diabetology', blurb: 'Diabetes care and management.', treatments: [] },
  { slug: 'psychiatry', name: 'Psychiatry & Behavioural Sciences', blurb: 'Mental health care and psychological support.', treatments: [] },
  { slug: 'dentistry', name: 'Dentistry', blurb: 'General and paediatric dental care.', treatments: [] },
  { slug: 'emergency-medicine', name: 'Emergency Medicine', blurb: 'Emergency department open 24×7.', treatments: [] },
  { slug: 'critical-care', name: 'Critical Care Medicine', blurb: 'Intensive care for seriously ill patients.', treatments: [] },
  { slug: 'anaesthesiology', name: 'Anaesthesiology', blurb: 'Anaesthesia and pain care for surgery and procedures.', treatments: [] },
  { slug: 'radiology', name: 'Radiology & Radiodiagnosis', blurb: 'X-ray, ultrasound, CT and MRI reporting.', treatments: [] },
  { slug: 'laboratory-medicine', name: 'Laboratory Medicine', blurb: 'Pathology and laboratory testing.', treatments: [] },
  { slug: 'physiotherapy', name: 'Physiotherapy', blurb: 'Rehabilitation after surgery, injury or illness.', treatments: [] },
]

export type Faq = { q: string; a: string }
export type Treatment = {
  slug: string; name: string; dept: string; summary: string
  symptoms: string[]; causes: string[]; options: { t: string; d: string }[]; faqs: Faq[]
}
export const treatments: Treatment[] = [
  {
    slug: 'hernia-surgery', name: 'Hernia Surgery', dept: 'general-surgery',
    summary: 'A hernia is a bulge that forms when tissue pushes through a weak spot in the abdominal wall. Surgery repairs the weak spot and is usually the only lasting fix.',
    symptoms: ['A bulge in the groin, belly button or abdomen that grows when you stand, cough or strain', 'A dull ache, pulling or heaviness at the site', 'Discomfort when lifting or bending', 'Sudden severe pain, vomiting or a hard, tender lump that will not go back in — this is an emergency'],
    causes: ['Weakness in the abdominal wall, present from birth or developing with age', 'Repeated heavy lifting or straining', 'Long-term cough or constipation', 'Scar of an earlier operation'],
    options: [
      { t: 'Review and watchful waiting', d: 'Some small, painless hernias can be monitored. A surgeon will tell you what to watch for.' },
      { t: 'Laparoscopic (keyhole) repair', d: 'Small cuts, a camera and a mesh to reinforce the wall. Often suited to both-sided or recurrent hernias.' },
      { t: 'Open repair', d: 'A single cut over the hernia with mesh reinforcement. Chosen based on size, location and your health.' },
    ],
    faqs: [
      { q: 'Will a hernia go away without surgery?', a: 'A hernia does not heal by itself. A surgeon will examine you and advise whether to repair it now or monitor it.' },
      { q: 'How long is the hospital stay?', a: 'It depends on the type of repair and your general health. Many hernia repairs are done as day-care or with a short stay; your surgeon will confirm for your case.' },
    ],
  },
  {
    slug: 'piles-surgery', name: 'Piles (Haemorrhoid) Surgery', dept: 'general-surgery',
    summary: 'Piles are swollen blood vessels in and around the anus. Many settle with simple measures; advanced piles may need a procedure.',
    symptoms: ['Bright red blood on the stool or tissue after passing stool', 'Itching or irritation around the anus', 'A soft lump near the anus', 'Discomfort when sitting'],
    causes: ['Straining during bowel movements', 'Long-term constipation or diarrhoea', 'Low-fibre diet and low fluid intake', 'Sitting for long periods, pregnancy'],
    options: [
      { t: 'Diet and medicines', d: 'More fibre and water, stool softeners and creams for early piles.' },
      { t: 'Minor procedures', d: 'Office-based treatments such as banding for suitable grades.' },
      { t: 'Surgery', d: 'Surgical removal or stapled and laser techniques for advanced or recurrent piles, chosen by your surgeon.' },
    ],
    faqs: [
      { q: 'Is bleeding while passing stool always piles?', a: 'No. Other conditions can cause bleeding, so it is important to be examined rather than assume. Our doctors will check and advise tests if needed.' },
      { q: 'Does everyone with piles need surgery?', a: 'No. Most early piles improve with diet changes and medicines. Surgery is for those who do not respond or have advanced piles.' },
    ],
  },
  {
    slug: 'fissure-treatment', name: 'Anal Fissure Treatment', dept: 'general-surgery',
    summary: 'An anal fissure is a small tear in the lining of the anus that causes sharp pain with bowel movements.',
    symptoms: ['Sharp, cutting pain during or after passing stool', 'A streak of bright red blood on the stool or tissue', 'Burning or spasm that lasts for hours', 'Fear of passing stool because of the pain'],
    causes: ['Passing hard or large stools', 'Long-term constipation or diarrhoea', 'Childbirth', 'Tight anal muscles'],
    options: [
      { t: 'Conservative care', d: 'Fibre, fluids, warm sitz baths and prescribed ointments help most new fissures to heal.' },
      { t: 'Medical treatment', d: 'Muscle-relaxing treatments for fissures that are slow to heal.' },
      { t: 'Surgery', d: 'A small procedure to relax the anal muscle for long-standing fissures, decided by the surgeon.' },
    ],
    faqs: [
      { q: 'Can a fissure heal on its own?', a: 'Many new fissures settle with simple measures. Long-standing ones often need a doctor’s treatment.' },
      { q: 'How is a fissure different from piles?', a: 'A fissure is a tear and mainly causes pain; piles are swollen veins and more often cause painless bleeding or a lump. A doctor can tell them apart on examination.' },
    ],
  },
  {
    slug: 'gallbladder-removal', name: 'Gallbladder Removal (Laparoscopic)', dept: 'general-surgery',
    summary: 'Gallstones can cause repeated pain and infection. Keyhole removal of the gallbladder is the standard treatment for symptomatic stones.',
    symptoms: ['Pain in the upper right abdomen, often after fatty meals', 'Nausea, bloating or indigestion', 'Pain spreading to the back or right shoulder', 'Fever, yellow eyes or constant severe pain need urgent care'],
    causes: ['Cholesterol or bile pigments forming stones', 'More common in women, with age and with obesity', 'Rapid weight loss', 'Family history'],
    options: [
      { t: 'Evaluation', d: 'Ultrasound and blood tests to confirm stones and check for complications.' },
      { t: 'Laparoscopic cholecystectomy', d: 'Removal of the gallbladder through small cuts using a camera.' },
      { t: 'Open surgery', d: 'Used when keyhole surgery is not safe, for example in complex infection.' },
    ],
    faqs: [
      { q: 'Can I live normally without a gallbladder?', a: 'Yes. The liver continues to make bile. Your doctor will advise on diet after surgery.' },
      { q: 'Do all gallstones need surgery?', a: 'Stones that cause no symptoms are often only monitored. Surgery is advised when they cause symptoms or complications.' },
    ],
  },
  {
    slug: 'kidney-stone-removal', name: 'Kidney Stone Removal', dept: 'urology',
    summary: 'Small stones may pass with fluids and medicines. Larger or blocking stones can be treated with minimally invasive procedures.',
    symptoms: ['Severe pain in the side or back that may spread to the groin', 'Blood in the urine', 'Nausea or vomiting', 'Burning or frequent urination; fever with pain needs urgent care'],
    causes: ['Not drinking enough water', 'Diet high in salt or certain foods', 'Family history', 'Repeated urinary infections or other medical conditions'],
    options: [
      { t: 'Fluids and medicines', d: 'For small stones that are likely to pass, with pain relief and monitoring.' },
      { t: 'Shock-wave lithotripsy (ESWL)', d: 'Sound waves break the stone from outside the body, for suitable stones.' },
      { t: 'Ureteroscopy and laser, or PCNL', d: 'Telescope-based removal through the urinary tract, or a small keyhole into the kidney for large stones.' },
    ],
    faqs: [
      { q: 'Will every kidney stone need an operation?', a: 'No. Many small stones pass naturally. A urologist will check size and position before advising.' },
      { q: 'Can stones come back?', a: 'They can. Drinking enough water and following diet advice lowers the chance, and your doctor can test for the cause.' },
    ],
  },
  {
    slug: 'prostate-enlargement-treatment', name: 'Prostate Enlargement Treatment', dept: 'urology',
    summary: 'An enlarged prostate is common with age and can make passing urine difficult. Medicines and minimally invasive surgery are available.',
    symptoms: ['Weak or slow urine stream', 'Needing to pass urine many times at night', 'Difficulty starting or feeling the bladder is not empty', 'Sudden inability to pass urine is an emergency'],
    causes: ['Age-related growth of the prostate', 'Hormonal changes', 'Family history'],
    options: [
      { t: 'Medicines', d: 'Tablets that relax the bladder neck or shrink the prostate.' },
      { t: 'Minimally invasive procedures', d: 'Options to reduce obstruction with less recovery, depending on suitability.' },
      { t: 'Endoscopic surgery', d: 'TURP or laser techniques for larger prostates or complications.' },
    ],
    faqs: [
      { q: 'Is an enlarged prostate cancer?', a: 'No, but symptoms can overlap. Your urologist may advise a PSA test and examination to rule out other causes.' },
    ],
  },
  {
    slug: 'knee-replacement', name: 'Knee Replacement', dept: 'orthopaedics',
    summary: 'When arthritis wears away the knee joint and pain limits daily life, replacing the damaged surfaces can restore movement.',
    symptoms: ['Knee pain that continues despite medicines and exercise', 'Stiffness, especially after rest', 'Difficulty with stairs, standing up or walking', 'Bowing of the leg or swelling'],
    causes: ['Osteoarthritis', 'Rheumatoid or other inflammatory arthritis', 'Injury to the joint in the past'],
    options: [
      { t: 'Non-surgical care', d: 'Physiotherapy, weight management, medicines and injections.' },
      { t: 'Partial knee replacement', d: 'Replaces only the damaged part of the knee in selected patients.' },
      { t: 'Total knee replacement', d: 'Replaces the worn surfaces of the whole joint when damage is widespread.' },
    ],
    faqs: [
      { q: 'When is the right time for a knee replacement?', a: 'When pain and stiffness keep you from daily activities and other treatment no longer helps. An orthopaedic surgeon will assess X-rays and your health.' },
      { q: 'What is rehabilitation like?', a: 'Physiotherapy starts soon after surgery. Your team will give a plan suited to you.' },
    ],
  },
  {
    slug: 'laparoscopic-hysterectomy', name: 'Laparoscopic Hysterectomy', dept: 'gynaecology',
    summary: 'Removal of the uterus through small cuts, considered when other treatments have not worked or are not suitable.',
    symptoms: ['Very heavy or prolonged periods', 'Pelvic pain or pressure', 'Large fibroids causing symptoms', 'Anaemia or tiredness from blood loss'],
    causes: ['Fibroids', 'Adenomyosis or endometriosis', 'Other conditions of the uterus found on examination'],
    options: [
      { t: 'Medicines', d: 'Hormonal and non-hormonal treatment to reduce bleeding and pain.' },
      { t: 'Uterus-preserving procedures', d: 'Options such as fibroid removal, where suitable.' },
      { t: 'Laparoscopic hysterectomy', d: 'Keyhole removal of the uterus, usually with a shorter stay than open surgery.' },
    ],
    faqs: [
      { q: 'Is hysterectomy the only option for heavy periods?', a: 'No. Your gynaecologist will discuss medicines and other procedures first, and explain what suits your age, plans and diagnosis.' },
    ],
  },
  {
    slug: 'ivf-treatment', name: 'IVF & Fertility Treatment', dept: 'gynaecology',
    summary: 'Fertility care starts with finding the cause. Treatment ranges from ovulation support to IVF.',
    symptoms: ['Not conceiving after 12 months of trying (6 months if the woman is over 35)', 'Irregular or absent periods', 'Known blocked tubes, endometriosis or low sperm count', 'Previous pregnancy losses'],
    causes: ['Ovulation problems', 'Blocked fallopian tubes', 'Male-factor issues', 'Age, or no clear cause'],
    options: [
      { t: 'Assessment for both partners', d: 'Hormone tests, scans and semen analysis.' },
      { t: 'Ovulation induction and IUI', d: 'First-line treatment for selected couples.' },
      { t: 'IVF / ICSI', d: 'Eggs are fertilised in the laboratory and the embryo is placed in the uterus.' },
    ],
    faqs: [
      { q: 'Do both partners need to be tested?', a: 'Yes. Fertility depends on both partners, so assessment usually includes both.' },
    ],
  },
  {
    slug: 'angioplasty', name: 'Angioplasty & Stenting', dept: 'cardiology',
    summary: 'A procedure to open a narrowed heart artery using a balloon and, usually, a stent.',
    symptoms: ['Chest pain or pressure on exertion', 'Breathlessness', 'Pain spreading to the arm, jaw or back, with sweating — call emergency services at once', 'Unusual tiredness'],
    causes: ['Build-up of fatty plaque in heart arteries', 'High blood pressure, diabetes, high cholesterol', 'Smoking, inactivity, family history'],
    options: [
      { t: 'Medicines and lifestyle', d: 'Controlling risk factors and prescribed medicines.' },
      { t: 'Angioplasty with stent', d: 'Opens a blocked artery through a thin tube, usually via the wrist or groin.' },
      { t: 'Bypass surgery', d: 'Recommended when several arteries are affected, as decided by the heart team.' },
    ],
    faqs: [
      { q: 'How do I know if chest pain is a heart problem?', a: 'Only a doctor can tell. Chest pain with sweating, breathlessness or pain spreading to the arm or jaw is an emergency: call the hospital emergency number.' },
    ],
  },
  {
    slug: 'dialysis', name: 'Dialysis', dept: 'nephrology',
    summary: 'Dialysis does part of the work of the kidneys when they can no longer clean the blood well enough.',
    symptoms: ['Swelling of feet, legs or face', 'Passing much less urine', 'Tiredness, nausea or loss of appetite', 'Breathlessness or itching'],
    causes: ['Diabetes', 'High blood pressure', 'Kidney inflammation or long-term infection', 'Blocked urinary tract or inherited conditions'],
    options: [
      { t: 'Haemodialysis', d: 'Blood is filtered by a machine, usually at the hospital on a regular schedule.' },
      { t: 'Peritoneal dialysis', d: 'Filtering uses the lining of the abdomen; some patients can do this at home with training.' },
      { t: 'Transplant evaluation', d: 'Assessment for kidney transplant where suitable.' },
    ],
    faqs: [
      { q: 'Is dialysis always for life?', a: 'It depends on the cause. Short-term kidney injury may recover; long-term kidney failure usually needs continued dialysis or a transplant.' },
    ],
  },
]

export type Symptom = { slug: string; name: string; hint: string; treatments: string[]; urgent?: string }
export const symptoms: Symptom[] = [
  { slug: 'bleeding-while-passing-stool', name: 'Bleeding while passing stool', hint: 'Often related to piles or a fissure, but needs a proper examination.', treatments: ['piles-surgery', 'fissure-treatment'] },
  { slug: 'lump-in-groin-or-abdomen', name: 'Lump in the groin or abdomen', hint: 'A bulge that grows on standing or coughing may be a hernia.', treatments: ['hernia-surgery'] },
  { slug: 'pain-after-fatty-meals', name: 'Upper-right belly pain after fatty meals', hint: 'Can point to gallstones.', treatments: ['gallbladder-removal'] },
  { slug: 'severe-flank-pain', name: 'Severe pain in the side or back', hint: 'Spreading to the groin, sometimes with blood in the urine.', treatments: ['kidney-stone-removal'] },
  { slug: 'weak-urine-stream', name: 'Weak urine stream, night-time urination', hint: 'Common with an enlarged prostate.', treatments: ['prostate-enlargement-treatment'] },
  { slug: 'knee-pain-on-stairs', name: 'Knee pain on stairs or walking', hint: 'Persistent pain and stiffness can be arthritis.', treatments: ['knee-replacement'] },
  { slug: 'heavy-periods', name: 'Heavy or long periods', hint: 'Can be linked to fibroids or other uterine conditions.', treatments: ['laparoscopic-hysterectomy'] },
  { slug: 'trouble-conceiving', name: 'Difficulty conceiving', hint: 'Assessment of both partners is the first step.', treatments: ['ivf-treatment'] },
  { slug: 'chest-pain-on-exertion', name: 'Chest pain on exertion', hint: 'Needs prompt cardiac assessment.', treatments: ['angioplasty'], urgent: 'If chest pain comes with sweating, breathlessness or pain in the arm or jaw, do not wait: call the hospital emergency number now.' },
  { slug: 'swelling-and-less-urine', name: 'Swelling and passing less urine', hint: 'May indicate kidney problems.', treatments: ['dialysis'] },
]

/* ----------------------------- doctors ----------------------------- */
// Real profiles copied from the existing Sunrise site (see doctorsData.ts); all are at Kochi.
export type BranchDoctor = {
  slug: string; name: string; gender: 'F' | 'M'; dept: string; area: string; quals: string; bio: string
  overview: string[]; highlights: string[]; awards: Awards
  hospital: string; exp: number; langs: string; reg: string; treatments: string[]; photo?: string
}
const deptRules: [RegExp, string][] = [
  [/gynaecolog|obstetric/i, 'gynaecology'], [/plastic/i, 'plastic-surgery'], [/cardio/i, 'cardiology'], [/\bENT\b/, 'ent'], [/dermatolog/i, 'dermatology'],
  [/internal medicine|general medicine|physician/i, 'general-medicine'], [/diabetolog/i, 'diabetology'], [/anaesthesi/i, 'anaesthesiology'],
  [/neurosurg/i, 'neurosurgery'], [/neurolog/i, 'neurology'], [/pulmonolog/i, 'pulmonology'], [/orthopaed/i, 'orthopaedics'], [/family medicine/i, 'family-medicine'],
  [/radiolog/i, 'radiology'], [/gastroenterolog/i, 'gastroenterology'], [/developmental/i, 'developmental-paediatrics'], [/paediatric|neonatolog/i, 'paediatrics'],
  [/patholog/i, 'laboratory-medicine'], [/nephrolog/i, 'nephrology'], [/endocrinolog/i, 'endocrinology'], [/dentist|pedodont/i, 'dentistry'],
  [/psychiatr|psycholog/i, 'psychiatry'], [/intensivist/i, 'critical-care'], [/emergency/i, 'emergency-medicine'], [/physiotherap/i, 'physiotherapy'], [/urolog/i, 'urology'],
]
// Gender is inferred from first names for the filter only; confirm with Sunrise.
const female = new Set(['Sonia', 'Ranjini', 'Manju', 'Neethu', 'Shyma', 'Shikha', 'Sumi', 'Shemini', 'Sheetal', 'Shruthy', 'Beula', 'Neena', 'Aparna', 'Haleema', 'Padmaja', 'Sreedevi', 'Esma', 'Anu', 'Lintu', 'Soumya', 'Blessy', 'Keerthi'])
export type Awards = { core?: string[]; admin?: string[]; acad?: string[]; honours?: string[] }
type Profile = { o: string[]; h?: string[]; a?: Awards }
// Full profile text copied from each doctor's page on the existing site (overview, highlights, awards).
const profiles: Record<string, Profile> = { ...p1, ...p2, ...p3 }
export const allDoctors: BranchDoctor[] = doctorRows.map(([slug, , name, role, quals, exp, langs, bio]) => {
  const dept = deptRules.find(([re]) => re.test(role))?.[1] ?? 'general-medicine'
  return {
    overview: profiles[slug]?.o ?? [], highlights: profiles[slug]?.h ?? [], awards: profiles[slug]?.a ?? {},
    slug, name, gender: female.has(name.replace(/^(Dr\.?|Mr\.?)\s+/, '').split(' ')[0]) ? 'F' : 'M', dept, area: role, quals, bio: bio ? `${name} ${bio}` : '',
    hospital: 'Kochi', exp, langs, reg: 'To be supplied', treatments: departments.find((d) => d.slug === dept)?.treatments ?? [], photo: `doctors-real/${slug}`,
  }
})
export const doctorBySlug = (slug: string) => allDoctors.find((d) => d.slug === slug)
/** Featured on the home page. */
export const featuredDoctors = ['dr-hafeez-rahman-padiyath', 'dr-ranjini-raghavan', 'dr-nasser-yusuf', 'dr-shyma-m-m', 'dr-manjunath-d-s', 'dr-aby-k-koshy', 'dr-varghese-george', 'dr-mohammed-saheer-m-h'].map((s) => doctorBySlug(s)!)

/* ----------------------------- branches ---------------------------- */
export const img = (name: string) => `${import.meta.env.BASE_URL}images/${name}.jpg`

export type Facility = { slug: string; name: string; blurb: string; img: string }
export const facilityList: Facility[] = [
  { slug: 'icu', name: 'ICU / NICU / PICU', blurb: 'Round-the-clock intensive care for adults, newborns and children, with trained nurses and intensivists.', img: 'icu' },
  { slug: 'ot', name: 'OT Complex', blurb: 'Modular operating theatres equipped for laparoscopic and open surgery, with infection-control protocols.', img: 'surgery' },
  { slug: 'lab', name: 'Lab Services', blurb: 'Routine and specialised tests with reports shared by SMS or WhatsApp.', img: 'lab' },
  { slug: 'imaging', name: 'Diagnostic Imaging', blurb: 'X-ray, ultrasound, CT and other imaging services (availability varies by hospital).', img: 'imaging' },
  { slug: 'emergency', name: 'Emergency Care', blurb: 'Emergency department open 24×7 with ambulance support.', img: 'emergency' },
  { slug: 'rooms', name: 'Patient Rooms', blurb: 'Single, twin and general rooms with attendant facilities.', img: 'rooms' },
]

export type BranchInfo = { depts: string[]; facilities: string[]; hours: string; about: string; mapQuery: string; international?: boolean }
const allDepts = departments.map((d) => d.slug)
const allFac = facilityList.map((f) => f.slug)
export const branchInfo: Record<string, BranchInfo> = {
  kochi: { depts: allDepts, facilities: allFac, hours: 'OPD Mon–Sat 8:00 am – 8:00 pm · Emergency 24×7', about: 'Sunrise Kochi, at Kakkanad, is the flagship hospital of the group and is NABH accredited. It brings the full range of departments, intensive care and advanced surgery together on one campus.', mapQuery: 'Sunrise Hospital Kakkanad Kochi', international: true },
  calicut: { depts: ['general-surgery', 'urology', 'orthopaedics', 'gynaecology', 'cardiology', 'paediatrics'], facilities: ['icu', 'ot', 'lab', 'imaging', 'emergency', 'rooms'], hours: 'OPD Mon–Sat 8:00 am – 7:00 pm · Emergency 24×7', about: 'Sunrise Calicut brings multi-speciality care to Kozhikode and north Malabar, with surgery, orthopaedics, women’s health and heart care.', mapQuery: 'Sunrise Hospital Kozhikode', international: true },
  erattupetta: { depts: ['general-surgery', 'orthopaedics', 'gynaecology', 'paediatrics'], facilities: ['icu', 'ot', 'lab', 'emergency', 'rooms'], hours: 'OPD Mon–Sat 8:00 am – 6:00 pm · Emergency 24×7', about: 'Sunrise Erattupetta serves Kottayam district and the hills beyond with core surgical, orthopaedic and women’s and children’s care.', mapQuery: 'Sunrise Hospital Erattupetta' },
  kulanada: { depts: ['general-surgery', 'gynaecology', 'orthopaedics', 'paediatrics'], facilities: ['icu', 'ot', 'lab', 'emergency', 'rooms'], hours: 'OPD Mon–Sat 8:00 am – 6:00 pm · Emergency 24×7', about: 'Sunrise Kulanada brings multi-speciality care to Pathanamthitta district, close to home for families in the region.', mapQuery: 'Sunrise Hospital Kulanada' },
  kanhangad: { depts: ['general-surgery', 'nephrology', 'orthopaedics', 'paediatrics'], facilities: ['icu', 'ot', 'lab', 'imaging', 'emergency', 'rooms'], hours: 'OPD Mon–Sat 8:00 am – 6:00 pm · Emergency 24×7', about: 'Sunrise Kanhangad serves Kasaragod and the northern border districts, including kidney care and dialysis.', mapQuery: 'Sunrise Hospital Kanhangad' },
  changaramkulam: { depts: ['general-surgery', 'gynaecology', 'urology', 'paediatrics'], facilities: ['icu', 'ot', 'lab', 'emergency', 'rooms'], hours: 'OPD Mon–Sat 8:00 am – 6:00 pm · Emergency 24×7', about: 'Sunrise Changaramkulam brings surgery, women’s health and urology to Malappuram district.', mapQuery: 'Sunrise Hospital Changaramkulam' },
}

export const getBranch = (id: string): (Hospital & BranchInfo) | undefined => {
  const h = hospitals.find((x) => x.id === id)
  const b = branchInfo[id]
  return h && b ? { ...h, ...b } : undefined
}
export const branchTel = (h: Hospital) => h.tel ?? GROUP_TEL
export const branchPhone = (h: Hospital) => h.phone ?? GROUP_PHONE
export const branchWa = (h: Hospital) => `https://wa.me/${(h.tel ?? GROUP_TEL).replace('+', '')}`
export const branchDepts = (id: string) => (branchInfo[id]?.depts ?? []).map((s) => departments.find((d) => d.slug === s)!).filter(Boolean)
export const branchTreatments = (id: string) => {
  const set = new Set(branchDepts(id).flatMap((d) => d.treatments))
  return treatments.filter((t) => set.has(t.slug))
}
export const getTreatment = (slug: string) => treatments.find((t) => t.slug === slug)
export const getDept = (slug: string) => departments.find((d) => d.slug === slug)

/* ------------------------------ packages --------------------------- */
export type Aud = 'Patient' | 'International' | 'Employee'
export type Pkg = { aud: Aud[]; name: string; price: string; for: string; items: string[] }
export const allPackages: Pkg[] = [
  { aud: ['Patient', 'International', 'Employee'], name: 'Essential Health Check', price: '1,499', for: 'Adults under 40, yearly baseline', items: ['Complete blood count', 'Fasting blood sugar', 'Lipid profile', 'Liver & kidney function', 'Physician consultation'] },
  { aud: ['Patient', 'International', 'Employee'], name: 'Comprehensive Health Check', price: '3,999', for: 'Adults over 40 or with a family history', items: ['Everything in Essential', 'ECG & echocardiogram', 'Thyroid profile', 'Ultrasound abdomen', 'Chest X-ray', 'Cardiologist & dietitian review'] },
  { aud: ['Patient', 'International'], name: 'Women’s Wellness Check', price: '2,999', for: 'Women of any age', items: ['Everything in Essential', 'Pap smear', 'Breast examination', 'Pelvic ultrasound', 'Gynaecologist consultation'] },
  { aud: ['International'], name: 'International Executive Check', price: 'On request', for: 'Visitors from abroad, completed in one day', items: ['Comprehensive tests', 'Coordinator and interpreter', 'Reports in English', 'Follow-up teleconsultation'] },
  { aud: ['Employee'], name: 'Corporate Group Check', price: 'On request', for: 'Teams of 20 or more, on site or at the hospital', items: ['Basic screening for every employee', 'Aggregate (anonymous) report for HR', 'Optional on-site camp'] },
]

/* -------------------------------- blog ----------------------------- */
export type Post = {
  slug: string; title: string; cat: string; mins: number; date: string; intro: string
  sections: { h: string; p: string }[]; faqs: Faq[]; treatment?: string
}
export const blogCategories = ['Surgery', 'Digestive health', 'Kidney & urology', 'Women’s health', 'Heart health', 'Bones & joints']
export const posts: Post[] = [
  { slug: 'hernia-when-to-operate', title: 'Hernia: when does it need an operation?', cat: 'Surgery', mins: 5, date: '2026-10-02', treatment: 'hernia-surgery',
    intro: 'A hernia is a bulge that appears where the abdominal wall is weak. Many people wait; here is how to think about when to see a surgeon.',
    sections: [
      { h: 'What a hernia feels like', p: 'Most hernias show up as a soft bulge in the groin or abdomen that becomes more obvious when you stand, cough or lift. It may ache or feel heavy by evening.' },
      { h: 'Signs you should not wait', p: 'A hernia that becomes hard, very painful or cannot be pushed back, especially with vomiting, needs emergency care.' },
      { h: 'Keyhole or open repair', p: 'Both use mesh to strengthen the wall. A surgeon chooses based on the size and position of the hernia and your health.' },
    ],
    faqs: [{ q: 'Can a hernia heal with exercise?', a: 'No. Exercise does not close a hernia, and heavy straining may make it worse. See a surgeon for advice.' }] },
  { slug: 'piles-vs-fissure', title: 'Piles or fissure? How to tell the difference', cat: 'Digestive health', mins: 5, date: '2026-09-18', treatment: 'piles-surgery',
    intro: 'Both cause bleeding after passing stool, but they are different conditions with different treatment.',
    sections: [
      { h: 'Pain pattern', p: 'A fissure usually causes sharp pain during and after stool. Piles are often painless unless they are swollen or clotted.' },
      { h: 'Why not to self-diagnose', p: 'Bleeding can have other causes. A short examination by a doctor is the safest way to know.' },
      { h: 'Simple steps that help both', p: 'More fibre, enough water, not straining, and avoiding long periods on the toilet.' },
    ],
    faqs: [{ q: 'When should I see a doctor?', a: 'If bleeding repeats, is heavy, or comes with a change in bowel habit or weight loss, see a doctor soon.' }] },
  { slug: 'kidney-stone-prevention', title: 'Kidney stones: what to drink, what to expect', cat: 'Kidney & urology', mins: 4, date: '2026-09-05', treatment: 'kidney-stone-removal',
    intro: 'Stones are common in warm climates. Hydration is the single most useful habit.',
    sections: [
      { h: 'Symptoms', p: 'Sudden, severe pain in the side or back, sometimes with blood in the urine or nausea.' },
      { h: 'Treatment depends on size', p: 'Small stones may pass with fluids and medicines. Larger ones can be broken or removed with minimally invasive procedures.' },
      { h: 'Reducing the chance of another stone', p: 'Drink enough water through the day, follow the diet advice for your type of stone, and review with a urologist.' },
    ],
    faqs: [{ q: 'How much water should I drink?', a: 'Your doctor will advise based on your health. A common aim is pale-yellow urine through the day.' }] },
  { slug: 'heavy-periods-when-to-see-a-doctor', title: 'Heavy periods: when should you see a doctor?', cat: 'Women’s health', mins: 5, date: '2026-08-21', treatment: 'laparoscopic-hysterectomy',
    intro: 'Heavy periods are common but not something you have to live with.',
    sections: [
      { h: 'What counts as heavy', p: 'Soaking through pads every hour, bleeding for more than a week, passing large clots, or feeling tired and breathless.' },
      { h: 'Common causes', p: 'Fibroids, hormonal changes, and conditions of the uterus lining. A scan and blood tests help find the cause.' },
      { h: 'Treatment choices', p: 'From medicines to procedures that keep the uterus. Your gynaecologist will explain options in plain language.' },
    ],
    faqs: [{ q: 'Does heavy bleeding always need surgery?', a: 'No. Many women improve with medicines. Surgery is one option among several.' }] },
  { slug: 'chest-pain-warning-signs', title: 'Chest pain: warning signs not to ignore', cat: 'Heart health', mins: 4, date: '2026-08-09', treatment: 'angioplasty',
    intro: 'Not all chest pain is the heart, but some of it is. Know the signs that need urgent help.',
    sections: [
      { h: 'Emergency signs', p: 'Pressure or tightness in the chest with sweating, breathlessness, nausea, or pain spreading to the arm, jaw or back.' },
      { h: 'What to do', p: 'Do not drive yourself. Call the hospital emergency number and rest while help arrives.' },
      { h: 'Prevention', p: 'Control blood pressure, sugar and cholesterol, stop smoking, and stay active.' },
    ],
    faqs: [{ q: 'Can acidity feel like heart pain?', a: 'It can. If you are unsure, treat it as urgent and get checked.' }] },
  { slug: 'knee-pain-and-replacement', title: 'Knee pain: exercises, injections or replacement?', cat: 'Bones & joints', mins: 6, date: '2026-07-28', treatment: 'knee-replacement',
    intro: 'Knee arthritis is common. Most people start with non-surgical care.',
    sections: [
      { h: 'First steps', p: 'Weight management, physiotherapy, walking aids and pain medicines can help a long way.' },
      { h: 'When replacement is considered', p: 'When pain and stiffness limit daily life and other treatments no longer help.' },
      { h: 'Recovery', p: 'Physiotherapy begins early. Your surgeon and physiotherapist will plan it with you.' },
    ],
    faqs: [{ q: 'Is knee replacement safe for older adults?', a: 'It depends on overall health. Your doctor will check heart, lungs and other conditions before advising.' }] },
]
export const getPost = (slug: string) => posts.find((p) => p.slug === slug)

/* ---------------------------- international ------------------------ */
export const intlServices = [
  { t: 'Travel assistance', d: 'Airport pick-up, local transport and help with arrival.' },
  { t: 'Visa support', d: 'Medical visa invitation letters and documentation guidance.' },
  { t: 'Insurance partners', d: 'Help with international insurers and direct billing where available.' },
  { t: 'Virtual consultation', d: 'Share reports and speak to a Sunrise doctor before you travel.' },
]
export const regions = [
  { slug: 'middle-east', name: 'Middle East', blurb: 'Dedicated coordinators, Arabic-speaking staff and help with travel from the Gulf to Kerala.' },
  { slug: 'africa', name: 'Africa', blurb: 'Medical visa guidance, airport support and a single point of contact from first enquiry to discharge.' },
  { slug: 'nri-care', name: 'NRI Care', blurb: 'Care for non-resident Keralites visiting home, and a way to arrange treatment for family members here.' },
]
