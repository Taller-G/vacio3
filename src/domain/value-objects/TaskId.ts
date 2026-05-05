export class TaskId {
  private readonly _value: string;

  constructor(value: string) {
    if (!value) {
      throw new Error('TaskId cannot be empty');
    }
    this._value = value;
  }

  get value(): string {
    return this._value;
  }

  equals(other: TaskId): boolean {
    return other instanceof TaskId && this._value === other._value;
  }
}
