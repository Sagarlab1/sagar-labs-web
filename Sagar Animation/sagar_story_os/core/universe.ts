import { ICharacterStore } from '../db/character_store.js';

export interface UniverseEvent {
  timeIndex: number;
  eventName: string;
  locationName: string;
  description: string;
}

export class UniverseEngine {
  constructor(private store: ICharacterStore) {}

  async setRule(ruleKey: string, ruleContent: string): Promise<void> {
    await this.store.saveUniverseState(`rule_${ruleKey}`, ruleContent);
  }

  async getRule(ruleKey: string): Promise<string | null> {
    return this.store.getUniverseState(`rule_${ruleKey}`);
  }

  async setLocation(locName: string, description: string): Promise<void> {
    await this.store.saveUniverseState(`loc_${locName}`, description);
  }

  async setTechnology(techKey: string, description: string): Promise<void> {
    await this.store.saveUniverseState(`tech_${techKey}`, description);
  }

  async getTechnology(techKey: string): Promise<string | null> {
    return this.store.getUniverseState(`tech_${techKey}`);
  }

  async addEvent(event: UniverseEvent): Promise<void> {
    const key = `event_${event.timeIndex}_${event.eventName.replace(/\s+/g, '_')}`;
    await this.store.saveUniverseState(key, JSON.stringify(event));
  }
}

