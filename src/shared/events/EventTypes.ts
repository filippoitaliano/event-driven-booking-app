interface CommandHandler<TResult> {
  onSuccess?: (result: TResult) => void;
  onError?: (error: Error) => void;
}

interface Command<TPayload, TResult> extends CommandHandler<TResult> {
  payload: TPayload;
}

interface CommandWithoutPayload<TResult> extends CommandHandler<TResult> {}

interface DomainEvent<TPayload> {
  payload: TPayload;
  timestamp?: number;
}

interface ErrorEvent<TPayload> {
  payload: TPayload;
  error: Error;
  timestamp?: number;
}

export { Command, CommandWithoutPayload, DomainEvent, ErrorEvent };
