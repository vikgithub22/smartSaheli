export interface Module {
  id: number
  title: string
  description: string
  level: 'beginner' | 'intermediate' | 'advanced'
  duration: string
  lessons: number
  icon: string
  color: string
  topics: string[]
  progress?: number
}

export interface QuizQuestion {
  id: number
  question: string
  options: string[]
  correct: number
  explanation: string
}

export interface Quiz {
  id: string
  title: string
  description: string
  questions: QuizQuestion[]
  topic: string
  icon: string
  color: string
}

export interface Resource {
  id: string
  title: string
  type: 'video' | 'pdf' | 'infographic' | 'guide'
  category: string
  description: string
  size?: string
  duration?: string
  language: string[]
  downloadUrl: string
}

export interface CommunityPost {
  id: string
  author: string
  avatar: string
  shg: string
  content: string
  likes: number
  comments: number
  tags: string[]
  time: string
  isLiked: boolean
}

export interface ScamType {
  id: string
  title: string
  description: string
  warning: string
  howToAvoid: string[]
  color: string
  icon: string
}

export const modules: Module[] = [
  {
    id: 1,
    title: 'Smartphone Basics',
    description: 'Learn to use your smartphone — calls, contacts, camera, and settings.',
    level: 'beginner',
    duration: '2 hours',
    lessons: 8,
    icon: '📱',
    color: 'from-purple-500 to-purple-700',
    topics: ['Making & receiving calls', 'Managing contacts', 'Using the camera', 'WhatsApp basics', 'Phone settings', 'Charging & battery care', 'Installing apps safely', 'Storage management'],
    progress: 100,
  },
  {
    id: 2,
    title: 'Internet Essentials',
    description: 'Understand how the internet works and browse safely.',
    level: 'beginner',
    duration: '1.5 hours',
    lessons: 6,
    icon: '🌐',
    color: 'from-blue-500 to-blue-700',
    topics: ['What is the internet?', 'Using a browser', 'Google search basics', 'Safe website identification', 'Downloading files safely', 'Wi-Fi vs mobile data'],
    progress: 60,
  },
  {
    id: 3,
    title: 'Safe Social Media Usage',
    description: 'Use Facebook, WhatsApp, and Instagram safely and responsibly.',
    level: 'beginner',
    duration: '2.5 hours',
    lessons: 10,
    icon: '💬',
    color: 'from-pink-500 to-pink-700',
    topics: ['WhatsApp privacy settings', 'Facebook safety', 'Recognizing fake news', 'Responsible sharing', 'Blocking & reporting', 'Profile privacy', 'Group safety', 'Cyberbullying prevention'],
    progress: 30,
  },
  {
    id: 4,
    title: 'Digital Payments & UPI Safety',
    description: 'Learn UPI, QR payments, and how to transact safely online.',
    level: 'intermediate',
    duration: '3 hours',
    lessons: 12,
    icon: '💳',
    color: 'from-green-500 to-green-700',
    topics: ['What is UPI?', 'Setting up UPI apps', 'Making payments', 'QR code scanning', 'UPI ID safety', 'Recognizing UPI fraud', 'Transaction history', 'Dispute resolution', 'Net banking basics', 'Safe ATM usage', 'Bank fraud awareness', 'Emergency contact numbers'],
    progress: 0,
  },
  {
    id: 5,
    title: 'Cyber Security Awareness',
    description: 'Protect yourself from online threats, scams, and data theft.',
    level: 'intermediate',
    duration: '2 hours',
    lessons: 8,
    icon: '🔐',
    color: 'from-red-500 to-red-700',
    topics: ['Strong password creation', 'OTP safety', 'Phishing awareness', 'Malware prevention', 'Secure browsing', 'Privacy settings', 'Two-factor authentication', 'Data backup'],
    progress: 0,
  },
  {
    id: 6,
    title: 'Online Shopping Safety',
    description: 'Shop online confidently on Flipkart, Amazon, and Meesho.',
    level: 'intermediate',
    duration: '1.5 hours',
    lessons: 6,
    icon: '🛍️',
    color: 'from-orange-500 to-orange-700',
    topics: ['Trusted shopping sites', 'Reading product reviews', 'Safe payment methods', 'Return & refund policies', 'Avoiding fake sellers', 'Tracking orders'],
    progress: 0,
  },
  {
    id: 7,
    title: 'Government Digital Services',
    description: 'Access DigiLocker, Aadhaar, and government welfare schemes online.',
    level: 'intermediate',
    duration: '3 hours',
    lessons: 10,
    icon: '🏛️',
    color: 'from-teal-500 to-teal-700',
    topics: ['DigiLocker setup', 'Aadhaar services', 'PM Jan Dhan Yojana', 'PMAY scheme', 'Health schemes', 'Women welfare programs', 'e-Shram portal', 'Skill India portal'],
    progress: 0,
  },
  {
    id: 8,
    title: "Women's Digital Rights",
    description: 'Know your rights online and how to seek help when needed.',
    level: 'advanced',
    duration: '2 hours',
    lessons: 8,
    icon: '⚖️',
    color: 'from-violet-500 to-violet-700',
    topics: ['Digital rights & laws', 'Cybercrime reporting', 'Legal protections', 'NCW helpline', 'IT Act basics', 'Online harassment laws', 'Right to privacy', 'Complaint procedures'],
    progress: 0,
  },
]

