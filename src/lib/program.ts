// Preliminary schedule, transcribed from the organizers' program draft.
// Blocks that share a start and end are one slot. Parallel sessions are
// numbered 1 to 17 across the three conference days, left to right.
//
// Each keynote is 50 minutes. The five minutes beyond the 45-minute grid block
// come from the next coffee break, which starts five minutes later and ends
// when the draft said it would. An invited talk sitting between that keynote
// and that coffee break moves with them.
// Day 1 is the exception: the opening ceremony is 10 minutes, so keynote 1
// starts five minutes earlier and the following coffee break keeps its
// original 9:30 start.

export type ProgramSlot = {
  time: string;
  items: string[];
};

export type ProgramDay = {
  id: string;
  title: string;
  date: string;
  slots: ProgramSlot[];
};

export const PROGRAM_DAYS: ProgramDay[] = [
  {
    id: "school",
    title: "School",
    date: "Sunday, 24 January 2027",
    slots: [
      { time: "8:30–9:30", items: ["Registration"] },
      { time: "9:30–10:15", items: ["Opening keynote"] },
      { time: "10:15–10:30", items: ["Break"] },
      { time: "10:30–12:00", items: ["Track A", "Track B"] },
      { time: "12:00–14:00", items: ["Lunch break"] },
      { time: "14:00–15:30", items: ["Workshop 1", "Workshop 2"] },
      { time: "15:30–16:00", items: ["Coffee break"] },
      { time: "16:00–17:30", items: ["Workshop 3", "Workshop 4"] },
    ],
  },
  {
    id: "day-1",
    title: "Day 1",
    date: "Monday, 25 January 2027",
    slots: [
      { time: "8:00–8:30", items: ["Registration"] },
      { time: "8:30–8:40", items: ["Opening ceremony"] },
      { time: "8:40–9:30", items: ["Keynote talk 1"] },
      { time: "9:30–10:30", items: ["Coffee break and poster session"] },
      { time: "10:30–12:00", items: ["Parallel sessions 1 and 2"] },
      { time: "10:30–12:30", items: ["Workshop 1", "Workshop 2"] },
      { time: "12:30–13:30", items: ["Lunch break"] },
      { time: "13:30–14:20", items: ["Keynote talk 2"] },
      { time: "14:20–14:50", items: ["Invited talk 1"] },
      { time: "14:50–15:30", items: ["Coffee break and poster session"] },
      { time: "15:30–17:00", items: ["Parallel sessions 3, 4, 5 and 6"] },
    ],
  },
  {
    id: "day-2",
    title: "Day 2",
    date: "Tuesday, 26 January 2027",
    slots: [
      { time: "8:00–8:30", items: ["Registration"] },
      { time: "8:30–9:20", items: ["Keynote talk 3"] },
      { time: "9:20–9:50", items: ["Invited talk 2"] },
      { time: "9:50–10:30", items: ["Coffee break and poster session"] },
      { time: "10:30–12:00", items: ["Editor roundtable", "Parallel session 7"] },
      { time: "10:30–12:30", items: ["Workshop 3", "Workshop 4"] },
      { time: "12:30–13:30", items: ["Lunch break"] },
      { time: "13:30–14:20", items: ["Keynote talk 4"] },
      { time: "14:20–14:50", items: ["Invited talk 3"] },
      { time: "14:50–15:30", items: ["Coffee break and poster session"] },
      { time: "15:30–17:00", items: ["Panel discussion", "Parallel sessions 8, 9 and 10"] },
    ],
  },
  {
    id: "day-3",
    title: "Day 3",
    date: "Wednesday, 27 January 2027",
    slots: [
      { time: "8:00–8:30", items: ["Registration"] },
      { time: "8:30–9:20", items: ["Keynote talk 5"] },
      { time: "9:20–9:50", items: ["Invited talk 4"] },
      { time: "9:50–10:30", items: ["Coffee break and poster session"] },
      { time: "10:30–12:00", items: ["Parallel sessions 11, 12 and 13"] },
      { time: "10:30–12:30", items: ["Workshop 5"] },
      { time: "12:30–13:30", items: ["Lunch break"] },
      { time: "13:30–14:00", items: ["Invited talk 5"] },
      { time: "14:00–15:15", items: ["Coffee break and poster session"] },
      { time: "15:15–16:45", items: ["Parallel sessions 14, 15, 16 and 17"] },
      { time: "16:45–17:00", items: ["Closing ceremony"] },
    ],
  },
];
