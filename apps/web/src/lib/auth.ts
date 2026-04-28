import NextAuth from "next-auth";
import GitHub from "next-auth/providers/github";
import { PrismaAdapter } from "@auth/prisma-adapter";
import { db } from "@/lib/db";

function generateWorkspaceSlug(name: string) {
  const base = name
    .toLocaleLowerCase()
    .replaceAll(/[^a-z0-9]/g, "-")
    .replaceAll(/-+/g, "-")
    .replaceAll(/^-+/g, "")
    .replaceAll(/-+$/g, "")
    .slice(0, 30);

  const suffix = Math.random().toString(36).slice(2, 7);
  return `${base}-${suffix}`;
}

export const { handlers, auth, signIn, signOut } = NextAuth({
  adapter: PrismaAdapter(db),
  session: { strategy: "jwt" },
  providers: [GitHub],
  callbacks: {
    jwt({ token, user }) {
      if (user) token.id = user.id;
      return token;
    },
    session({ session, token }) {
      session.user.id = token.id as string;
      return session;
    },
  },
  events: {
    async createUser({ user }) {
      const name = user.name ?? user.email ?? "My Workspace";
      await db.workspace.create({
        data: {
          name: `${name}'s Workspace`,
          slug: generateWorkspaceSlug(name),
          members: {
            create: {
              userId: user.id!,
              role: "OWNER",
            },
          },
        },
      });
    },
  },
  pages: {
    signIn: "/sign-in",
  },
});
