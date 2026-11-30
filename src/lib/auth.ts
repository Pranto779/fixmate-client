import { betterAuth } from "better-auth";
import { MongoClient } from "mongodb";
import { mongodbAdapter } from "@better-auth/mongo-adapter";
import { admin } from "better-auth/plugins";

const uri = process.env.MONGODB_URI;

if (!uri) {
  throw new Error("Missing MONGO_URI environment variable");
}

const client = new MongoClient(uri, {
  maxPoolSize: 10,
});

const clientPromise = client.connect();

const db = (await clientPromise).db("FIXMATE");

export const auth = betterAuth({
  database: mongodbAdapter(db),
    socialProviders: {
        google: { 
            clientId: process.env.GOOGLE_CLIENT_ID as string, 
            clientSecret: process.env.GOOGLE_CLIENT_SECRET as string, 
        }, 
    },
  emailAndPassword: {
    enabled: true,
  },

  plugins: [
    admin({
      defaultRole: "customer",
    }),
  ],

  user: {
    additionalFields: {
      signupRole: {
        type: "string",
        input: true,
        required: false,
        returned: false,
      },
         phone: {
        type: "string",
        required: false,
        input: true,
      },

      area: {
        type: "string",
        required: false,
        input: true,
      },

      bio: {
        type: "string",
        required: false,
        input: true,
      },

    },
  },

  databaseHooks: {
    user: {
      create: {
        before: async (user) => {
          const requestedRole = (user as { signupRole?: string }).signupRole;

          const role = ["customer", "technician"].includes(
            requestedRole ?? ""
          )
            ? requestedRole
            : "customer";

          return {
            data: {
              ...user,
              role,
            },
          };
        },
      },
    },
  },
});