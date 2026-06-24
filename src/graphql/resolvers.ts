import Todo from "../models/Todo";

export const resolvers = {

    Query: {

        getTodos: async (

            _: unknown,

            {
                page = 1,
                limit = 5
            }: {
                page?: number;
                limit?: number;
            }

        ) => {

            const skip =
                (page - 1) * limit;

            return await Todo.find()
                .skip(skip)
                .limit(limit);

        },

        getTodo: async (
            _: unknown,
            { id }: { id: string }
        ) => {

            return await Todo.findById(
                id
            );

        },

        searchTodos: async (
            _: unknown,
            { title }: { title: string }
        ) => {

            return await Todo.find({

                title: {

                    $regex: title,

                    $options: "i"

                }

            });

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
            {
                input
            }: {
                input: {
                    id: string;
                    title?: string;
                    completed?: boolean;
                }
            }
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