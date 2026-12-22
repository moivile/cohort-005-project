import { describe, expect, it } from "vitest";
import { getLessonNoteStatus } from "../index";

describe("getLessonNoteStatus", () => {
  it("shows that new notes are private", () => {
    expect(getLessonNoteStatus(false, false)).toBe(
      "Your notes are private to you"
    );
  });

  it("confirms when a saved note exists", () => {
    expect(getLessonNoteStatus(false, true)).toBe("Your note is saved");
  });

  it("shows the saving state while a note is being submitted", () => {
    expect(getLessonNoteStatus(true, true)).toBe("Saving your note…");
  });
});