export const quizzes: Quiz[] = [
  {
    id: 'otp-fraud',
    title: 'OTP Fraud Awareness',
    description: 'Test your knowledge about OTP scams and how to stay safe.',
    topic: 'Cyber Safety',
    icon: '🔐',
    color: 'from-red-500 to-orange-500',
    questions: [
      {
        id: 1,
        question: 'A person calls claiming to be from your bank and asks for your OTP to "verify your account." What should you do?',
        options: ['Share the OTP immediately', 'Ask for their employee ID first, then share', 'Never share the OTP — hang up and call your bank directly', 'Share only the last 4 digits'],
        correct: 2,
        explanation: 'Banks NEVER ask for OTP over phone calls. Always hang up and call the official bank number yourself.',
      },
      {
        id: 2,
        question: 'What does OTP stand for?',
        options: ['One Time Password', 'Original Transfer Pin', 'Official Transaction Permit', 'Online Transfer Protocol'],
        correct: 0,
        explanation: 'OTP stands for One Time Password — a temporary code valid for a single transaction.',
      },
      {
        id: 3,
        question: 'You receive an OTP on your phone but didn\'t initiate any transaction. What does this mean?',
        options: ['Your bank is sending you a gift', 'Someone may be trying to access your account — change your password immediately', 'A routine security check by your bank', 'Your phone has a technical issue'],
        correct: 1,
        explanation: 'An unexpected OTP means someone tried to log in to your account. Change your password and contact your bank.',
      },
      {
        id: 4,
        question: 'Which of these is a safe way to share an OTP?',
        options: ['Via WhatsApp to your friend', 'Via SMS to anyone who asks', 'Only enter it on the official app/website for your own transaction', 'Tell it over the phone to a "bank representative"'],
        correct: 2,
        explanation: 'OTPs should ONLY be entered on the official app or website for your own transaction — never shared with anyone.',
      },
      {
        id: 5,
        question: 'A message says: "Your Aadhaar is blocked. Share OTP to unblock." What should you do?',
        options: ['Share the OTP immediately', 'Ignore — this is a scam message', 'Call the person back', 'Share OTP but ask them not to misuse'],
        correct: 1,
        explanation: 'This is a classic scam. UIDAI never blocks Aadhaar via SMS or asks for OTP. Report this to cybercrime helpline 1930.',
      },
    ],
  },
  {
    id: 'password-safety',
    title: 'Password Safety',
    description: 'Learn how to create and manage strong passwords.',
    topic: 'Cyber Security',
    icon: '🔑',
    color: 'from-blue-500 to-cyan-500',
    questions: [
      {
        id: 1,
        question: 'Which of the following is the STRONGEST password?',
        options: ['password123', 'Priya@2024', 'P@r!y@$h@rm@2024#SHG', '12345678'],
        correct: 2,
        explanation: 'A strong password uses uppercase, lowercase, numbers, and special characters — and is at least 12 characters long.',
      },
      {
        id: 2,
        question: 'How often should you change your banking app password?',
        options: ['Never — keep one password always', 'Every 3-6 months or immediately if suspicious', 'Only when you forget it', 'Every day'],
        correct: 1,
        explanation: 'Change passwords every 3-6 months and immediately if you suspect any breach.',
      },
      {
        id: 3,
        question: 'You should use the same password for all apps because:',
        options: ['It is easier to remember', 'You should NEVER use the same password for all apps', 'Banks recommend this', 'It is more secure'],
        correct: 1,
        explanation: 'Using the same password for everything means that if one app is hacked, all your accounts become vulnerable.',
      },
      {
        id: 4,
        question: 'What is two-factor authentication (2FA)?',
        options: ['Using two different phones', 'An extra security step beyond your password', 'Having two passwords', 'Logging in twice'],
        correct: 1,
        explanation: '2FA adds an extra layer of security — usually an OTP — after you enter your password.',
      },
      {
        id: 5,
        question: 'Your child asks for your phone password to play games. What should you do?',
        options: ['Give them the password', 'Set a separate kids profile with restricted access', 'Never let them use your phone', 'Tell them only when necessary and change it after'],
        correct: 1,
        explanation: 'Use built-in parental controls or a separate kids profile. Never share your main device password unnecessarily.',
      },
    ],
  },
  {
    id: 'upi-safety',
    title: 'UPI & Digital Payment Safety',
    description: 'Protect your money when using UPI, PhonePe, Google Pay.',
    topic: 'Digital Payments',
    icon: '💳',
    color: 'from-green-500 to-emerald-500',
    questions: [
      {
        id: 1,
        question: 'To RECEIVE money via UPI, what do you need to do?',
        options: ['Share your UPI PIN', 'Scan a QR code', 'Enter your UPI ID and share it — no PIN needed', 'Enter bank account number'],
        correct: 2,
        explanation: 'To receive money, you only share your UPI ID. You NEVER need to enter your PIN to receive money.',
      },
      {
        id: 2,
        question: 'Someone sends a QR code and says "scan this to receive ₹5000 as reward." What do you do?',
        options: ['Scan immediately and enter your PIN', 'Refuse — scanning QR codes and entering PIN sends money, it does not receive it', 'Ask for more details first, then scan', 'It is safe as long as the amount is small'],
        correct: 1,
        explanation: 'Scanning a QR code and entering your UPI PIN SENDS money, it never receives it. This is a common scam.',
      },
      {
        id: 3,
        question: 'What should you do if a UPI transaction fails but money is debited?',
        options: ['Immediately retry the payment', 'Wait 3-5 working days — the money usually auto-refunds', 'Make a complaint to cybercrime immediately', 'Try a different UPI app'],
        correct: 1,
        explanation: 'Failed transactions usually auto-refund within 3-5 working days. If not, file a complaint with your bank.',
      },
      {
        id: 4,
        question: 'Which is the safest way to verify a UPI payment request?',
        options: ['Accept all requests from unknown numbers', 'Always verify the recipient\'s UPI ID name before confirming', 'Send money if the amount seems small', 'Accept requests from numbers saved in contacts only'],
        correct: 1,
        explanation: 'Always verify the name shown when you enter someone\'s UPI ID before sending any payment.',
      },
      {
        id: 5,
        question: 'Your UPI PIN should be:',
        options: ['Your date of birth', 'A random number known only to you — never shared', 'The last 4 digits of your Aadhaar', 'Same as your phone lock PIN'],
        correct: 1,
        explanation: 'Your UPI PIN should be a unique number — never your date of birth, Aadhaar, or any personally identifiable number.',
      },
    ],
  },
  {
    id: 'fake-news',
    title: 'Fake News Detection',
    description: 'Learn to identify misinformation and verify news before sharing.',
    topic: 'Social Media',
    icon: '📰',
    color: 'from-yellow-500 to-amber-500',
    questions: [
      {
        id: 1,
        question: 'A WhatsApp message says "COVID vaccine causes death — forwarded as received." What do you do?',
        options: ['Forward to all your contacts immediately', 'Check on government website or credible news before sharing', 'Believe it because it has been forwarded many times', 'Share only in your SHG group'],
        correct: 1,
        explanation: 'Always verify health-related news on official sources like mohfw.gov.in before sharing. Fake health news can be dangerous.',
      },
      {
        id: 2,
        question: 'Which of these is a reliable source for verifying news in India?',
        options: ['A WhatsApp message forwarded 1000 times', 'PIB Fact Check (pibfactcheck.in) or ANI news', 'A Facebook post with many likes', 'A YouTube video from unknown channel'],
        correct: 1,
        explanation: 'PIB Fact Check is the government\'s official fact-checking body. ANI, PTI, and major newspapers are reliable sources.',
      },
      {
        id: 3,
        question: 'A news image shows a flood in "your city" right now. How do you verify?',
        options: ['Immediately share to warn people', 'Use Google reverse image search to check if the image is old or from elsewhere', 'Trust it because it looks real', 'Forward but add "I am not sure"'],
        correct: 1,
        explanation: 'Reverse image search can reveal if a photo is old or from a different event. Never share unverified disaster news.',
      },
      {
        id: 4,
        question: 'What does "forwarded many times" label on WhatsApp mean?',
        options: ['The message is definitely true', 'The message has been shared widely — verify before trusting', 'The message is from a government source', 'You should forward it too'],
        correct: 1,
        explanation: 'The "forwarded many times" label means the message has been widely spread — it does not indicate the message is true.',
      },
      {
        id: 5,
        question: 'A message promises "Free gas cylinder to all women — apply in 2 hours or miss out." This is likely:',
        options: ['A real government scheme — apply fast', 'A scam using urgency to make you act without thinking', 'From PM Modi directly', 'Safe to apply as the benefit is free'],
        correct: 1,
        explanation: 'Real government schemes have proper official channels and do not create artificial urgency. Always verify at india.gov.in.',
      },
    ],
  },
  {
    id: 'whatsapp-privacy',
    title: 'WhatsApp Privacy Settings',
    description: 'Secure your WhatsApp and protect your personal information.',
    topic: 'Social Media',
    icon: '💬',
    color: 'from-teal-500 to-green-500',
    questions: [
      {
        id: 1,
        question: 'Who should be able to see your WhatsApp profile photo?',
        options: ['Everyone', 'My Contacts only (people you have saved)', 'Nobody', 'All WhatsApp users'],
        correct: 1,
        explanation: 'Set your profile photo to "My Contacts" to prevent strangers from seeing your photo.',
      },
      {
        id: 2,
        question: 'What does "Last seen" on WhatsApp reveal?',
        options: ['Your current location', 'The last time you were active on WhatsApp', 'Your phone number', 'Your real name'],
        correct: 1,
        explanation: '"Last seen" shows when you were last active. You can hide this in Settings > Privacy > Last seen.',
      },
      {
        id: 3,
        question: 'An unknown person is added to your WhatsApp group. What should you do?',
        options: ['Welcome them and share all group information', 'Ask group admin who added them — remove if unknown', 'Leave the group immediately', 'Share your contact details'],
        correct: 1,
        explanation: 'Ask your group admin to verify unknown members. Group admins can control who can add members in group settings.',
      },
      {
        id: 4,
        question: 'WhatsApp end-to-end encryption means:',
        options: ['WhatsApp can read all your messages', 'Only you and the recipient can read your messages', 'Your messages are stored on WhatsApp servers', 'Government can access your messages anytime'],
        correct: 1,
        explanation: 'End-to-end encryption means only the sender and receiver can read the messages — not even WhatsApp.',
      },
      {
        id: 5,
        question: 'You receive a message saying "Your WhatsApp will expire, send this code to continue using." What is this?',
        options: ['A genuine WhatsApp notification', 'A scam trying to steal your WhatsApp verification code', 'A routine update message', 'A message from WhatsApp support'],
        correct: 1,
        explanation: 'WhatsApp never expires and never asks for codes via messages. This is a classic account takeover scam.',
      },
    ],
  },
]

