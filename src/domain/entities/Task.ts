export class Task {
  private _id: string;
  private _title: string;
  private _completed: boolean;

  constructor(id: string, title: string, completed = false) {
    if (!id) throw new Error('Task id cannot be empty');
    if (!title) throw new Error('Task title cannot be empty');

    this._id = id;
    this._title = title;
    this._completed = completed;
  }

  get id(): string {
    return this._id;
  }

  get title(): string {
    return this._title;
  }

  get completed(): boolean {
    return this._completed;
  }

  complete(): void {
    this._completed = true;
  }

  reopen(): void {
    this._completed = false;
  }
}
