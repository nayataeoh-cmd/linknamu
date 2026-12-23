import { MongoClient, type Collection } from "mongodb";
import { DatabaseConfigError, DatabaseError } from "@/lib/errors";

export interface ClickDocument {
  linkId: string;
  count: number;
  updatedAt: Date;
}

const globalForMongo = globalThis as typeof globalThis & {
  mongoClientPromise?: Promise<MongoClient>;
};

function getClientPromise(): Promise<MongoClient> {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    throw new DatabaseConfigError("MONGODB_URI 환경 변수가 설정되지 않았습니다.");
  }

  // 개발 모드의 핫 리로드에서도 연결을 하나만 유지합니다.
  if (!globalForMongo.mongoClientPromise) {
    globalForMongo.mongoClientPromise = new MongoClient(uri).connect();
  }
  return globalForMongo.mongoClientPromise;
}

export async function getClicksCollection(): Promise<Collection<ClickDocument>> {
  const clientPromise = getClientPromise();
  try {
    const client = await clientPromise;
    const dbName = process.env.MONGODB_DB ?? "linknamu";
    return client.db(dbName).collection<ClickDocument>("clicks");
  } catch (error) {
    // 실패한 연결을 캐시에 남기지 않아 다음 요청에서 다시 시도합니다.
    globalForMongo.mongoClientPromise = undefined;
    throw new DatabaseError("MongoDB에 연결하지 못했습니다.", { cause: error });
  }
}
