export type Hospital = {
  id: string
  town: string
  ml: string
  district: string
  note: string
  address?: string
  phone?: string
  tel?: string
  nabh?: boolean
  hue: [string, string]
}

export const hospitals: Hospital[] = [
  { id: 'kochi', town: 'Kochi', ml: 'കൊച്ചി', district: 'Kakkanad, Ernakulam', note: 'Flagship hospital · NABH accredited', address: 'Seaport–Airport Road, Kakkanad, Kochi 682 030', phone: '+91 484 266 0000', tel: '+914842660000', nabh: true, hue: ['#00849D', '#062A33'] },
  { id: 'calicut', town: 'Calicut', ml: 'കോഴിക്കോട്', district: 'Kozhikode', note: 'Multi-speciality hospital', hue: ['#F7A600', '#B45F00'] },
  { id: 'erattupetta', town: 'Erattupetta', ml: 'ഈരാറ്റുപേട്ട', district: 'Kottayam', note: 'Multi-speciality hospital', phone: '+91 91889 16855', tel: '+919188916855', hue: ['#006B80', '#0B3A45'] },
  { id: 'changaramkulam', town: 'Changaramkulam', ml: 'ചങ്ങരംകുളം', district: 'Malappuram', note: 'Multi-speciality hospital', hue: ['#F7A600', '#C8102E'] },
  { id: 'kulanada', town: 'Kulanada', ml: 'കുളനട', district: 'Pathanamthitta', note: 'Multi-speciality hospital', phone: '+91 92490 95953', tel: '+919249095953', hue: ['#FFCC00', '#F7A600'] },
  { id: 'kanhangad', town: 'Kanhangad', ml: 'കാഞ്ഞങ്ങാട്', district: 'Kasaragod', note: 'Multi-speciality hospital', hue: ['#0B3A45', '#00849D'] },
]

export const specialities = [
  'Laparoscopic Surgery', 'Obstetrics & Gynaecology', 'Infertility', 'Orthopaedics', 'Cardiology', 'Nephrology', 'Urology',
  'Neurology', 'Gastroenterology', 'Paediatrics', 'ENT', 'Pulmonology', 'Dermatology', 'Emergency Medicine', 'Oncology', 'Physiotherapy',
]

export const finderData = {
  Symptom: ['Chest pain', 'Back pain', 'Irregular periods', 'Knee pain', 'Breathlessness', 'Kidney stone pain', 'Headache', 'Child with fever'],
  Treatment: ['Laparoscopic hysterectomy', 'Gallbladder removal', 'Hernia repair', 'Knee replacement', 'Angioplasty', 'IVF', 'Dialysis', 'Kidney stone removal'],
  Doctor: ['Gynaecologist', 'Orthopaedic surgeon', 'Cardiologist', 'Laparoscopic surgeon', 'Paediatrician', 'Nephrologist'],
} as const

export const packages = [
  { name: 'Essential Health Check', price: '1,499', for: 'Adults under 40, yearly baseline', items: ['Complete blood count', 'Blood sugar (fasting)', 'Lipid profile', 'Liver & kidney function', 'Physician consultation'] },
  { name: 'Comprehensive Health Check', price: '3,999', for: 'Adults over 40 or with a family history', items: ['Everything in Essential', 'ECG & echocardiogram', 'Thyroid profile', 'Ultrasound abdomen', 'Chest X-ray', 'Cardiologist & dietitian review'], featured: true },
  { name: "Women's Wellness Check", price: '2,999', for: 'Women of any age', items: ['Everything in Essential', 'Pap smear', 'Breast examination', 'Pelvic ultrasound', 'Gynaecologist consultation'] },
]

export const articles = [
  { tag: 'Surgery', title: 'Keyhole surgery: what recovery looks like, day by day', mins: 6, lang: 'en' },
  { tag: "Women's health", title: 'When should heavy periods send you to a doctor?', mins: 5, lang: 'en' },
  { tag: 'ആരോഗ്യം', title: 'വൃക്കയിലെ കല്ല്: ലക്ഷണങ്ങളും ചികിത്സയും', mins: 4, lang: 'ml' },
]

export const faqs = [
  { q: 'How do I book an appointment?', a: 'Use Book appointment at the top of any page, call the hospital you want to visit, or message us on WhatsApp. You can pick the hospital, department and doctor, and choose a time that suits you.' },
  { q: 'Which hospital should I go to?', a: 'Pick the hospital nearest to you. Every Sunrise hospital runs 24×7 emergency care. For a specific procedure, the care finder shows which hospitals offer it.' },
  { q: 'Do you accept health insurance?', a: 'Yes. Our hospitals work with major insurers and TPAs for cashless treatment. Bring your insurance card and photo ID; the insurance desk will help with pre-authorisation.' },
  { q: 'Can I get my lab reports online?', a: 'Yes. Reports are shared by SMS or WhatsApp link once ready, and can also be collected at the hospital.' },
  { q: 'I live outside India. Can I get treatment at Sunrise?', a: 'Yes. Send your reports through the international patients form and our team will reply with a treatment plan, an estimate, and help with visa letters, travel and stay.' },
]
