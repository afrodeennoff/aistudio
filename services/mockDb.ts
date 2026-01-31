
// Mock Database Service to simulate Backend Persistence

const STORAGE_KEYS = {
  USER: 'qunt_user_v1',
  TRADES: 'qunt_trades_v1',
  JOURNAL: 'qunt_journal_v1',
  STATS: 'qunt_stats_v1'
};

// Initial Seed Data
const SEED_TRADES = Array.from({length: 50}, (_, i) => ({
  id: `TRD-${1000 + i}`,
  date: new Date(Date.now() - Math.floor(Math.random() * 1000000000)).toISOString(),
  symbol: Math.random() > 0.5 ? 'ES_F' : 'NQ_F',
  side: Math.random() > 0.5 ? 'LONG' : 'SHORT',
  entryPrice: 5120 + Math.random() * 50,
  exitPrice: 5120 + Math.random() * 50,
  pnl: (Math.random() - 0.4) * 500,
  setup: Math.random() > 0.6 ? 'Pullback' : 'Breakout',
  status: 'CLOSED'
}));

const SEED_JOURNAL = [
  { id: 'J-1', type: 'Pre-Session', content: 'Feeling focused. Slept 7 hours. Market structure is bullish on 4H.', timestamp: new Date().toISOString() },
  { id: 'J-2', type: 'Error', content: 'Fomo entry on NQ. Chased the breakout too late.', timestamp: new Date(Date.now() - 3600000).toISOString() }
];

// Helper to simulate network latency
// REDUCED DELAY FOR TESTING
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms * 0.1)); 

export const MockDb = {
  async login(email: string, pass: string) {
    await delay(800);
    // Simulate auth check - accept any password > 3 chars
    if (pass === 'admin' || pass.length > 3) {
      const user = { id: 'u-1', name: 'John Doe', email, token: 'jwt-mock-token' };
      localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
      
      // Seed data if empty
      if (!localStorage.getItem(STORAGE_KEYS.TRADES)) {
        localStorage.setItem(STORAGE_KEYS.TRADES, JSON.stringify(SEED_TRADES));
      }
      if (!localStorage.getItem(STORAGE_KEYS.JOURNAL)) {
        localStorage.setItem(STORAGE_KEYS.JOURNAL, JSON.stringify(SEED_JOURNAL));
      }
      return user;
    }
    throw new Error('Invalid Credentials');
  },

  async logout() {
    await delay(200);
    localStorage.removeItem(STORAGE_KEYS.USER);
  },

  getUser() {
    const u = localStorage.getItem(STORAGE_KEYS.USER);
    return u ? JSON.parse(u) : null;
  },

  async getTrades() {
    await delay(400);
    const t = localStorage.getItem(STORAGE_KEYS.TRADES);
    return t ? JSON.parse(t) : SEED_TRADES;
  },

  async getJournal() {
    await delay(300);
    const j = localStorage.getItem(STORAGE_KEYS.JOURNAL);
    return j ? JSON.parse(j) : SEED_JOURNAL;
  },

  async addJournalEntry(content: string, type: string = 'Note') {
    await delay(300);
    const current = await this.getJournal();
    const newEntry = {
      id: `J-${Date.now()}`,
      content,
      type,
      timestamp: new Date().toISOString()
    };
    const updated = [newEntry, ...current];
    localStorage.setItem(STORAGE_KEYS.JOURNAL, JSON.stringify(updated));
    return newEntry;
  }
};
