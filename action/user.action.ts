"use server"

import db from "@/lib/prisma"
import { auth, currentUser } from "@clerk/nextjs/server"

export async function syncUser() {

    try {
        const { userId } = await auth()
        const user = await currentUser()
        if (!user || !userId) return
        // check if user alrady exists
        const existingUser = await db.user.findUnique({
            where: {
                clerkId: userId,
            }
        })
        if (existingUser) return existingUser
        
        const dbUser = await db.user.create({
          data: {
            clerkId: userId,
            email: user.emailAddresses[0].emailAddress,
            name: user.firstName || "Unknown",
            username:
              user.username ??
              user.emailAddresses[0].emailAddress.split("@")[0],
            image: user.imageUrl
          },
        });
        return dbUser
    } catch (error) {
        console.log("Error syncing user:", error)

        
    }
}



export  async function getUserByClerkId(clerkId: string) {
return await db.user.findUnique({
    where: {
        clerkId,
    },
    include: {
        _count: {
            select: {
                followers: true,
                following: true,
                posts: true
            }
        }
    }
})
}