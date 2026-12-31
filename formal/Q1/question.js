// Shared by the formal study and the editable preview.
window.StudyQuestions ??= {};
window.StudyQuestions['1'] = {
  id:'1', listId:'failureDX', path:'path_2_d_a_x', failed:['d_x','b_x'],
  topic: 'Double-Link Failure · Scenario 1',
  title: 'D–X and B–X Link Failures',
  prompt:'If only the <strong>D–X</strong> and <strong>B–X</strong> links fail simultaneously, which proposed changes would still satisfy the network specification?',
  correct: ["change3"],
  options({ failureOptions }) {
    const original = '[ip community-list](Config_b_CommunityList_PREPEND_S__Line1) standard PREPEND_S [permit](Config_b_CommunityList_PREPEND_S__Line1__action) [65103:10](Config_b_CommunityList_PREPEND_S__Line1__65103_10__community)';
    return [
      failureOptions.find(option => option.id === 'change3'),
      {
        id: 'change4', device: 'b',
        title: 'Change permit to deny in B’s PREPEND_S community list.',
        diff: [
          { type: 'removed', annotated: original },
          { type: 'added', annotated: original.replace('[permit]', '[deny]') },
        ],
      },
    ];
  }
};
