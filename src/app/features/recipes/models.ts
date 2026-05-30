export interface Ingredient {
  name: string;
  quantity: number;
  unit: string;
}

export interface RecipeModel {
  id: string | number;
  name: string;
  description: string;
  imgUrl: string;
  ingredients: Ingredient[];
  difficulty?: string;
}
