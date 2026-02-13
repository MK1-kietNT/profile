import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
    try {
        const { password } = await request.json();
        const adminPassword = process.env.EDIT_PASSWORD || "admin123";

        if (password === adminPassword) {
            return NextResponse.json({ success: true, message: "Authenticated" });
        }

        return NextResponse.json(
            { success: false, message: "Mật khẩu không chính xác" },
            { status: 401 }
        );
    } catch {
        return NextResponse.json(
            { success: false, message: "Server error" },
            { status: 500 }
        );
    }
}
