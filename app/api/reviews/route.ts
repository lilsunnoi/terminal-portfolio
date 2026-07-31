import { createReview, listReviews } from "../../../db/reviews";

export async function GET() {
  try {
    return Response.json(await listReviews(), {
      headers: { "Cache-Control": "no-store" },
    });
  } catch {
    return Response.json({ error: "Review storage is unavailable." }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const payload = (await request.json()) as {
      name?: string;
      rating?: number;
      comment?: string;
      website?: string;
    };

    if (payload.website) return Response.json({ ok: true }, { status: 201 });

    const name = payload.name?.trim() ?? "";
    const rating = Number(payload.rating);
    const comment = payload.comment?.trim() ?? "";

    if (name.length < 2 || name.length > 40) {
      return Response.json({ error: "Name must be 2–40 characters." }, { status: 400 });
    }
    if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
      return Response.json({ error: "Rating must be between 1 and 5." }, { status: 400 });
    }
    if (comment.length < 3 || comment.length > 300) {
      return Response.json({ error: "Review must be 3–300 characters." }, { status: 400 });
    }

    const review = await createReview(name, rating, comment);
    return Response.json({ review }, { status: 201 });
  } catch {
    return Response.json({ error: "Unable to save this review." }, { status: 500 });
  }
}
