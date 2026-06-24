import { ApolloServer } from "@apollo/server";
import { startStandaloneServer } from "@apollo/server/standalone";
import { connectDB } from "./config/db";         // Remove .js
import { typeDefs } from "./graphql/typeDefs";   // Remove .js
import { resolvers } from "./graphql/resolvers"; // Remove .js

const startServer = async () => {
    try {
        console.log("Connecting to MongoDB...");
        await connectDB();

        const server = new ApolloServer({
            typeDefs,
            resolvers,
        });

        const { url } = await startStandaloneServer(server, {
            listen: { port: 4000 },
        });

        console.log(`🚀 Server running at: ${url}`);
    } catch (error) {
        console.error("❌ Failed to start the server:", error);
    }
};

startServer();