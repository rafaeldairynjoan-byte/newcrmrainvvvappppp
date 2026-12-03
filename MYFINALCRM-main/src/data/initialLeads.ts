import { Lead, CallResultCount, FollowUpTaskKPIs } from '../types';

// Fresh start: no leads are pre-loaded. Add them with "New Lead" or "Import Leads".
export const INITIAL_LEADS: Lead[] = [];

export const INITIAL_CALL_RESULTS: CallResultCount = {
  'Completed': { Rain: 0, Jah: 0, Jen: 0, David: 0, total: 0 },
  'VM': { Rain: 0, Jah: 0, Jen: 0, David: 0, total: 0 },
  'Not Interested - 30 Days': { Rain: 0, Jah: 0, Jen: 0, David: 0, total: 0 },
  'Not Interested - 60 Days': { Rain: 0, Jah: 0, Jen: 0, David: 0, total: 0 },
  'Not Interested - 90 Days': { Rain: 0, Jah: 0, Jen: 0, David: 0, total: 0 },
  'Not Ready to Sell - 30 Days': { Rain: 0, Jah: 0, Jen: 0, David: 0, total: 0 },
  'Not Ready to Sell - 60 Days': { Rain: 0, Jah: 0, Jen: 0, David: 0, total: 0 },
  'Not Ready to Sell - 90 Days': { Rain: 0, Jah: 0, Jen: 0, David: 0, total: 0 },
  'WRONG #': { Rain: 0, Jah: 0, Jen: 0, David: 0, total: 0 },
  'ANS MACHINE': { Rain: 0, Jah: 0, Jen: 0, David: 0, total: 0 },
  'RINGING ONLY': { Rain: 0, Jah: 0, Jen: 0, David: 0, total: 0 },
  'DNC': { Rain: 0, Jah: 0, Jen: 0, David: 0, total: 0 },
  'DC/ NOT A WORKING #': { Rain: 0, Jah: 0, Jen: 0, David: 0, total: 0 },
  'Spanish': { Rain: 0, Jah: 0, Jen: 0, David: 0, total: 0 },
  'CANNOT BE DIALED / NOT IN SERVICE': { Rain: 0, Jah: 0, Jen: 0, David: 0, total: 0 },
  'HUNG UP': { Rain: 0, Jah: 0, Jen: 0, David: 0, total: 0 },
  'Interested': { Rain: 0, Jah: 0, Jen: 0, David: 0, total: 0 },
  'Interested - Has Asking Price': { Rain: 0, Jah: 0, Jen: 0, David: 0, total: 0 },
  'CALLBACK': { Rain: 0, Jah: 0, Jen: 0, David: 0, total: 0 },
  'NO ANSWER': { Rain: 0, Jah: 0, Jen: 0, David: 0, total: 0 },
  'LISTED ON MLS': { Rain: 0, Jah: 0, Jen: 0, David: 0, total: 0 },
  'BEEP/FAX TONE': { Rain: 0, Jah: 0, Jen: 0, David: 0, total: 0 },
};

export const INITIAL_FOLLOWUP_TASK_CALLS: FollowUpTaskKPIs = {
  Jen: 0,
  Jah: 0,
  Rain: 0,
  David: 0,
};
