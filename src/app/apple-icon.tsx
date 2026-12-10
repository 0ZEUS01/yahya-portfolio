import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";

export const size = {
    width: 180,
    height: 180,
};

export const contentType = "image/png";

export default async function AppleIcon() {
    const photoPath = path.join(process.cwd(), "public", "images", "photo.png");
    const photoBuffer = await readFile(photoPath);
    const photoBase64 = `data:image/png;base64,${photoBuffer.toString("base64")}`;

    return new ImageResponse(
        (
            <div
                style={{
                    width: "100%",
                    height: "100%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    borderRadius: "9999px",
                    overflow: "hidden",
                    border: "6px solid #6E1D2B",
                    backgroundColor: "#F7F5F0",
                }}
            >
                <img
                    src={photoBase64}
                    alt="Yahya Zini"
                    width={180}
                    height={180}
                    style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                        objectPosition: "top",
                    }}
                />
            </div>
        ),
        { ...size }
    );
}