export const scams: ScamType[] = [
  {
    id: 'otp-scam',
    title: 'OTP Scam',
    description: 'Fraudster calls pretending to be from your bank, TRAI, or government. They claim your account will be blocked and ask for your OTP to "verify."',
    warning: 'No legitimate organization will EVER ask for your OTP on a call.',
    howToAvoid: ['Never share OTP with anyone on call', 'Hang up and call the official number', 'Report to 1930 (Cybercrime helpline)', 'Block and report the number'],
    color: 'from-red-500 to-rose-600',
    icon: '📵',
  },
  {
    id: 'loan-scam',
    title: 'Instant Loan Scam',
    description: 'Fake loan apps promise instant loans at very low interest. They collect your personal documents and then demand large "processing fees" upfront.',
    warning: 'Legitimate lenders never ask for fees before approving a loan.',
    howToAvoid: ['Only use RBI-registered lenders', 'Never pay any upfront fee', 'Check app reviews on Play Store', 'Verify NBFC license on RBI website'],
    color: 'from-orange-500 to-amber-600',
    icon: '💰',
  },
  {
    id: 'lottery-scam',
    title: 'Lottery / Prize Scam',
    description: 'You receive a call, SMS, or message saying you have won a lottery, free smartphone, or cash prize. They ask for your bank details or a "registration fee."',
    warning: 'You cannot win a lottery you never entered. These are always scams.',
    howToAvoid: ['Ignore all unsolicited prize messages', 'Never pay any "tax" or "fee" to claim prize', 'Do not share bank details', 'Report to 1930'],
    color: 'from-yellow-500 to-orange-600',
    icon: '🎰',
  },
  {
    id: 'kyc-scam',
    title: 'KYC Update Scam',
    description: 'A message or call claims your bank/wallet KYC is expired. They send a link to a fake website or ask you to install a remote access app to "complete KYC."',
    warning: 'Banks complete KYC through official branches or their verified apps only.',
    howToAvoid: ['Visit your bank branch for KYC', 'Never install apps from links received via SMS/WhatsApp', 'Do not share Aadhaar/PAN photos on WhatsApp', 'Verify via official bank app only'],
    color: 'from-blue-500 to-indigo-600',
    icon: '🪪',
  },
  {
    id: 'qr-scam',
    title: 'QR Code Fraud',
    description: 'Scammer sends a QR code saying "scan this to receive your payment" or "scan to get cashback." Scanning and entering PIN actually SENDS money to them.',
    warning: 'Scanning a QR code and entering your PIN ALWAYS sends money — it never receives money.',
    howToAvoid: ['Never enter UPI PIN after scanning unknown QR codes', 'To receive money, share your UPI ID only', 'Verify the amount shown after scanning', 'Contact police at 100 if defrauded'],
    color: 'from-purple-500 to-violet-600',
    icon: '📸',
  },
  {
    id: 'job-scam',
    title: 'Fake Job / Work From Home Scam',
    description: 'Messages offer high-paying work-from-home jobs requiring you to "like YouTube videos" or do simple tasks. They initially pay small amounts, then ask for investment and disappear.',
    warning: 'Legitimate employers never ask for money as a prerequisite to employment.',
    howToAvoid: ['Never pay for a job opportunity', 'Verify company registration', 'Check reviews on Glassdoor or LinkedIn', 'Report to cybercrime.gov.in'],
    color: 'from-teal-500 to-cyan-600',
    icon: '💼',
  },
]

