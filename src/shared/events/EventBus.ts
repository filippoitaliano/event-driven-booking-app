type Handler<T = unknown> = (payload: T) => void | Promise<void>;

interface GlobalEventMap {}

class EventBusClass {
  private handlers = new Map<string, Set<Handler<unknown>>>();

  on<K extends keyof GlobalEventMap>(event: K, handler: Handler<GlobalEventMap[K]>): () => void;
  on<T = unknown>(event: string, handler: Handler<T>): () => void;
  on(event: string, handler: Handler<unknown>): () => void {
    if (!this.handlers.has(event)) {
      this.handlers.set(event, new Set());
    }
    this.handlers.get(event)!.add(handler);
    return () => this.off(event, handler);
  }

  off(event: string, handler: Handler<unknown>): void {
    this.handlers.get(event)?.delete(handler);
  }

  emit<K extends keyof GlobalEventMap>(event: K, payload: GlobalEventMap[K]): Promise<void>;
  emit<T = unknown>(event: string, payload: T): Promise<void>;
  async emit(event: string, payload: unknown): Promise<void> {
    const eventHandlers = this.handlers.get(event);
    if (!eventHandlers) return;
    await Promise.all(Array.from(eventHandlers).map((h) => h(payload)));
  }

  emitAsync<K extends keyof GlobalEventMap>(event: K, payload: GlobalEventMap[K]): void;
  emitAsync<T = unknown>(event: string, payload: T): void;
  emitAsync(event: string, payload: unknown): void {
    this.emit(event, payload).catch((err) => {
      console.error(`[EventBus] Error in handler for "${event}":`, err);
    });
  }
}

const EventBus = new EventBusClass();

export { EventBus, Handler, GlobalEventMap };
