import { FieldValue } from "@/app/context/FormConext";
import CheckBox from "./checkBox";
import DropDown from "./dropdown";
import Number_entry from "./number_entry";
import Text_entry from "./textBox";

import type { Question } from "@/lib/ProjectContext";
export type { Question };

type Props = {
  question: Question;
  draft: FieldValue | undefined;
  setDraft: (v: FieldValue | undefined) => void;
};

export default function QuestionInput({ question, draft, setDraft }: Props) { 
  console.log("QuestionInput", JSON.stringify(question?.type), question?.label);
  console.log("question input rendered");
  switch (question.type) {
    case "dropdown":
      return (
        <DropDown
          options={question.options ?? []}
          value={typeof draft === "string" ? draft : null}
          onChange={setDraft}
        />
      );
case "checkbox":
  return (
    <CheckBox
      question={question.label}
      value={draft === true ? "Yes" : draft === false ? "No" : ""}
      onChange={(v) => setDraft(v === "" ? undefined : v === "Yes")}
    />
  );

    case "number":
      return (
        <Number_entry
        value={typeof draft === "number" ? draft : ""}
        onChange={setDraft}
        />
      );

    case "text":
      return (
        <Text_entry
          value={typeof draft === "string" ? draft : ""}
          onChange={setDraft}
        />
      );

    default:
      return null;
  }
}