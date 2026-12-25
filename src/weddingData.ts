export interface WeddingInfo {
  groom: string;
  bride: string;
  weddingDate: string;
  weddingDateFormatted: string;
  ceremonyTime: string;
  ceremonyVenue: string;
  ceremonyAddress: string;
  receptionTime: string;
  receptionVenue: string;
  receptionAddress: string;
  dressCode: string;
  rsvpDeadline: string;
  rsvpContact: string;
  rsvpEmail: string;
  invitationMessage: string;
  closingMessage: string;
}

export const WEDDING_DETAILS: WeddingInfo = {
  groom: "Adam Williams",
  bride: "Jamie Anderson",
  weddingDate: "Saturday, 20 June 2027",
  weddingDateFormatted: "JUNE 20, 2027",
  ceremonyTime: "4:30 PM",
  ceremonyVenue: "The Grand Rose Estate",
  ceremonyAddress: "1200 Rosewood Avenue, Beverly Hills, California, USA",
  receptionTime: "7:00 PM",
  receptionVenue: "The Grand Rose Ballroom",
  receptionAddress: "1200 Rosewood Avenue, Beverly Hills, California, USA",
  dressCode: "Black Tie",
  rsvpDeadline: "1 June 2027",
  rsvpContact: "Olivia Williams",
  rsvpEmail: "rsvp@adamandjamie.example",
  invitationMessage:
    "Together with their families, Adam and Jamie joyfully invite you to celebrate their wedding day. Your presence will make their special day even more memorable.",
  closingMessage: "With love, Adam & Jamie. We cannot wait to celebrate with you.",
};

export interface SceneConfig {
  id: number;
  title: string;
  subtitle: string;
  videoSrc: string;
  durationInSeconds: number;
  badge?: string;
  primaryText?: string;
  secondaryText?: string;
  highlightNames?: string;
  details?: {
    label: string;
    value: string;
  }[];
  quote?: string;
  fullCard?: boolean;
}

export const SCENES: SceneConfig[] = [
  {
    id: 1,
    title: "The Opening",
    subtitle: "A Beautiful Beginning",
    videoSrc: "/videos/scene-01-envelope.mp4",
    durationInSeconds: 4.2,
    badge: "AN INVITATION TO CELEBRATE",
    primaryText: "A Beautiful Beginning",
    secondaryText: "An Invitation to Celebrate",
  },
  {
    id: 2,
    title: "The Envelope Opens",
    subtitle: "Treasured Moments",
    videoSrc: "/videos/scene-02-envelope-opening.mp4",
    durationInSeconds: 4.2,
    badge: "CHAPTER ONE",
    quote: "Some moments are meant to be treasured forever.",
  },
  {
    id: 3,
    title: "The Invitation Reveal",
    subtitle: "Together With Their Families",
    videoSrc: "/videos/scene-03-card-reveal.mp4",
    durationInSeconds: 4.2,
    badge: "HONOR OF YOUR PRESENCE",
    primaryText: "Together with their families",
    highlightNames: "ADAM & JAMIE",
  },
  {
    id: 4,
    title: "The Floral Transition",
    subtitle: "Two Hearts One Journey",
    videoSrc: "/videos/scene-04-floral-transition.mp4",
    durationInSeconds: 4.2,
    badge: "LOVE IN BLOOM",
    quote: "Two hearts. One beautiful journey.",
  },
  {
    id: 5,
    title: "The Wedding Rings",
    subtitle: "Together Forever",
    videoSrc: "/videos/scene-05-wedding-rings.mp4",
    durationInSeconds: 4.2,
    badge: "THE PROMISE",
    primaryText: "Together Forever",
    secondaryText: "Two lives, one love, one unforgettable day.",
  },
  {
    id: 6,
    title: "The Venue Reveal",
    subtitle: "The Grand Rose Estate",
    videoSrc: "/videos/scene-06-venue-reveal.mp4",
    durationInSeconds: 4.2,
    badge: "THE DESTINATION",
    primaryText: "THE GRAND ROSE ESTATE",
    secondaryText: "Beverly Hills, California",
  },
  {
    id: 7,
    title: "The Ceremony",
    subtitle: "Sacred Vows",
    videoSrc: "/videos/scene-07-ceremony-aisle.mp4",
    durationInSeconds: 4.2,
    badge: "THE CEREMONY",
    primaryText: "THE WEDDING CEREMONY",
    details: [
      { label: "DATE", value: "Saturday, 20 June 2027" },
      { label: "TIME", value: "4:30 PM" },
      { label: "VENUE", value: "The Grand Rose Estate" },
      { label: "ADDRESS", value: "1200 Rosewood Avenue, Beverly Hills, California" },
    ],
  },
  {
    id: 8,
    title: "The Reception",
    subtitle: "The Celebration Continues",
    videoSrc: "/videos/scene-08-reception-atmosphere.mp4",
    durationInSeconds: 4.2,
    badge: "EVENING GALA",
    primaryText: "THE CELEBRATION CONTINUES",
    details: [
      { label: "COCKTAILS & DINNER", value: "Reception at 7:00 PM" },
      { label: "BALLROOM", value: "The Grand Rose Ballroom" },
      { label: "ATTIRE", value: "Black Tie Dress Code" },
    ],
  },
  {
    id: 9,
    title: "The Grand Invitation",
    subtitle: "Joyfully Invite You",
    videoSrc: "/videos/scene-09-grand-reveal.mp4",
    durationInSeconds: 4.2,
    badge: "CORDIAL INVITATION",
    quote:
      "Together with their families, Adam and Jamie joyfully invite you to celebrate their wedding day. Your presence will make their special day even more memorable.",
    highlightNames: "ADAM & JAMIE",
  },
  {
    id: 10,
    title: "The Final Invitation Card",
    subtitle: "Adam & Jamie",
    videoSrc: "/videos/scene-10-final-invitation.mp4",
    durationInSeconds: 6.0,
    badge: "SAVE THE DATE",
    fullCard: true,
  },
];
