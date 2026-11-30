// The words in braces of the texts of src/content/ and src/i18n/ (`{issues}`, `{privacy}`…), which
// stand for an address or a text kept in one place. A word the table doesn't know fails the build,
// so that a typo never reaches a visitor as « {privacy} ».

/** The text with each `{key}` replaced by its value; throws on a key without one. */
export const fill = (text: string, values: Record<string, string>) =>
  text.replace(/\{(\w+)\}/g, (match, key: string) => {
    const value = values[key];
    if (value === undefined) {
      throw new Error(`Unknown key ${match} in « ${text} »`);
    }
    return value;
  });
