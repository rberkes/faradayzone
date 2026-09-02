import { handleUpload, type HandleUploadBody } from "@vercel/blob/client";
import { NextResponse } from "next/server";
import { isPhotoAuthed } from "@/lib/photo-auth";
import { revalidateProductPhotos } from "@/lib/photo-desk";
import { dyneemaFaradayTravelPouch } from "@/lib/dyneema-faraday-travel-pouch";
import { womensFaradayHoodie } from "@/lib/womens-faraday-hoodie";

const allowedPrefixes = [
  dyneemaFaradayTravelPouch.photoPrefix,
  womensFaradayHoodie.photoPrefix,
];

export async function POST(request: Request): Promise<NextResponse> {
  const body = (await request.json()) as HandleUploadBody;

  try {
    const jsonResponse = await handleUpload({
      body,
      request,
      onBeforeGenerateToken: async (pathname) => {
        if (!(await isPhotoAuthed())) {
          throw new Error("Not signed in");
        }
        if (!allowedPrefixes.some((prefix) => pathname.startsWith(prefix))) {
          throw new Error("Wrong photo folder");
        }
        return {
          allowedContentTypes: [
            "image/jpeg",
            "image/png",
            "image/webp",
            "image/avif",
            "image/gif",
          ],
          addRandomSuffix: true,
          maximumSizeInBytes: 20 * 1024 * 1024,
        };
      },
      onUploadCompleted: async () => {
        revalidateProductPhotos();
      },
    });

    return NextResponse.json(jsonResponse);
  } catch (error) {
    return NextResponse.json(
      { error: (error as Error).message },
      { status: 400 },
    );
  }
}
