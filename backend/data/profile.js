export const professorProfile = {
  name: "Anjali Deshmukh",
  designation: "Professor of Computer Science",
  qualifications: [
    "PhD Computer Science, MIT (2015)",
    "MS Computer Science, Stanford (2011)", 
    "BTech Computer Engineering, IIT Bombay (2009)"
  ],
  subjects: [
    "Algorithms I & II (CS301/302)",
    "Machine Learning (CS451)",
    "Database Systems (CS421)",
    "Distributed Systems (CS520)",
    "Advanced AI (CS551)"
  ],
  experience: "10+ years teaching | 25+ research publications | Google Research Fellow (2020-22)",
  researchAreas: [
    "Federated Learning & Privacy",
    "Distributed Machine Learning",
    "Scalable Graph Algorithms",
    "AI for Healthcare"
  ],
  publications: [
    "research papers", "publications list", "professor papers", "research publications"
  ]
,  
  email: "anjali.deshmukh@university.edu"
};

export const getProfileAnswer = (intent, profile) => {
  switch (intent) {
    case 'publications':
      return `Dr. ${profile.name}'s key publications & research:\n\n${profile.researchAreas.map((area, i) => `• ${area}`).join('\n')}\n\nView full list in Publications page.`;
    
    case 'research':
      return `Research Areas: ${profile.researchAreas.join(', ')}. Key contributions in federated learning (fedhealth.pdf) and graph scaling (graphscale.pdf).`;
    
    case 'contact':

      return `Contact Dr. ${profile.name}: ${profile.email}`;
    
    case 'subjects':

      return `Courses taught: ${profile.subjects.join(', ')}. Check Teaching section for materials.`;
    
    case 'qualifications':
      return `${profile.qualifications.join(', ')}.`;
    
    case 'profile':
      return `Dr. ${profile.name} is ${profile.designation} with ${profile.experience}. Key research: ${profile.researchAreas.join(', ')}.`;
      
      
    case 'publications':
      return `Dr. Deshmukh has ${profile.publications.length} key publications. Recent: ${profile.publications.slice(0,3).join(', ')}...`;
      
    default:
      return `Dr. ${profile.name}, ${profile.designation}. ${profile.experience}`;
  }
};

