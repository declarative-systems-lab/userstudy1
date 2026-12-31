// Shared by the formal study and the editable preview.
window.StudyQuestions ??= {};
window.StudyQuestions['2'] = {
  id:'2', listId:'failureDXAX', path:'path_3_d_b_x', failed:['d_x','a_x'],
  topic: 'Double-Link Failure · Scenario 2',
  title: 'Double-Link Failure',
  prompt:'If only the <strong>D–X</strong> and <strong>A–X</strong> links fail simultaneously, which proposed changes would still satisfy the network specification?',
  correct: ["change1", "change2"],
  options({ failureOptions }) {
    return failureOptions;
  }
};
