import categories from "../data/categories.json";
import type { Category } from "./types";

export function getAllCategories(): Category[] {
    return categories as Category[];
}

export function getCategoryBySlug(slug: string): Category {
    const category = categories.find((c) => c.slug === slug);

    if (!category) {
        throw new Error(`Category with slug ${slug} not found`);
    }

    return category;
}

export function getDisplayNameFromSlug(slug: string): string {
    return getCategoryBySlug(slug).displayName;
}