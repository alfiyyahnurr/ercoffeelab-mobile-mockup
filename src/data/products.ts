import { supabase } from "../lib/supabaseClient";
import type { Product } from "../types";
import { getCategoryGradient } from "../theme/tokens";

export const beverageCategories = ["Coffee", "Milk Based", "Fruit Based", "Tea", "Others"];
export const foodCategories = ["Lite Bite", "Soup", "Pasta", "Indonesian", "Rice Bowl", "Meat", "Pastry", "Salad", "Add On"];
export const homeCategories = ["Coffee", "Milk Based", "Fruit Based", "Tea", "Others", "Food"];

export async function fetchProducts(): Promise<Product[]> {
  const { data, error } = await supabase
    .from("products")
    .select(
      `
      id,
      name,
      type,
      base_price,
      description,
      rating,
      rating_count,
      is_bestseller,
      is_new,
      category:categories ( name )
    `
    )
    .order("name");

  if (error) throw error;

  return (data ?? []).map((row: any) => {
    const catName = row.category?.name ?? "";
    return {
      id: row.id,
      name: row.name,
      type: row.type as "beverage" | "food",
      category: catName,
      price: Number(row.base_price),
      desc: row.description ?? "",
      rating: Number(row.rating ?? 0),
      ratingCount: Number(row.rating_count ?? 0),
      bestseller: Boolean(row.is_bestseller),
      isNew: Boolean(row.is_new),
      gradient: getCategoryGradient(catName, row.name),
    };
  });
}
