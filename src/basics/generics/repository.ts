// Repository може працювати з будь-яким типом T, але цей тип обов'язково повинен мати id: number.
// Generic Constraint
export interface Identifiable {
    id: number;
}

export class Repository<T extends Identifiable> {

    private items: T[] = [];

    add(item: T): void {
        this.items.push(item);
    }

    getAll(): T[] {
        return this.items;
    }

    getById(id: number): T | undefined {
        return this.items.find(item => item.id === id);
    }
}