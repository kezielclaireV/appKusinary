/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Ingredient {
  name: string;
  amount: string;
}

export interface Step {
  num: number;
  title: string;
  instruction: string;
}

export interface Recipe {
  id: string;
  name: string;
  description: string;
  origin: string;
  time: string;
  rating: number;
  ingredients: Ingredient[];
  steps: Step[];
  image: string;
  isCustom?: boolean;
  isFilipino: boolean;
  category?: string; // e.g. "soup", "stew", "fried", "noodle"
}

export interface UserPreferences {
  vegan: boolean;
  glutenFree: boolean;
}

export interface RecentRecipeView {
  id: string; // unique ID of view node
  recipeId: string;
  viewedAt: 'Today' | 'Yesterday' | 'April 22, 2026';
}