export const communityPosts: CommunityPost[] = [
  {
    id: '1',
    author: 'Savita Devi',
    avatar: 'SD',
    shg: 'Nari Shakti SHG, Pune',
    content: 'Aaj maine pehli baar UPI se payment kiya! Bahut aasaan laga. Smart Saheli ke Digital Payments module ne mujhe sab kuch sikhaya. Dhanyavaad! 🙏',
    likes: 47,
    comments: 12,
    tags: ['Digital Payments', 'UPI', 'Success Story'],
    time: '2 hours ago',
    isLiked: false,
  },
  {
    id: '2',
    author: 'Meera Krishnan',
    avatar: 'MK',
    shg: 'Mahila Unnati SHG, Chennai',
    content: 'WARNING: I received a call today saying my SIM card will be blocked unless I share an OTP. I knew this was a scam because of the Cyber Safety module here! Reported to 1930. Stay alert sisters! 💪',
    likes: 89,
    comments: 34,
    tags: ['Cyber Safety', 'Scam Alert', 'Warning'],
    time: '5 hours ago',
    isLiked: true,
  },
  {
    id: '3',
    author: 'Rekha Patil',
    avatar: 'RP',
    shg: 'Swalamban SHG, Nashik',
    content: 'Our SHG completed the Government Digital Services module today! We learned how to access DigiLocker and download Aadhaar. Our trainer Anita ji was wonderful. Feeling so empowered! 🌟',
    likes: 63,
    comments: 19,
    tags: ['Government Services', 'DigiLocker', 'SHG Achievement'],
    time: '1 day ago',
    isLiked: false,
  },
  {
    id: '4',
    author: 'Anita Kumari',
    avatar: 'AK',
    shg: 'Jyoti SHG, Patna',
    content: 'Does anyone know how to change WhatsApp privacy settings? My profile photo is visible to everyone and I want to limit it to contacts only. Please help! 🙏',
    likes: 15,
    comments: 28,
    tags: ['WhatsApp', 'Privacy', 'Question'],
    time: '1 day ago',
    isLiked: false,
  },
  {
    id: '5',
    author: 'Durga Bai',
    avatar: 'DB',
    shg: 'Pragati SHG, Bhopal',
    content: 'Completed my Smartphone Basics certificate! 🎉 3 months ago I did not know how to even take a photo. Now I help other women in my village. Technology is not for men only — it is for all of us!',
    likes: 124,
    comments: 47,
    tags: ['Certificate', 'Milestone', 'Empowerment', 'Success Story'],
    time: '2 days ago',
    isLiked: true,
  },
]

