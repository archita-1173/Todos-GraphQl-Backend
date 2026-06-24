import Todo from "../models/Todo";

export const resolvers = {

    Query: {

        getTodos: async () => {

            return await Todo.find();

        },

        getTodo: async (
            _: unknown,
            { id }: { id: string }
        ) => {

            return await Todo.findById(
                id
            );

        }

    },

    Mutation: {

        createTodo: async (
            _: unknown,
            { input }: { input: { title: string } }
        ) => {

            const todo =
                new Todo(input);

            await todo.save();

            return todo;

        },

        updateTodo: async (
            _: unknown,
            { input }: { input: { id: string; title?: string; completed?: boolean } }
        ) => {

            return await Todo.findByIdAndUpdate(

                input.id,

                input,

                {
                    new: true
                }

            );

        },

        deleteTodo: async (
            _: unknown,
            { id }: { id: string }
        ) => {

            await Todo.findByIdAndDelete(
                id
            );

            return true;

        }

    }

};