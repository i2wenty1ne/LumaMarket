import { makeAutoObservable, observable, runInAction } from 'mobx';

import type {
  AnalyticsEvent,
  AnalyticsPayload,
} from '@/features/analytics/model/analytics';

import { fakeBackendApi } from '@/shared/api/fakeBackendApi';

export class AnalyticsStore {
  events: AnalyticsEvent[] = [];

  constructor(
    private readonly sendAnalyticsEvent = fakeBackendApi.sendAnalyticsEvent,
  ) {
    makeAutoObservable(
      this,
      {
        events: observable.shallow,
      },
      { autoBind: true },
    );
  }

  get lastEvent(): AnalyticsEvent | undefined {
    return this.events[0];
  }

  get successCount(): number {
    return this.events.filter(event => event.status === 'success').length;
  }

  get failedCount(): number {
    return this.events.filter(event => event.status === 'failed').length;
  }

  get pendingCount(): number {
    return this.events.filter(event => event.status === 'pending').length;
  }

  async trackOrderDraftChanged(payload: AnalyticsPayload) {
    const event: AnalyticsEvent = {
      id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
      createdAt: Date.now(),
      payload,
      status: 'pending',
    };

    this.events = [event, ...this.events].slice(0, 8);

    try {
      await this.sendAnalyticsEvent(payload);

      runInAction(() => {
        this.updateEvent(event.id, {
          status: 'success',
        });
      });
    } catch (error) {
      runInAction(() => {
        this.updateEvent(event.id, {
          status: 'failed',
          errorMessage:
            error instanceof Error ? error.message : 'Analytics request failed',
        });
      });
    }
  }

  private updateEvent(
    eventId: string,
    patch: Pick<AnalyticsEvent, 'status'> & Partial<AnalyticsEvent>,
  ) {
    this.events = this.events.map(event =>
      event.id === eventId
        ? {
            ...event,
            ...patch,
          }
        : event,
    );
  }
}
