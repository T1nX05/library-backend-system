import corsHeaders from "@/lib/cors";
import { getClientPromise } from "@/lib/mongodb";
import { NextResponse } from "next/server";
import { requireRole } from "@/lib/auth";

export async function GET(request) {

  requireRole(request, "librarian");

  const client = await clientPromise;
  const db = client.db("librarydb");

  const books = await db.collection("books").find({}).toArray();

  return Response.json(books);
}
  try {
    const client = await getClientPromise();
    const db = client.db("librarydb");

    const { searchParams } = new URL(req.url);
    const title = searchParams.get("title");
    const author = searchParams.get("author");

    let query = { status: { $ne: "DELETED" } };

    if (title) {
      query.title = { $regex: title, $options: "i" };
    }

    if (author) {
      query.author = { $regex: author, $options: "i" };
    }

    const books = await db.collection("books").find(query).toArray();

    return NextResponse.json(books, {
      headers: corsHeaders
    });

  } catch (error) {
    return NextResponse.json(
      { message: "Internal Server Error" },
      { status: 500, headers: corsHeaders }
    );
  }
}

export async function POST(req) {
  try {
    const body = await req.json();

    const client = await getClientPromise();
    const db = client.db("librarydb");

    const book = {
      title: body.title,
      author: body.author,
      quantity: body.quantity,
      location: body.location,
      status: "ACTIVE"
    };

    const result = await db.collection("books").insertOne(book);

    return NextResponse.json(result, {
      headers: corsHeaders
    });

  } catch (error) {
  console.log(error);
  return NextResponse.json(
    { message: error.message },
    { status: 500, headers: corsHeaders }
  );
}
}