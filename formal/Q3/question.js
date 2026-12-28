// Shared by the formal study and the editable preview.
window.StudyQuestions ??= {};
window.StudyQuestions['3'] = {
  id:'3', listId:'globalOptions', path:'no-failures',
  topic: 'Global Fault Tolerance',
  title: 'General Fault Tolerance',
  prompt:'Which of the proposed configuration changes would still satisfy the network specification under <strong>any combination of up to two link failures (k ≤ 2)</strong>?',
  correct: ["option4"],
  options({ options }) {
    return options.filter(o => ['option2', 'option4', 'option5'].includes(o.id))
      .map(o => o.id === 'option5' ? {
        ...o,
        title: 'Remove the AS-path prepend statement from B’s FROM_S policy.',
        diff: o.diff.filter(d => d.type !== 'added'),
      } : o);
  }
};
