export type PersonaId = 'anshuman' | 'abhimanyu' | 'kshitij';

export interface Persona {
  id: PersonaId;
  name: string;
  title: string;
  avatarUrl: string;
  color: string;
  suggestions: string[];
}

export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
}

export const PERSONAS: Record<PersonaId, Persona> = {
  anshuman: {
    id: 'anshuman',
    name: 'Anshuman Singh',
    title: 'Co-founder, Scaler',
    avatarUrl: '/anshuman.jpg', // We can just use initials if no image
    color: 'var(--persona-anshuman)',
    suggestions: [
      "What is the 'North Star' metric?",
      "How do I approach a complex system design problem?",
      "Why is mentorship so important?"
    ]
  },
  abhimanyu: {
    id: 'abhimanyu',
    name: 'Abhimanyu Saxena',
    title: 'Co-founder, Scaler',
    avatarUrl: '/abhimanyu.jpg',
    color: 'var(--persona-abhimanyu)',
    suggestions: [
      "How should I communicate a tough decision to my team?",
      "What are the core values a startup needs?",
      "How do we build consensus at work?"
    ]
  },
  kshitij: {
    id: 'kshitij',
    name: 'Kshitij Mishra',
    title: 'Head of Curriculum, Scaler',
    avatarUrl: '/kshitij.jpg',
    color: 'var(--persona-kshitij)',
    suggestions: [
      "I'm stuck on Dynamic Programming, any tips?",
      "How do I break down this Graph problem?",
      "What is the best way to practice DSA?"
    ]
  }
};
