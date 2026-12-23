/** A soft wash of a project's own colour. */
export const tintOf = (color: string) => `color-mix(in srgb, ${color} 11%, white)`;
