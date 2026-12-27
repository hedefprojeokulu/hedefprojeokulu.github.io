// Add teacher-provided page links without replacing original mappings.
for (const [id, edit] of Object.entries(teacherEdits)) {
  if (edit.page && !Object.hasOwn(pageFor,id)) pageFor[id] = edit.page;
}
