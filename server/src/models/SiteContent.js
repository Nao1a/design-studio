import mongoose from 'mongoose';

const siteContentSchema = new mongoose.Schema(
  {
    meta: {
      studioName: { type: String, default: 'Biomedical Design Studio' },
      university: { type: String, default: 'School of Biomedical Engineering, College of Technology and Biomedical Engineering (CTBE), Addis Ababa University' },
      tagline: { type: String, default: 'Turning engineering ideas into healthcare solutions' },
      subheadline: { type: String, default: 'Bridging the gap between biomedical engineering education and real healthcare needs at Addis Ababa University.' },
      description: { type: String, default: 'The Biomedical Design Studio Club (BDSC) is a student-led organization established to advance the Biomedical Design Studio at Addis Ababa University as a center for invention education and healthcare innovation.' },
    },
    hero: {
      greetingBadge: { type: String, default: 'Biomedical Design Studio Club (BDSC)' },
      headlineStart: { type: String, default: 'Turning engineering ideas into' },
      headlineHighlight: { type: String, default: 'healthcare solutions' },
      headlineEnd: { type: String, default: '' },
      intro: { type: String, default: 'Bridging the gap between biomedical engineering education and real healthcare needs at Addis Ababa University. The Biomedical Design Studio Club (BDSC) gives students the chance to turn classroom knowledge into practical biomedical products and prototypes.' },
      primaryCta: { type: String, default: 'Meet the team' },
      secondaryCta: { type: String, default: 'Our mission' },
      clinicalBadge: { type: String, default: 'School of Biomedical Engineering • CTBE, AAU' },
      specHighlights: [
        {
          label: { type: String },
          value: { type: String },
        },
      ],
    },
    missionVision: {
      badge: { type: String, default: 'Overview & Purpose' },
      headline: { type: String, default: 'Turning classroom knowledge into practical healthcare solutions' },
      subheadline: { type: String, default: 'The Club bridges the gap between biomedical engineering education and practical healthcare needs. We promote invention, entrepreneurship, interdisciplinary collaboration, technical training, and responsible use of the Biomedical Design Studio.' },
      mission: {
        title: { type: String, default: 'Our Mission' },
        subtitle: { type: String, default: 'Empowering students to build healthcare solutions' },
        description: { type: String, default: 'To empower students with practical engineering skills, mentorship, technical resources, and partnerships to develop innovative solutions that improve healthcare. At the heart of our mission is producing student-led medical devices that can be manufactured and marketed.' },
        points: [{ type: String }],
      },
      vision: {
        title: { type: String, default: 'Our Vision' },
        subtitle: { type: String, default: 'A sustainable, internationally recognized student innovation platform' },
        description: { type: String, default: 'To become a sustainable and internationally recognized student innovation platform that develops skilled biomedical innovators, medical device developers, and healthcare problem-solvers.' },
        points: [{ type: String }],
      },
      coreValues: [
        {
          title: { type: String },
          description: { type: String },
          icon: { type: String, default: 'ShieldCheck' },
        },
      ],
    },
    achievements: {
      badge: { type: String, default: 'Annual Targets' },
      headline: { type: String, default: 'What We Aim to Achieve' },
      subheadline: { type: String, default: 'Our annual targets. These are goals we are working toward.' },
      stats: [
        {
          value: { type: Number },
          suffix: { type: String },
          label: { type: String },
          description: { type: String },
        },
      ],
      timeline: [
        {
          year: { type: String },
          title: { type: String },
          category: { type: String },
          description: { type: String },
          venueOrPartner: { type: String },
          linkText: { type: String },
        },
      ],
    },
    contact: {
      badge: { type: String, default: 'Who Can Join & Contact' },
      headline: { type: String, default: 'Join the Club or Collaborate With Us' },
      subheadline: { type: String, default: 'Membership is primarily open to undergraduate Biomedical Engineering students at CTBE. Students from related disciplines may join specific project teams with approval. New members register and attend the Club orientation.' },
      statusText: { type: String, default: 'New members register and attend the Club orientation' },
      email: { type: String, default: 'ctbedesignstudio@gmail.com' },
      phone: { type: String, default: '' },
      address: { type: String, default: 'School of Biomedical Engineering, College of Technology and Biomedical Engineering (CTBE), Addis Ababa University' },
      labLocation: { type: String, default: 'Biomedical Design Studio, CTBE, Addis Ababa University' },
      officeHours: { type: String, default: 'Mon – Fri: 08:30 – 17:30 EAT' },
      socials: [
        {
          name: { type: String },
          url: { type: String },
          icon: { type: String },
        },
      ],
    },
    footer: {
      tagline: { type: String, default: 'Turning engineering ideas into healthcare solutions — bridging biomedical engineering education and real healthcare needs at Addis Ababa University.' },
      copyright: { type: String, default: '© 2026 Biomedical Design Studio Club (BDSC). All rights reserved.' },
      affiliation: { type: String, default: 'Biomedical Design Studio Club, School of Biomedical Engineering, College of Technology and Biomedical Engineering (CTBE), Addis Ababa University.' },
    },
  },
  { timestamps: true }
);

export const SiteContent = mongoose.model('SiteContent', siteContentSchema);
