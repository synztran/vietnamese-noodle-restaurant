import { NextResponse } from "next/server";
import { getSettings } from "@/lib/db";
import {
  MENU_TOPPINGS,
  NOODLE_PRICES,
  NoodleType,
  type ITopping,
} from "@/lib/types";

export const runtime = "nodejs";

export interface PublicMenuResponse {
  noodlePrices: Record<NoodleType, number>;
  toppings: ITopping[];
  holidayServiceFee: {
    enabled: boolean;
    feeType: "absolute" | "percent";
    amount: number;
  };
}

// GET /api/menu — public menu prices & available toppings (excludes admin-only settings)
export async function GET() {
  const settings = await getSettings();

  const noodlePrices = Object.values(NoodleType).reduce(
    (acc, nt) => {
      acc[nt] = settings.noodlePrices[nt] ?? NOODLE_PRICES[nt] ?? 0;
      return acc;
    },
    {} as Record<NoodleType, number>,
  );

  const toppings: ITopping[] = MENU_TOPPINGS.filter((t) => t.isAvailable).map(
    (t) => ({
      ...t,
      price: settings.toppingPrices[t.id] ?? t.price ?? 0,
    }),
  );

  const payload: PublicMenuResponse = {
    noodlePrices,
    toppings,
    holidayServiceFee: {
      enabled: settings.holidayServiceFee.enabled,
      feeType: settings.holidayServiceFee.feeType,
      amount: settings.holidayServiceFee.amount,
    },
  };

  return NextResponse.json(payload);
}
