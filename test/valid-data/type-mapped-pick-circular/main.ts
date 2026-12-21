interface Base {
    id: string;
}

export interface MyType extends Base {
    manager?: Pick<MyType, "id" | "name" | "tags">;
    peer?: Omit<MyType, "manager" | "peer" | "alias" | "model" | "text">;
    /** @minLength 1 */
    name: string;
    tags?: string[];
    alias: Alias;
    model: Model;
    text: TextBase;
}

type Alias = {
    self?: Pick<Alias, "value">;
    rest?: Omit<Alias, "self" | "rest">;
    value: number;
};

class Model {
    constructor(public param: boolean) {}
    self?: Pick<Model, "param">;
    copy?: Omit<Model, "self" | "copy">;
}

interface TextBase {
    left?: number;
    content?: Omit<TextOption, "clipPath">;
}

interface TextOption extends Omit<TextBase, "content"> {
    clipPath?: boolean;
}
