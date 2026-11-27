import StarterKit from "@tiptap/starter-kit";

import Placeholder from "@tiptap/extension-placeholder";
import Highlight from "@tiptap/extension-highlight";
import TextAlign from "@tiptap/extension-text-align";
import Subscript from "@tiptap/extension-subscript";
import Superscript from "@tiptap/extension-superscript";
import CharacterCount from "@tiptap/extension-character-count";

import { TextStyleKit } from "@tiptap/extension-text-style";
import { TableKit } from "@tiptap/extension-table";

import { PaginationPlus } from "tiptap-pagination-plus";

import { RulerParagraph } from "./ruler-paragraph";
import { Figure } from "./figure";

export function buildExtensions() {
  return [
    StarterKit.configure({
      paragraph: false,

      heading: {
        levels: [1, 2, 3],
      },

      link: {
        openOnClick: false,
        autolink: true,
        defaultProtocol: "https",
      },
    }),

    RulerParagraph,

    TextStyleKit,

    Highlight.configure({
      multicolor: true,
    }),

    TextAlign.configure({
      types: ["heading", "paragraph"],
      alignments: ["left", "center", "right", "justify"],
      defaultAlignment: "left",
    }),

    Subscript,

    Superscript,

    TableKit.configure({
      table: {
        resizable: true,
      },
    }),

    Figure,

    CharacterCount,

    Placeholder.configure({
      placeholder: ({ node }) => {
        if (node.type.name === "figure") {
          return "Rasm izohini yozing...";
        }

        return "Maqola matnini yozishni boshlang...";
      },
    }),

    PaginationPlus.configure({
      pageHeight: 1123,
      pageWidth: 794,

      pageGap: 30,
      pageGapBorderSize: 1,
      pageGapBorderColor: "#D9D4CA",
      pageBreakBackground: "#EEEDE9",

      marginTop: 60,
      marginBottom: 100,
      marginLeft: 70,
      marginRight: 70,

      footerLeft: "INSOLVENCY JOURNAL",
      footerRight: "{page}",
    }),
  ];
}
export const extensions = buildExtensions();