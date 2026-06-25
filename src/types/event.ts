// EXPORTS: IEvent, EventType, EventStatus, EventDifficulty

export type EventType = 'race' | 'challenge' | 'camp' | 'training' | 'festival';

export type EventStatus = 'upcoming' | 'registration' | 'ongoing' | 'finished' | 'cancelled';

export type EventDifficulty = 'beginner' | 'intermediate' | 'advanced' | 'expert';

export interface IEvent {
  id: string;
  title: string;
  type: EventType;
  status: EventStatus;
  difficulty: EventDifficulty;
  coverImage: string;
  location: string;
  dateRange: string;
  price: number;
  maxParticipants: number;
  currentParticipants: number;
  organizer: string;
  description: string;
  highlights: string[];
  schedule: IEventDay[];
  tags: string[];
  rating: number;
  reviewCount: number;
}

export interface IEventDay {
  day: number;
  title: string;
  activities: string[];
  distance?: string;
  elevation?: string;
}
