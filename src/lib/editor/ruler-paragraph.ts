import Paragraph from "@tiptap/extension-paragraph";

function readNumber(value: unknown, fallback = 0): number {
  const number =
    typeof value === "number"
      ? value
      : typeof value === "string"
        ? Number.parseFloat(value)
        : Number.NaN;

  return Number.isFinite(number) ? number : fallback;
}

export const RulerParagraph = Paragraph.extend({
  addAttributes() {
    return {
      ...this.parent?.(),

      indentLeft: {
        default: 0,

        parseHTML: (element) =>
          Math.max(0, readNumber(element.style.marginLeft)),

        renderHTML: (attributes) => {
          const left = Math.max(0, readNumber(attributes.indentLeft));

          return {
            style: `margin-left: ${left}px`,
          };
        },
      },

      indentRight: {
        default: 0,

        parseHTML: (element) =>
          Math.max(0, readNumber(element.style.marginRight)),

        renderHTML: (attributes) => {
          const right = Math.max(0, readNumber(attributes.indentRight));

          return {
            style: `margin-right: ${right}px`,
          };
        },
      },

      indentFirst: {
        default: 0,

        parseHTML: (element) => {
          const left = readNumber(element.style.marginLeft);
          const textIndent = readNumber(element.style.textIndent);

          return left + textIndent;
        },

        renderHTML: (attributes) => {
          const left = readNumber(attributes.indentLeft);
          const first = readNumber(attributes.indentFirst);

          return {
            style: `text-indent: ${first - left}px`,
          };
        },
      },

      spaceAfter: {
        default: null,

        parseHTML: (element) => {
          if (!element.style.marginBottom) {
            return null;
          }

          return Math.max(
            0,
            readNumber(element.style.marginBottom)
          );
        },

        renderHTML: (attributes) => {
          if (attributes.spaceAfter == null) {
            return {};
          }

          const spacing = Math.max(
            0,
            readNumber(attributes.spaceAfter)
          );

          return {
            style: `margin-bottom: ${spacing}px`,
          };
        },
      },
    };
  },
});
