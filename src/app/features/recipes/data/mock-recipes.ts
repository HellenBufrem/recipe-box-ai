import { RecipeModel } from '../models';

export const MOCK_RECIPE_CARBONARA: RecipeModel = {
  id: 1,
  name: 'Spaghetti Carbonara',
  description: 'Um clássico italiano cremoso e cheio de sabor.',
  imgUrl: 'https://images.unsplash.com/photo-1612874742237-6526221588e3?auto=format&fit=crop&w=900&q=80',
  ingredients: [
    { name: 'Espaguete', quantity: 200, unit: 'g' },
    { name: 'Guanciale', quantity: 100, unit: 'g' },
    { name: 'Gema de ovo', quantity: 4, unit: 'un' },
    { name: 'Pecorino Romano', quantity: 50, unit: 'g' },
    { name: 'Pimenta-do-reino', quantity: 1, unit: 'colher de chá' }
  ]
};

export const MOCK_RECIPE_CAPRESE: RecipeModel = {
  id: 2,
  name: 'Salada Caprese',
  description: 'Receita leve com tomate, mozzarella e manjericao fresco.',
  imgUrl: 'https://images.unsplash.com/photo-1626200419199-391ae4be7a41?auto=format&fit=crop&w=900&q=80',
  ingredients: [
    { name: 'Tomate', quantity: 4, unit: 'un' },
    { name: 'Mozzarella fresca', quantity: 200, unit: 'g' },
    { name: 'Manjericao', quantity: 1, unit: 'molho' },
    { name: 'Azeite de oliva', quantity: 2, unit: 'colher de sopa' }
  ]
};