export const resources: Resource[] = [
  {
    id: 'r1',
    title: 'Cybercrime Reporting Guide',
    type: 'pdf',
    category: 'Safety',
    description: 'Step-by-step guide to report cybercrime at cybercrime.gov.in',
    size: '2.4 MB',
    language: ['English', 'Hindi', 'Marathi'],
    downloadUrl: '#',
  },
  {
    id: 'r2',
    title: 'UPI Safety Tips',
    type: 'infographic',
    category: 'Digital Payments',
    description: 'Visual guide on safe UPI practices and common frauds to avoid.',
    size: '1.1 MB',
    language: ['English', 'Hindi', 'Tamil', 'Bengali'],
    downloadUrl: '#',
  },
  {
    id: 'r3',
    title: 'How to Use DigiLocker',
    type: 'video',
    category: 'Government Services',
    description: 'Video tutorial on setting up and using DigiLocker for your documents.',
    duration: '12 minutes',
    language: ['Hindi', 'English'],
    downloadUrl: '#',
  },
  {
    id: 'r4',
    title: 'WhatsApp Privacy Checklist',
    type: 'pdf',
    category: 'Social Media',
    description: 'Printable checklist for configuring all WhatsApp privacy settings.',
    size: '800 KB',
    language: ['English', 'Hindi', 'Marathi', 'Tamil'],
    downloadUrl: '#',
  },
  {
    id: 'r5',
    title: 'Women Digital Rights Handbook',
    type: 'guide',
    category: 'Rights & Legal',
    description: 'Comprehensive guide to women\'s digital rights, laws, and how to seek help.',
    size: '4.2 MB',
    language: ['English', 'Hindi'],
    downloadUrl: '#',
  },
  {
    id: 'r6',
    title: 'Password Safety Workshop Kit',
    type: 'pdf',
    category: 'Cyber Security',
    description: 'Complete trainer kit for conducting password safety workshops in SHGs.',
    size: '3.1 MB',
    language: ['English', 'Hindi', 'Marathi'],
    downloadUrl: '#',
  },
  {
    id: 'r7',
    title: 'Fake News Identification Workshop',
    type: 'video',
    category: 'Social Media',
    description: 'Training video on identifying fake news on WhatsApp and Facebook.',
    duration: '18 minutes',
    language: ['Hindi', 'Tamil', 'Bengali'],
    downloadUrl: '#',
  },
  {
    id: 'r8',
    title: 'Government Schemes for Women',
    type: 'infographic',
    category: 'Government Services',
    description: 'Visual guide to key government welfare schemes for women in India.',
    size: '2.8 MB',
    language: ['English', 'Hindi', 'Marathi', 'Tamil', 'Bengali'],
    downloadUrl: '#',
  },
]

