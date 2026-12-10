import { NextResponse } from "next/server";
import { getPortfolioData } from "@/services";

export async function GET() {
  try {
    const data = getPortfolioData();
    return NextResponse.json(
      {
        status: "ok",
        timestamp: new Date().toISOString(),
        counts: {
          education: data.profile.education.length,
          experiences: data.experiences.length,
          featuredProjects: data.featuredProjects.length,
          otherProjects: data.otherProjects.length,
          endorsements: data.endorsements.length,
        },
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { status: "error", message: "Failed to load Markdown portfolio content" },
      { status: 500 }
    );
  }
}