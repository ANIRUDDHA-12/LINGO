"use server"
import { getCourseById } from "@/db/queries"
import { auth, currentUser } from "@clerk/nextjs/server"
import db from "@/db/drizzle"
import { userProgress } from "@/db/schema"
import { eq } from "drizzle-orm"
import { revalidatePath } from "next/cache"

export const upsertUserProgress = async (courseId: number) => {
  const { userId } = await auth()
  const user = await currentUser()

  if (!userId || !user) {
    throw new Error("Unauthorized")
  }

  const course = await getCourseById(courseId)
  if (!course) {
    throw new Error("Course Not Found")
  }

  // throw new Error("Test")

  const existingUserProgress = await db.query.userProgress.findFirst({
    where: eq(userProgress.userId, userId),
  })

  if (existingUserProgress) {
    await db
      .update(userProgress)
      .set({
        activeCourseId: courseId,
        userName: user.firstName || "User",
        userImageSrc: user.imageUrl || "/mascot.svg",
      })
      .where(eq(userProgress.userId, userId))
  } else {
    await db.insert(userProgress).values({
      userId,
      activeCourseId: courseId,
      userName: user.firstName || "User",
      userImageSrc: user.imageUrl || "/mascot.svg",
    })
  }

  revalidatePath("/courses")
  revalidatePath("/learn")
}
