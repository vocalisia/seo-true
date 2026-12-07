export const dynamic = "force-dynamic"

import { auth, currentUser } from "@clerk/nextjs/server"
import { db } from "@/lib/db"

export async function POST() {
  const { userId } = await auth()
  if (!userId) return Response.json({ error: "Unauthorized" }, { status: 401 })

  const clerkUser = await currentUser()
  if (!clerkUser) return Response.json({ error: "User not found" }, { status: 404 })

  const email = clerkUser.emailAddresses[0]?.emailAddress
  if (!email) return Response.json({ error: "No email" }, { status: 400 })

  const user = await db.user.upsert({
    where: { clerkId: userId },
    update: {},
    create: {
      clerkId: userId,
      email,
      name: `${clerkUser.firstName || ""} ${clerkUser.lastName || ""}`.trim() || null,
    },
  })

  return Response.json({ user })
}
