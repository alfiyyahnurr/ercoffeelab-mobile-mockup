import { supabase } from "../lib/supabaseClient";
import type { VoucherPack } from "../types";

export async function fetchVoucherPacks(): Promise<VoucherPack[]> {
  const { data, error } = await supabase
    .from("voucher_packs")
    .select("*")
    .order("price");

  if (error) throw error;

  return (data ?? []).map((row: any) => ({
    id: row.id,
    title: row.title,
    description: row.description ?? "",
    originalValue: Number(row.original_value),
    price: Number(row.price),
    savePercent: Number(row.save_percent),
    voucherCount: Number(row.voucher_count),
  }));
}
