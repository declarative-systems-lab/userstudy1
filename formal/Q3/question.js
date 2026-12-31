// Global fault-tolerance question, displayed as Q2 in the formal study.
window.StudyQuestions ??= {};
window.StudyQuestions['2'] = {
  id:'2', listId:'globalOptions', path:'no-failures',
  topic: 'Global Fault Tolerance',
  title: 'General Fault Tolerance',
  prompt:'Which of the proposed configuration changes would still satisfy the network specification under <strong>any combination of up to two link failures (k ≤ 2)</strong>?',
  correct: ['option3'],
  options({ options }) {
    const byId = id => options.find(option => option.id === id);
    const lp = byId('option3');
    return [
      byId('option2'),
      { ...lp, title: 'Lower local preference from 200 to 150 in A’s FROM_X policy.',
        diff: lp.diff.map(line => line.type === 'added'
          ? { ...line, annotated: line.annotated.replace('[120]', '[150]') } : line) },
      byId('option1'),
    ];
  }
};
