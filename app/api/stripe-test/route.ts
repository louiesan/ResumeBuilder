import stripe from "@/lib/stripe";
import { NextRequest, NextResponse } from "next/server";

export const GET = async () => {
  try {
    const products = await stripe.products.list();

    return NextResponse.json(products.data);
  } catch (err) {
    console.error(err);

    NextResponse.json(
      {
        msg: "something went wrong  !",
      },
      { status: 400 },
    );
  }
};
