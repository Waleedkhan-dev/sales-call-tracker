export type MetricKey =
  | "callsMade"
  | "conversations"
  | "fullPitch"
  | "interested"
  | "notInterested"
  | "bookedCalls"
  | "followUps"
  | "closedWon"
  | "closedLost"
  | "nurture";

export type DailyEntry = {
  id: string;
  date: string;
  callsMade: number;
  conversations: number;
  fullPitch: number;
  interested: number;
  notInterested: number;
  bookedCalls: number;
  followUps: number;
  closedWon: number;
  closedLost: number;
  nurture: number;
};

export const METRIC_LABELS: Record<MetricKey, string> = {
  callsMade: "Calls Made",
  conversations: "Conversations",
  fullPitch: "Full Pitch Done",
  interested: "Interested",
  notInterested: "Not Interested",
  bookedCalls: "Booked Calls",
  followUps: "Follow Ups",
  closedWon: "Closed Won",
  closedLost: "Closed Lost",
  nurture: "Nurture",
};

export const METRIC_ORDER: MetricKey[] = [
  "callsMade",
  "conversations",
  "fullPitch",
  "interested",
  "notInterested",
  "bookedCalls",
  "followUps",
  "closedWon",
  "closedLost",
  "nurture",
];

export function emptyEntry(date: string): DailyEntry {
  return {
    id: date,
    date,
    callsMade: 0,
    conversations: 0,
    fullPitch: 0,
    interested: 0,
    notInterested: 0,
    bookedCalls: 0,
    followUps: 0,
    closedWon: 0,
    closedLost: 0,
    nurture: 0,
  };
}
