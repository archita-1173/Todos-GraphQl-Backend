export const typeDefs = `#graphql

type Todo {

    id: ID!

    title: String!

    completed: Boolean!

}

type Query {

    getTodos(
        page: Int,
        limit: Int
    ): [Todo!]!

    getTodo(
        id: ID!
    ): Todo

    searchTodos(
        title: String!
    ): [Todo]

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