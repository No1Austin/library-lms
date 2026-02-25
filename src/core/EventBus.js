export class EventBus {
  constructor() {
    this.handlers = new Map();
  }

  on(event, handler) {
    if (!this.handlers.has(event)) {
      this.handlers.set(event, new Set());
    }
    this.handlers.get(event).add(handler);
  }

  emit(event, data) {
    const handlers = this.handlers.get(event);
    if (!handlers) return;
    for (const h of handlers) h(data);
  }
}