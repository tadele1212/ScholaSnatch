export enum ScholarshipStatus {
  OPEN = "OPEN",
  OPENING_SOON = "OPENING_SOON",
  CLOSED = "CLOSED"
}

export interface Scholarship {
  title: string;
  provider: string;
  country: string;
  amount: string;
  deadline: string;
  status: ScholarshipStatus;
  description: string;
  fieldOfStudy: string[];
  degreeLevel: string;
  matchScore?: number; // Simulated score
}

export interface SearchCriteria {
  degreeLevel: string;
  fieldOfStudy: string;
  targetCountry: string;
}

export interface GroundingChunk {
  web?: {
    uri: string;
    title: string;
  };
}

export interface NewsItem {
  text: string;
  sources: GroundingChunk[];
}
