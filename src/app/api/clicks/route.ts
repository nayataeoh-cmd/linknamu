import { NextResponse } from "next/server";
import { findLinkById } from "@/data/profile";
import { AppError, NotFoundError, ValidationError } from "@/lib/errors";
import { logger } from "@/lib/logger";
import { getClicksCollection } from "@/lib/mongodb";

async function readLinkId(request: Request): Promise<string> {
  let body: unknown;
  try {
    body = await request.json();
  } catch (error) {
    throw new ValidationError("요청 본문이 올바른 JSON이 아닙니다.", { cause: error });
  }

  if (typeof body !== "object" || body === null || !("linkId" in body)) {
    throw new ValidationError("linkId가 필요합니다.");
  }
  const { linkId } = body;
  if (typeof linkId !== "string" || linkId.length === 0) {
    throw new ValidationError("linkId는 비어 있지 않은 문자열이어야 합니다.");
  }
  if (!findLinkById(linkId)) {
    throw new NotFoundError(`존재하지 않는 링크입니다: ${linkId}`);
  }
  return linkId;
}

function toErrorResponse(error: unknown): NextResponse {
  if (error instanceof AppError) {
    logger.warn("클릭 수 요청 처리 실패", { error: error.name, message: error.message });
    return NextResponse.json({ error: error.message }, { status: error.status });
  }
  logger.error("클릭 수 요청 처리 중 알 수 없는 오류", { error: String(error) });
  return NextResponse.json({ error: "서버 오류가 발생했습니다." }, { status: 500 });
}

// 링크 클릭 1회 기록
export async function POST(request: Request): Promise<NextResponse> {
  try {
    const linkId = await readLinkId(request);
    const clicks = await getClicksCollection();
    await clicks.updateOne(
      { linkId },
      { $inc: { count: 1 }, $set: { updatedAt: new Date() } },
      { upsert: true },
    );
    return NextResponse.json({ ok: true });
  } catch (error) {
    return toErrorResponse(error);
  }
}

// 링크별 클릭 수 조회
export async function GET(): Promise<NextResponse> {
  try {
    const clicks = await getClicksCollection();
    const docs = await clicks.find({}, { projection: { _id: 0, linkId: 1, count: 1 } }).toArray();
    const counts: Record<string, number> = {};
    for (const doc of docs) {
      counts[doc.linkId] = doc.count;
    }
    return NextResponse.json({ counts });
  } catch (error) {
    return toErrorResponse(error);
  }
}
