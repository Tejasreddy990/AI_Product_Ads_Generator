
import { NextRequest, NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { db } from "@/configs/db";
import { usersTable } from "@/configs/schema";

export async function POST(req: NextRequest) {
    try {
        const { userEmail, userName } = await req.json();

        // Check if database is available
        if (!db) {
            console.warn('Database not available, returning mock user data');
            return NextResponse.json({
                id: 1,
                name: userName,
                email: userEmail,
                credits: 100
            });
        }

        const result = await db.select().from(usersTable)
            .where(eq(usersTable.email, userEmail));

        if (result?.length == 0) {
            const newUser = await db.insert(usersTable).values({
                name: userName,
                email: userEmail,
                credits: 100, // Give new users 100 credits
            }).returning();

            return NextResponse.json(newUser[0]);
        }
        return NextResponse.json(result[0]);
    } catch (error) {
        console.error('Database error:', error);
        return NextResponse.json({ error: 'Database operation failed' }, { status: 500 });
    }
}