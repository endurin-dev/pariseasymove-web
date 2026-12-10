import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function proxy(request: NextRequest) {
  if (request.nextUrl.hostname !== "pariseasymove.com") {
    return NextResponse.next();
  }

  const url = request.nextUrl.clone();
  url.protocol = "https:";
  url.hostname = "www.pariseasymove.com";
  url.port = "";

  return NextResponse.redirect(url, 301);
}
