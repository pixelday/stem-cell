import { Field as BaseField } from '@base-ui/react/field'
import { createSlotRecipeContext } from '../../styled-system/jsx'
import { field } from '../../styled-system/recipes'

const { withProvider, withContext } = createSlotRecipeContext(field)

/**
 * Base UI Field, styled by Stem Cell's `field` slot recipe.
 *
 * Root takes the recipe's `size`; every part reads its class from context.
 * Base UI wires the label, hint and error to the control with `for`, `aria-describedby` and `aria-invalid`.
 *
 * <Field.Root name="email">
 *   <Field.Label>Email address</Field.Label>
 *   <Field.Control type="email" required />
 *   <Field.Description>We only use it to send your receipt.</Field.Description>
 *   <Field.Error match="valueMissing">Enter your email address.</Field.Error>
 * </Field.Root>
 */
export const Field = {
  Root: withProvider(BaseField.Root, 'root'),
  Label: withContext(BaseField.Label, 'label'),
  Control: withContext(BaseField.Control, 'control'),
  Description: withContext(BaseField.Description, 'description'),
  Error: withContext(BaseField.Error, 'error'),
}
