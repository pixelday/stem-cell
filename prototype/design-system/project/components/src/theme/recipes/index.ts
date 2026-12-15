import { button } from './button'
import { callout } from './callout'
import { checkbox } from './checkbox'
import { field } from './field'
import { prose } from './prose'
import { switchRecipe } from './switch'

export const recipes = { prose, button }
// `switch` is a reserved word, so the recipe is keyed `switchRecipe`; its class name stays `switch`.
export const slotRecipes = { field, checkbox, switchRecipe, callout }
