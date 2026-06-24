export const typeDefs = `#graphql

type Todo {

    id: ID!

    title: String!

    completed: Boolean!

}

type Query {

    getTodos: [Todo!]!

    getTodo(
        id: ID!
    ): Todo

}

input CreateTodoInput {

    title: String!

}

input UpdateTodoInput {

    id: ID!

    title: String

    completed: Boolean

}

type Mutation {

    createTodo(
        input: CreateTodoInput!
    ): Todo!

    updateTodo(
        input: UpdateTodoInput!
    ): Todo

    deleteTodo(
        id: ID!
    ): Boolean!

}

`;