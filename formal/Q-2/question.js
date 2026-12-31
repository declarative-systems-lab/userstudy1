// Global fault-tolerance question (k <= 2), displayed as Q-2 in the formal study.
window.StudyQuestionsDC ??= {};
window.StudyQuestionsDC['2'] = {
  id: '2', displayId: 'Q-2', listId: 'globalOptions', path: 'overview',
  topic: 'Global Fault Tolerance',
  title: 'General Fault Tolerance',
  prompt: 'Which of the proposed configuration changes would still satisfy the network specification under <strong>any combination of up to two link failures (k ≤ 2)</strong>?',
  correct: ['option3'],
  options() {
    return [
      {
        id: 'option2', device: 'dc2',
        title: 'Change permit to deny in DC2’s TARGET prefix-list.',
        diff: [
          { type: 'removed', annotated: '[ip prefix-list](Config_dc2_RouteFilterList_TARGET__Line1) TARGET seq 5 [permit](Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__action) [5.5.5.5/32](Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__ip)' },
          { type: 'added', annotated: '[ip prefix-list](Config_dc2_RouteFilterList_TARGET__Line1) TARGET seq 5 [deny](Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__action) [5.5.5.5/32](Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__ip)' },
        ],
      },
      {
        id: 'option3', device: 'r1',
        title: 'Lower local preference from 200 to 150 in R1’s R1_IN_FROM_DC1 policy.',
        diff: [
          { type: 'context', annotated: 'route-map R1_IN_FROM_DC1 permit 10' },
          { type: 'removed', annotated: ' [set local-preference](Config_r1_RoutingPolicy_R1_IN_FROM_DC1__Seq10__Line1) [200](Config_r1_RoutingPolicy_R1_IN_FROM_DC1__Seq10__Line1__set_localpreference_200)' },
          { type: 'added', annotated: ' [set local-preference](Config_r1_RoutingPolicy_R1_IN_FROM_DC1__Seq10__Line1) [150](Config_r1_RoutingPolicy_R1_IN_FROM_DC1__Seq10__Line1__set_localpreference_200)' },
        ],
      },
      {
        id: 'option1', device: 'r1',
        title: 'Remove the AS-path prepend statement from R1’s R1_IN_FROM_DC2 policy.',
        diff: [
          { type: 'context', annotated: 'route-map R1_IN_FROM_DC2 permit 10' },
          { type: 'context', annotated: ' [set local-preference](Config_r1_RoutingPolicy_R1_IN_FROM_DC2__Seq10__Line1) [150](Config_r1_RoutingPolicy_R1_IN_FROM_DC2__Seq10__Line1__set_localpreference_150)' },
          { type: 'removed', annotated: ' [set as-path prepend](Config_r1_RoutingPolicy_R1_IN_FROM_DC2__Seq10__Line2) [65105](Config_r1_RoutingPolicy_R1_IN_FROM_DC2__Seq10__Line2__prepend_aspath_cost)' },
        ],
      },
    ];
  }
};
