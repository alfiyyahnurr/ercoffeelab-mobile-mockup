import { supabase } from "../lib/supabaseClient";
import type { Outlet } from "../types";

export async function fetchOutlets(): Promise<Outlet[]> {
  const { data, error } = await supabase
    .from("outlets")
    .select("*")
    .order("name");

  if (error) throw error;

  return (data ?? []).map((row: any, idx: number) => ({
    id: row.id,
    name: row.name,
    address: row.address,
    distance: `${(1.2 + idx * 2.3).toFixed(1)} km`,
    open: Boolean(row.is_open),
    hours:
      row.open_hour && row.close_hour
        ? `${row.open_hour.slice(0, 5)} – ${row.close_hour.slice(0, 5)}`
        : "07.00 – 22.00",
    latitude: row.latitude ?? undefined,
    longitude: row.longitude ?? undefined,
  }));
}
