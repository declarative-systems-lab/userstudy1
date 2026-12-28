// Shared by the formal study and the editable preview.
window.StudyQuestions ??= {};
window.StudyQuestions['1'] = {
  id:'1', listId:'failureDX', path:'path_2_d_a_x', failed:['d_x','b_x'],
  topic: 'D–X and B–X Link Failures',
  title: 'D–X and B–X Link Failures',
  prompt:'If only the <strong>D–X</strong> and <strong>B–X</strong> links fail simultaneously, which proposed changes would still satisfy the network specification?',
  correct: ["change3"],
  options({ failureOptions }) {
    return failureOptions;
  }
};