export const dashboardStats = {
  weeklyProgress: [
    { day: 'Mon', hours: 1.5 },
    { day: 'Tue', hours: 2 },
    { day: 'Wed', hours: 0.5 },
    { day: 'Thu', hours: 2.5 },
    { day: 'Fri', hours: 1 },
    { day: 'Sat', hours: 3 },
    { day: 'Sun', hours: 1.5 },
  ],
  quizPerformance: [
    { name: 'OTP Fraud', score: 85 },
    { name: 'Password Safety', score: 90 },
    { name: 'UPI Safety', score: 75 },
    { name: 'Fake News', score: 95 },
    { name: 'WhatsApp', score: 80 },
  ],
  moduleCompletion: [
    { name: 'Smartphone Basics', completed: true },
    { name: 'Internet Essentials', completed: true },
    { name: 'Safe Social Media', completed: false },
    { name: 'Digital Payments', completed: false },
    { name: 'Cyber Security', completed: false },
  ],
}

export const safetyTips = [
  { icon: '🔐', title: 'Never Share OTP', tip: 'Your OTP is like your ATM PIN. Never share it with anyone, not even bank officials.' },
  { icon: '🔒', title: 'Use Strong Passwords', tip: 'Use a mix of letters, numbers, and symbols. Change passwords every 3 months.' },
  { icon: '🔗', title: 'Verify Links Before Clicking', tip: 'Hover over links to see the actual URL. Avoid clicking shortened links from unknown senders.' },
  { icon: '📱', title: 'Enable Phone Lock', tip: 'Always use a PIN, pattern, or fingerprint lock on your phone to protect your data.' },
  { icon: '🚨', title: 'Report Suspicious Activity', tip: 'Call 1930 (cybercrime helpline) or visit cybercrime.gov.in to report fraud immediately.' },
  { icon: '🛡️', title: 'Update Your Apps', tip: 'Keep your phone OS and apps updated. Updates fix security holes that criminals exploit.' },
]
