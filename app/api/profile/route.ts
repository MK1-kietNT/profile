import { NextRequest, NextResponse } from "next/server";
import profileData from "@/data/profile.json";

export async function GET() {
    return NextResponse.json(profileData);
}

export async function POST(request: NextRequest) {
    try {
        const data = await request.json();
        return NextResponse.json({ success: true, data });
    } catch {
        return NextResponse.json(
            { success: false, message: "Invalid data" },
            { status: 400 }
        );
    }
}
