type Names = string[];

export interface MyObject {
    length: Names["length"];
    readonlyLength: ReadonlyArray<boolean>["length"];
    first: Names[0];
    second: Array<number>[1];
    item: Names[number];
}
