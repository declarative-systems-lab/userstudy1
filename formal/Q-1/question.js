// Shared by the formal Q-0..Q-2 study and the editable preview.
window.StudyQuestionsDC ??= {};
window.StudyQuestionsDC['1'] = {
  id: '1', displayId: 'Q-1', listId: 'failureR0DC1', path: 'r0_r1_dc1', failed: ['r0_dc1', 'r2_dc1'],
  topic: 'Double-Link Failure · Scenario 1',
  title: 'R0–DC1 and R2–DC1 Link Failures',
  prompt: 'If only the <strong>R0–DC1</strong> and <strong>R2–DC1</strong> links fail simultaneously, which proposed changes would still satisfy the network specification?',
  correct: ['change3'],
  options() {
    return [
      {
        id: 'change3', device: 'r1',
        title: 'Remove the AS-path prepend statement from R1’s R1_IN_FROM_DC2 policy.',
        diff: [
          { type: 'context', annotated: 'route-map R1_IN_FROM_DC2 permit 10' },
          { type: 'context', annotated: ' [set local-preference](Config_r1_RoutingPolicy_R1_IN_FROM_DC2__Seq10__Line1) [150](Config_r1_RoutingPolicy_R1_IN_FROM_DC2__Seq10__Line1__set_localpreference_150)' },
          { type: 'removed', annotated: ' [set as-path prepend](Config_r1_RoutingPolicy_R1_IN_FROM_DC2__Seq10__Line2) [65105](Config_r1_RoutingPolicy_R1_IN_FROM_DC2__Seq10__Line2__prepend_aspath_cost)' },
        ],
      },
      {
        id: 'change4', device: 'r2',
        title: 'Remove the AS-path prepend statement from R2’s R2_IN_FROM_DC2 policy.',
        diff: [
          { type: 'context', annotated: 'route-map R2_IN_FROM_DC2 permit 10' },
          { type: 'context', annotated: ' [match](Config_r2_RoutingPolicy_R2_IN_FROM_DC2__Seq10__Line1) community PREPEND_DC2' },
          { type: 'removed', annotated: ' [set as-path prepend](Config_r2_RoutingPolicy_R2_IN_FROM_DC2__Seq10__Line2) [65105](Config_r2_RoutingPolicy_R2_IN_FROM_DC2__Seq10__Line2__prepend_aspath_cost)' },
        ],
      },
    ];
  }
};
