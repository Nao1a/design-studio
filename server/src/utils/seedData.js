import { SiteContent } from '../models/SiteContent.js';
import { TeamMember } from '../models/TeamMember.js';

export const seedInitialDatabase = async () => {
  const contentCount = await SiteContent.countDocuments();
  if (contentCount === 0) {
    await SiteContent.create({
      meta: {
        studioName: "Biomedical Design Studio",
        university: "School of Biomedical Engineering, College of Technology and Biomedical Engineering (CTBE), Addis Ababa University",
        tagline: "Turning engineering ideas into healthcare solutions",
        subheadline: "Bridging the gap between biomedical engineering education and real healthcare needs at Addis Ababa University.",
        description: "The Biomedical Design Studio Club (BDSC) is a student-led organization established to advance the Biomedical Design Studio at Addis Ababa University as a center for invention education and healthcare innovation.",
      },
      hero: {
        greetingBadge: "Biomedical Design Studio Club (BDSC)",
        headlineStart: "Turning engineering ideas into",
        headlineHighlight: "healthcare solutions",
        headlineEnd: "",
        intro: "Bridging the gap between biomedical engineering education and real healthcare needs at Addis Ababa University. The Biomedical Design Studio Club (BDSC) gives students the chance to turn classroom knowledge into practical biomedical products and prototypes.",
        primaryCta: "Meet the team",
        secondaryCta: "Our mission",
        scrollCue: "Scroll to explore our mission and team",
        clinicalBadge: "School of Biomedical Engineering • CTBE, AAU",
        specHighlights: [
          { label: "Product Development", value: "2+ Healthcare Products" },
          { label: "Competitions", value: "2+ Annual Challenges" },
          { label: "External Collaboration", value: "5+ Formal Partnerships" },
        ],
      },
      missionVision: {
        badge: "Overview & Purpose",
        headline: "Turning classroom knowledge into practical healthcare solutions",
        subheadline: "The Club bridges the gap between biomedical engineering education and practical healthcare needs. We promote invention, entrepreneurship, interdisciplinary collaboration, technical training, and responsible use of the Biomedical Design Studio.",
        mission: {
          title: "Our Mission",
          subtitle: "Empowering students to build healthcare solutions",
          description: "To empower students with practical engineering skills, mentorship, technical resources, and partnerships to develop innovative solutions that improve healthcare. At the heart of our mission is producing student-led medical devices that can be manufactured and marketed.",
          points: [
            "Student-led medical devices designed, prototyped, and taken toward manufacturing and the market, starting from a real clinical problem.",
            "Practical engineering training through workshops, safety orientation, and equipment training.",
            "Mentorship from a faculty advisor, a studio coordinator, and alumni technical mentors, with design reviews along the way.",
            "Biomedical design challenges and competitions that prepare members to compete.",
          ],
        },
        vision: {
          title: "Our Vision",
          subtitle: "A sustainable, internationally recognized student innovation platform",
          description: "To become a sustainable and internationally recognized student innovation platform that develops skilled biomedical innovators, medical device developers, and healthcare problem-solvers.",
          points: [
            "A recognized home for student-led medical device innovation, known beyond Addis Ababa University.",
            "Student-designed medical devices in real clinical use, helping patients and hospitals.",
            "A new generation of skilled biomedical innovators, medical device developers, and healthcare problem-solvers.",
            "A financially sustainable club, backed by diverse funding sources and strategic partnerships.",
          ],
        },
        coreValues: [
          {
            title: "Safety first",
            description: "Training, permits, and protective equipment before anyone uses machinery.",
            icon: "ShieldCheck",
          },
          {
            title: "Responsibility",
            description: "Careful use of Studio property and club resources.",
            icon: "Cpu",
          },
          {
            title: "Integrity",
            description: "Professionalism, honesty, and respect in everything we do.",
            icon: "HeartPulse",
          },
          {
            title: "Recognition & Collaboration",
            description: "Students are credited for their contributions to inventions and designs across disciplines, committees, and partner institutions.",
            icon: "Sparkles",
          },
        ],
      },
      achievements: {
        badge: "Annual Targets",
        headline: "What We Aim to Achieve",
        subheadline: "Our annual targets. These are goals we are working toward.",
        stats: [
          { value: 2, suffix: "+", label: "Product development", description: "Market-ready, revenue-generating healthcare products." },
          { value: 2, suffix: "+", label: "Competitions", description: "Biomedical design challenges organized each year." },
          { value: 3, suffix: "", label: "Sustainability", description: "Funding sources or strategic partnerships, with 15% membership growth." },
          { value: 5, suffix: "+", label: "External collaboration", description: "Formal partnerships with healthcare, academic, or industry organizations." },
        ],
        timeline: [
          {
            year: "Step 1",
            title: "Identify a problem",
            category: "Partnership",
            description: "Start with a real healthcare need.",
            venueOrPartner: "Clinical Immersion",
          },
          {
            year: "Step 2",
            title: "Submit a proposal",
            category: "Publication",
            description: "Problem, solution, technical design, equipment, and Bill of Materials.",
            venueOrPartner: "Student Project Team",
          },
          {
            year: "Step 3",
            title: "Feasibility review",
            category: "Award",
            description: "Committee and alumni mentors respond within seven business days.",
            venueOrPartner: "Committee & Alumni Mentors",
          },
          {
            year: "Step 4",
            title: "Safety approval",
            category: "Partnership",
            description: "The Studio Coordinator approves facility use and safety.",
            venueOrPartner: "Studio Coordinator",
          },
          {
            year: "Step 5",
            title: "Prototype and test",
            category: "Patent",
            description: "Build, test, and move toward launch.",
            venueOrPartner: "Biomedical Design Studio",
          },
        ],
      },
      contact: {
        badge: "Who Can Join & Contact",
        headline: "Join the Club or Collaborate With Us",
        subheadline: "Membership is primarily open to undergraduate Biomedical Engineering students at CTBE. Students from related disciplines may join specific project teams with approval. New members register and attend the Club orientation.",
        statusText: "New members register and attend the Club orientation",
        email: "ctbedesignstudio@gmail.com",
        phone: "",
        address: "School of Biomedical Engineering, College of Technology and Biomedical Engineering (CTBE), Addis Ababa University",
        labLocation: "Biomedical Design Studio, CTBE, Addis Ababa University",
        officeHours: "Mon – Fri: 08:30 – 17:30 EAT",
        socials: [
          { name: "Mail", url: "mailto:ctbedesignstudio@gmail.com", icon: "Mail" },
        ],
      },
      footer: {
        tagline: "Turning engineering ideas into healthcare solutions — bridging biomedical engineering education and real healthcare needs at Addis Ababa University.",
        copyright: "© 2026 Biomedical Design Studio Club (BDSC). All rights reserved.",
        affiliation: "Biomedical Design Studio Club, School of Biomedical Engineering, College of Technology and Biomedical Engineering (CTBE), Addis Ababa University.",
      },
    });
    console.log('[Seed] Default site content initialized.');
  }

  const teamCount = await TeamMember.countDocuments();
  if (teamCount === 0) {
    await TeamMember.create([
      {
        name: 'Dr. Frehiwot',
        role: 'Head of Department, Biomedical Engineering',
        title: 'Department Head, CTBE',
        bio: 'Leads the Department of Biomedical Engineering at CTBE.',
        specialties: ['Department Leadership', 'Biomedical Engineering'],
        isFounder: true,
        avatar: '',
        displayOrder: 1,
      },
      {
        name: 'Dr. Dawit Assefa',
        role: 'Faculty Advisor',
        title: 'Founding Mentor',
        bio: 'Provides academic and departmental oversight, reviews clinical and ethical considerations, and supports institutional partnerships and funding approvals.',
        specialties: ['Academic Oversight', 'Clinical & Ethical Review'],
        isFounder: true,
        avatar: '',
        displayOrder: 2,
      },
      {
        name: 'Mr. Abraham',
        role: 'Studio Coordinator',
        title: 'Founding Mentor',
        bio: 'Manages Studio facilities, equipment, access, and machinery permits, and gives final workshop safety approvals.',
        specialties: ['Studio Facilities', 'Workshop Safety'],
        isFounder: true,
        avatar: '',
        displayOrder: 3,
      },
      {
        name: 'Mary Seifu',
        role: 'Alumni Technical Mentor',
        title: 'Founding Mentor',
        bio: 'Gives engineering guidance, design reviews, product development advice, and commercialization support.',
        specialties: ['Design Reviews', 'Commercialization'],
        isFounder: true,
        avatar: '',
        displayOrder: 4,
      },
      {
        name: 'Robele Mengu',
        role: 'Alumni Technical Mentor',
        title: 'Founding Mentor',
        bio: 'Gives engineering guidance, design reviews, product development advice, and commercialization support.',
        specialties: ['Design Reviews', 'Product Development'],
        isFounder: true,
        avatar: '',
        displayOrder: 5,
      },
    ]);
  }
};
