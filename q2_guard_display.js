window.Q2_GUARD_DISPLAY = {
  "schema_name": "assume-guarantee-display-interface",
  "schema_version": 1,
  "semantics": "global_sound_subspecs_across_all_k_failures",
  "generated_at": "2026-12-22T06:47:22.507571+00:00",
  "work_directory": "runs/q2_guard_clean_20261222/exports/smt_output_0001",
  "flow": {
    "source": "d",
    "destination": "5.5.5.5/32",
    "final_node": "x",
    "vrf": "default",
    "k": 2
  },
  "flows": [
    {
      "flow_id": "flow",
      "source": "d",
      "destination": "5.5.5.5/32",
      "final_node": "x",
      "vrf": "default",
      "k": 2
    }
  ],
  "summary": {
    "total_targets": 41,
    "total_fields": 28,
    "total_lines": 13,
    "relaxed_fields": 4,
    "relaxed_lines": 4,
    "sound_audit_passed": 41,
    "sound_audit_total": 41,
    "fail_closed_count": 0
  },
  "device_order": [
    "a",
    "b",
    "s",
    "x"
  ],
  "devices": {
    "a": {
      "fields": {
        "Config_a_RoutingPolicy_FROM_S__Seq0__Line1__set_localpreference_150": {
          "target": "Config_a_RoutingPolicy_FROM_S__Seq0__Line1__set_localpreference_150",
          "owner": "a",
          "level": "field",
          "configs": [
            "Config_a_RoutingPolicy_FROM_S__Seq0__Line1__set_localpreference_150"
          ],
          "display": "0 – 200",
          "formula": "(>= Config_a_RoutingPolicy_FROM_S__Seq0__Line1__set_localpreference_150 0) AND (<= Config_a_RoutingPolicy_FROM_S__Seq0__Line1__set_localpreference_150 200)",
          "unrestricted": false,
          "availability": "constrained",
          "relaxed_vs_stage4": true,
          "strictly_relaxed_vs_stage4": true,
          "stage4_display": "100 – 200",
          "stage4_formula": "(>= Config_a_RoutingPolicy_FROM_S__Seq0__Line1__set_localpreference_150 100) AND (<= Config_a_RoutingPolicy_FROM_S__Seq0__Line1__set_localpreference_150 200)",
          "roles": [
            "protect"
          ],
          "contention_badges": [
            "Protect at A"
          ],
          "contention_points": [
            {
              "role": "protect",
              "kind": "protect_on_path",
              "badge": "Protect at A",
              "config_owner": "a",
              "verification_device": "a",
              "at_router": "a",
              "via_router": null,
              "good_path": [
                "x",
                "a",
                "d"
              ],
              "good_path_label": "X → A → D",
              "rival_hops": [],
              "rival_hops_label": "",
              "good_route_attrs": {},
              "good_route_summary": "",
              "rival_route_attrs": {},
              "rival_route_summary": "",
              "branch_name": "a-x",
              "provenance_id": "provenance-v1-06295230fe1abce1",
              "subcase": "on_path_stage3",
              "method": "on_path_stage3"
            }
          ],
          "provenance": {
            "constraint_provenance": [
              {
                "formula": "(>= Config_a_RoutingPolicy_FROM_S__Seq0__Line1__set_localpreference_150 0)",
                "scope": "exact_atom",
                "sources": [
                  {
                    "provenance_id": "provenance-v1-06295230fe1abce1",
                    "tagged_provenance_id": "provenance-v1-06295230fe1abce1@path_3_d_a_x",
                    "verification_device": "a",
                    "branch_name": "a-x",
                    "role": "protect",
                    "method": "on_path_stage3",
                    "path_id": "path_3_d_a_x"
                  }
                ]
              },
              {
                "formula": "(<= Config_a_RoutingPolicy_FROM_S__Seq0__Line1__set_localpreference_150 200)",
                "scope": "exact_atom",
                "sources": [
                  {
                    "provenance_id": "provenance-v1-06295230fe1abce1",
                    "tagged_provenance_id": "provenance-v1-06295230fe1abce1@path_3_d_a_x",
                    "verification_device": "a",
                    "branch_name": "a-x",
                    "role": "protect",
                    "method": "on_path_stage3",
                    "path_id": "path_3_d_a_x"
                  }
                ]
              }
            ],
            "binding_obligations": [
              {
                "provenance_id": "provenance-v1-06295230fe1abce1",
                "verification_device": "a",
                "branch_name": "a-x",
                "role": "protect",
                "method": "on_path_stage3",
                "display": "0 – 200",
                "formula": "(>= Config_a_RoutingPolicy_FROM_S__Seq0__Line1__set_localpreference_150 0) AND (<= Config_a_RoutingPolicy_FROM_S__Seq0__Line1__set_localpreference_150 200)",
                "peer_subcases": []
              }
            ]
          },
          "audit": {
            "universal_sound": true,
            "z3_result": "unsat"
          }
        },
        "Config_a_RoutingPolicy_FROM_S__Seq0__Line2__prepend_aspath_cost": {
          "target": "Config_a_RoutingPolicy_FROM_S__Seq0__Line2__prepend_aspath_cost",
          "owner": "a",
          "level": "field",
          "configs": [
            "Config_a_RoutingPolicy_FROM_S__Seq0__Line2__prepend_aspath_cost"
          ],
          "display": "count ≥ 1",
          "formula": "(>= Config_a_RoutingPolicy_FROM_S__Seq0__Line2__prepend_aspath_cost 1)",
          "unrestricted": false,
          "availability": "constrained",
          "relaxed_vs_stage4": true,
          "strictly_relaxed_vs_stage4": true,
          "stage4_display": "count = 1",
          "stage4_formula": "(= Config_a_RoutingPolicy_FROM_S__Seq0__Line2__prepend_aspath_cost 1)",
          "roles": [
            "block"
          ],
          "contention_badges": [
            "Block at D"
          ],
          "contention_points": [
            {
              "role": "block",
              "kind": "block_on_path_peer",
              "badge": "Block at D",
              "config_owner": "a",
              "verification_device": "a",
              "at_router": "d",
              "via_router": null,
              "good_path": [
                "x",
                "b",
                "d"
              ],
              "good_path_label": "X → B → D",
              "rival_hops": [
                "s",
                "a",
                "d"
              ],
              "rival_hops_label": "S → A → D",
              "good_route_attrs": {
                "prefixLength": "32",
                "localPref": "100",
                "metric": "2",
                "originType": "0",
                "med": "0"
              },
              "good_route_summary": "LP 100 · len 2 · INCOMPLETE",
              "rival_route_attrs": {
                "prefixLength": "32",
                "localPref": "150",
                "metric": "2",
                "originType": "2",
                "med": "0"
              },
              "rival_route_summary": "LP 150 · len 2 · IGP",
              "branch_name": "a-s",
              "provenance_id": "provenance-v1-79d8e47aae918b30",
              "subcase": "subcase_2c_on_path",
              "method": "ag_general_qe:symbolic-staged-projection"
            }
          ],
          "provenance": {
            "constraint_provenance": [
              {
                "formula": "(>= Config_a_RoutingPolicy_FROM_S__Seq0__Line2__prepend_aspath_cost 1)",
                "scope": "exact_atom",
                "sources": [
                  {
                    "provenance_id": "provenance-v1-79d8e47aae918b30",
                    "tagged_provenance_id": "provenance-v1-79d8e47aae918b30@path_2_d_b_x",
                    "verification_device": "a",
                    "branch_name": "a-s",
                    "role": "block",
                    "method": "ag_general_qe:symbolic-staged-projection",
                    "path_id": "path_2_d_b_x"
                  }
                ]
              }
            ],
            "binding_obligations": [
              {
                "provenance_id": "provenance-v1-79d8e47aae918b30",
                "verification_device": "a",
                "branch_name": "a-s",
                "role": "block",
                "method": "ag_general_qe:symbolic-staged-projection",
                "display": "count ≥ 1",
                "formula": "(>= Config_a_RoutingPolicy_FROM_S__Seq0__Line2__prepend_aspath_cost 1)",
                "peer_subcases": [
                  "d:subcase_2c_on_path",
                  "s:subcase_2b_import_blocked",
                  "x:subcase_2a_link_down"
                ]
              }
            ]
          },
          "audit": {
            "universal_sound": true,
            "z3_result": "unsat"
          }
        },
        "Config_a_RoutingPolicy_FROM_S__Seq0__Line2__prepend_aspath_enable": {
          "target": "Config_a_RoutingPolicy_FROM_S__Seq0__Line2__prepend_aspath_enable",
          "owner": "a",
          "level": "field",
          "configs": [
            "Config_a_RoutingPolicy_FROM_S__Seq0__Line2__prepend_aspath_enable"
          ],
          "display": "Enabled",
          "formula": "Config_a_RoutingPolicy_FROM_S__Seq0__Line2__prepend_aspath_enable",
          "unrestricted": false,
          "availability": "constrained",
          "relaxed_vs_stage4": false,
          "strictly_relaxed_vs_stage4": false,
          "stage4_display": "Enabled",
          "stage4_formula": "Config_a_RoutingPolicy_FROM_S__Seq0__Line2__prepend_aspath_enable",
          "roles": [
            "block"
          ],
          "contention_badges": [
            "Block at D"
          ],
          "contention_points": [
            {
              "role": "block",
              "kind": "block_on_path_peer",
              "badge": "Block at D",
              "config_owner": "a",
              "verification_device": "a",
              "at_router": "d",
              "via_router": null,
              "good_path": [
                "x",
                "b",
                "d"
              ],
              "good_path_label": "X → B → D",
              "rival_hops": [
                "s",
                "a",
                "d"
              ],
              "rival_hops_label": "S → A → D",
              "good_route_attrs": {
                "prefixLength": "32",
                "localPref": "100",
                "metric": "2",
                "originType": "0",
                "med": "0"
              },
              "good_route_summary": "LP 100 · len 2 · INCOMPLETE",
              "rival_route_attrs": {
                "prefixLength": "32",
                "localPref": "150",
                "metric": "2",
                "originType": "2",
                "med": "0"
              },
              "rival_route_summary": "LP 150 · len 2 · IGP",
              "branch_name": "a-s",
              "provenance_id": "provenance-v1-79d8e47aae918b30",
              "subcase": "subcase_2c_on_path",
              "method": "ag_general_qe:symbolic-staged-projection"
            }
          ],
          "provenance": {
            "constraint_provenance": [
              {
                "formula": "Config_a_RoutingPolicy_FROM_S__Seq0__Line2__prepend_aspath_enable",
                "scope": "exact_atom",
                "sources": [
                  {
                    "provenance_id": "provenance-v1-79d8e47aae918b30",
                    "tagged_provenance_id": "provenance-v1-79d8e47aae918b30@path_2_d_b_x",
                    "verification_device": "a",
                    "branch_name": "a-s",
                    "role": "block",
                    "method": "ag_general_qe:symbolic-staged-projection",
                    "path_id": "path_2_d_b_x"
                  }
                ]
              }
            ],
            "binding_obligations": [
              {
                "provenance_id": "provenance-v1-79d8e47aae918b30",
                "verification_device": "a",
                "branch_name": "a-s",
                "role": "block",
                "method": "ag_general_qe:symbolic-staged-projection",
                "display": "Enabled",
                "formula": "Config_a_RoutingPolicy_FROM_S__Seq0__Line2__prepend_aspath_enable",
                "peer_subcases": [
                  "d:subcase_2c_on_path",
                  "s:subcase_2b_import_blocked",
                  "x:subcase_2a_link_down"
                ]
              }
            ]
          },
          "audit": {
            "universal_sound": true,
            "z3_result": "unsat"
          }
        },
        "Config_a_RoutingPolicy_FROM_X__Seq0__Line1__set_localpreference_200": {
          "target": "Config_a_RoutingPolicy_FROM_X__Seq0__Line1__set_localpreference_200",
          "owner": "a",
          "level": "field",
          "configs": [
            "Config_a_RoutingPolicy_FROM_X__Seq0__Line1__set_localpreference_200"
          ],
          "display": "150 – 4294967295",
          "formula": "(>= Config_a_RoutingPolicy_FROM_X__Seq0__Line1__set_localpreference_200 150) AND (<= Config_a_RoutingPolicy_FROM_X__Seq0__Line1__set_localpreference_200 4294967295)",
          "unrestricted": false,
          "availability": "constrained",
          "relaxed_vs_stage4": false,
          "strictly_relaxed_vs_stage4": false,
          "stage4_display": "150 – 4294967295",
          "stage4_formula": "(>= Config_a_RoutingPolicy_FROM_X__Seq0__Line1__set_localpreference_200 150) AND (<= Config_a_RoutingPolicy_FROM_X__Seq0__Line1__set_localpreference_200 4294967295)",
          "roles": [
            "protect"
          ],
          "contention_badges": [
            "Protect at A"
          ],
          "contention_points": [
            {
              "role": "protect",
              "kind": "protect_on_path",
              "badge": "Protect at A",
              "config_owner": "a",
              "verification_device": "a",
              "at_router": "a",
              "via_router": null,
              "good_path": [
                "x",
                "a",
                "d"
              ],
              "good_path_label": "X → A → D",
              "rival_hops": [],
              "rival_hops_label": "",
              "good_route_attrs": {},
              "good_route_summary": "",
              "rival_route_attrs": {},
              "rival_route_summary": "",
              "branch_name": "a-x",
              "provenance_id": "provenance-v1-06295230fe1abce1",
              "subcase": "on_path_stage3",
              "method": "on_path_stage3"
            }
          ],
          "provenance": {
            "constraint_provenance": [
              {
                "formula": "(>= Config_a_RoutingPolicy_FROM_X__Seq0__Line1__set_localpreference_200 150)",
                "scope": "exact_atom",
                "sources": [
                  {
                    "provenance_id": "provenance-v1-06295230fe1abce1",
                    "tagged_provenance_id": "provenance-v1-06295230fe1abce1@path_3_d_a_x",
                    "verification_device": "a",
                    "branch_name": "a-x",
                    "role": "protect",
                    "method": "on_path_stage3",
                    "path_id": "path_3_d_a_x"
                  }
                ]
              },
              {
                "formula": "(<= Config_a_RoutingPolicy_FROM_X__Seq0__Line1__set_localpreference_200 4294967295)",
                "scope": "exact_atom",
                "sources": [
                  {
                    "provenance_id": "provenance-v1-06295230fe1abce1",
                    "tagged_provenance_id": "provenance-v1-06295230fe1abce1@path_3_d_a_x",
                    "verification_device": "a",
                    "branch_name": "a-x",
                    "role": "protect",
                    "method": "on_path_stage3",
                    "path_id": "path_3_d_a_x"
                  }
                ]
              }
            ],
            "binding_obligations": [
              {
                "provenance_id": "provenance-v1-06295230fe1abce1",
                "verification_device": "a",
                "branch_name": "a-x",
                "role": "protect",
                "method": "on_path_stage3",
                "display": "150 – 4294967295",
                "formula": "(>= Config_a_RoutingPolicy_FROM_X__Seq0__Line1__set_localpreference_200 150) AND (<= Config_a_RoutingPolicy_FROM_X__Seq0__Line1__set_localpreference_200 4294967295)",
                "peer_subcases": []
              }
            ]
          },
          "audit": {
            "universal_sound": true,
            "z3_result": "unsat"
          }
        }
      },
      "lines": {
        "Config_a_RoutingPolicy_FROM_S__Seq0__Line1": {
          "target": "Config_a_RoutingPolicy_FROM_S__Seq0__Line1",
          "owner": "a",
          "level": "line",
          "configs": [
            "Config_a_RoutingPolicy_FROM_S__Seq0__Line1__set_localpreference_150"
          ],
          "display": "0 – 200",
          "formula": "(>= Config_a_RoutingPolicy_FROM_S__Seq0__Line1__set_localpreference_150 0) AND (<= Config_a_RoutingPolicy_FROM_S__Seq0__Line1__set_localpreference_150 200)",
          "unrestricted": false,
          "availability": "constrained",
          "relaxed_vs_stage4": true,
          "strictly_relaxed_vs_stage4": true,
          "stage4_display": "100 – 200",
          "stage4_formula": "(>= Config_a_RoutingPolicy_FROM_S__Seq0__Line1__set_localpreference_150 100) AND (<= Config_a_RoutingPolicy_FROM_S__Seq0__Line1__set_localpreference_150 200)",
          "roles": [
            "protect"
          ],
          "contention_badges": [
            "Protect at A"
          ],
          "contention_points": [
            {
              "role": "protect",
              "kind": "protect_on_path",
              "badge": "Protect at A",
              "config_owner": "a",
              "verification_device": "a",
              "at_router": "a",
              "via_router": null,
              "good_path": [
                "x",
                "a",
                "d"
              ],
              "good_path_label": "X → A → D",
              "rival_hops": [],
              "rival_hops_label": "",
              "good_route_attrs": {},
              "good_route_summary": "",
              "rival_route_attrs": {},
              "rival_route_summary": "",
              "branch_name": "a-x",
              "provenance_id": "provenance-v1-06295230fe1abce1",
              "subcase": "on_path_stage3",
              "method": "on_path_stage3"
            }
          ],
          "provenance": {
            "constraint_provenance": [
              {
                "formula": "(>= Config_a_RoutingPolicy_FROM_S__Seq0__Line1__set_localpreference_150 0)",
                "scope": "exact_atom",
                "sources": [
                  {
                    "provenance_id": "provenance-v1-06295230fe1abce1",
                    "tagged_provenance_id": "provenance-v1-06295230fe1abce1@path_3_d_a_x",
                    "verification_device": "a",
                    "branch_name": "a-x",
                    "role": "protect",
                    "method": "on_path_stage3",
                    "path_id": "path_3_d_a_x"
                  }
                ]
              },
              {
                "formula": "(<= Config_a_RoutingPolicy_FROM_S__Seq0__Line1__set_localpreference_150 200)",
                "scope": "exact_atom",
                "sources": [
                  {
                    "provenance_id": "provenance-v1-06295230fe1abce1",
                    "tagged_provenance_id": "provenance-v1-06295230fe1abce1@path_3_d_a_x",
                    "verification_device": "a",
                    "branch_name": "a-x",
                    "role": "protect",
                    "method": "on_path_stage3",
                    "path_id": "path_3_d_a_x"
                  }
                ]
              }
            ],
            "binding_obligations": [
              {
                "provenance_id": "provenance-v1-06295230fe1abce1",
                "verification_device": "a",
                "branch_name": "a-x",
                "role": "protect",
                "method": "on_path_stage3",
                "display": "0 – 200",
                "formula": "(>= Config_a_RoutingPolicy_FROM_S__Seq0__Line1__set_localpreference_150 0) AND (<= Config_a_RoutingPolicy_FROM_S__Seq0__Line1__set_localpreference_150 200)",
                "peer_subcases": []
              }
            ]
          },
          "audit": {
            "universal_sound": true,
            "z3_result": "unsat"
          }
        },
        "Config_a_RoutingPolicy_FROM_S__Seq0__Line2": {
          "target": "Config_a_RoutingPolicy_FROM_S__Seq0__Line2",
          "owner": "a",
          "level": "line",
          "configs": [
            "Config_a_RoutingPolicy_FROM_S__Seq0__Line2__prepend_aspath_cost",
            "Config_a_RoutingPolicy_FROM_S__Seq0__Line2__prepend_aspath_enable"
          ],
          "display": "Enabled · count ≥ 1",
          "formula": "Config_a_RoutingPolicy_FROM_S__Seq0__Line2__prepend_aspath_enable AND (>= Config_a_RoutingPolicy_FROM_S__Seq0__Line2__prepend_aspath_cost 1)",
          "unrestricted": false,
          "availability": "constrained",
          "relaxed_vs_stage4": true,
          "strictly_relaxed_vs_stage4": true,
          "stage4_display": "Enabled · count = 1",
          "stage4_formula": "Config_a_RoutingPolicy_FROM_S__Seq0__Line2__prepend_aspath_enable AND (= Config_a_RoutingPolicy_FROM_S__Seq0__Line2__prepend_aspath_cost 1)",
          "roles": [
            "block"
          ],
          "contention_badges": [
            "Block at D"
          ],
          "contention_points": [
            {
              "role": "block",
              "kind": "block_on_path_peer",
              "badge": "Block at D",
              "config_owner": "a",
              "verification_device": "a",
              "at_router": "d",
              "via_router": null,
              "good_path": [
                "x",
                "b",
                "d"
              ],
              "good_path_label": "X → B → D",
              "rival_hops": [
                "s",
                "a",
                "d"
              ],
              "rival_hops_label": "S → A → D",
              "good_route_attrs": {
                "prefixLength": "32",
                "localPref": "100",
                "metric": "2",
                "originType": "0",
                "med": "0"
              },
              "good_route_summary": "LP 100 · len 2 · INCOMPLETE",
              "rival_route_attrs": {
                "prefixLength": "32",
                "localPref": "150",
                "metric": "2",
                "originType": "2",
                "med": "0"
              },
              "rival_route_summary": "LP 150 · len 2 · IGP",
              "branch_name": "a-s",
              "provenance_id": "provenance-v1-79d8e47aae918b30",
              "subcase": "subcase_2c_on_path",
              "method": "ag_general_qe:symbolic-staged-projection"
            }
          ],
          "provenance": {
            "constraint_provenance": [
              {
                "formula": "Config_a_RoutingPolicy_FROM_S__Seq0__Line2__prepend_aspath_enable",
                "scope": "exact_atom",
                "sources": [
                  {
                    "provenance_id": "provenance-v1-79d8e47aae918b30",
                    "tagged_provenance_id": "provenance-v1-79d8e47aae918b30@path_2_d_b_x",
                    "verification_device": "a",
                    "branch_name": "a-s",
                    "role": "block",
                    "method": "ag_general_qe:symbolic-staged-projection",
                    "path_id": "path_2_d_b_x"
                  }
                ]
              },
              {
                "formula": "(>= Config_a_RoutingPolicy_FROM_S__Seq0__Line2__prepend_aspath_cost 1)",
                "scope": "exact_atom",
                "sources": [
                  {
                    "provenance_id": "provenance-v1-79d8e47aae918b30",
                    "tagged_provenance_id": "provenance-v1-79d8e47aae918b30@path_2_d_b_x",
                    "verification_device": "a",
                    "branch_name": "a-s",
                    "role": "block",
                    "method": "ag_general_qe:symbolic-staged-projection",
                    "path_id": "path_2_d_b_x"
                  }
                ]
              }
            ],
            "binding_obligations": [
              {
                "provenance_id": "provenance-v1-79d8e47aae918b30",
                "verification_device": "a",
                "branch_name": "a-s",
                "role": "block",
                "method": "ag_general_qe:symbolic-staged-projection",
                "display": "Enabled · count ≥ 1",
                "formula": "Config_a_RoutingPolicy_FROM_S__Seq0__Line2__prepend_aspath_enable AND (>= Config_a_RoutingPolicy_FROM_S__Seq0__Line2__prepend_aspath_cost 1)",
                "peer_subcases": [
                  "d:subcase_2c_on_path",
                  "s:subcase_2b_import_blocked",
                  "x:subcase_2a_link_down"
                ]
              }
            ]
          },
          "audit": {
            "universal_sound": true,
            "z3_result": "unsat"
          }
        },
        "Config_a_RoutingPolicy_FROM_X__Seq0__Line1": {
          "target": "Config_a_RoutingPolicy_FROM_X__Seq0__Line1",
          "owner": "a",
          "level": "line",
          "configs": [
            "Config_a_RoutingPolicy_FROM_X__Seq0__Line1__set_localpreference_200"
          ],
          "display": "150 – 4294967295",
          "formula": "(>= Config_a_RoutingPolicy_FROM_X__Seq0__Line1__set_localpreference_200 150) AND (<= Config_a_RoutingPolicy_FROM_X__Seq0__Line1__set_localpreference_200 4294967295)",
          "unrestricted": false,
          "availability": "constrained",
          "relaxed_vs_stage4": false,
          "strictly_relaxed_vs_stage4": false,
          "stage4_display": "150 – 4294967295",
          "stage4_formula": "(>= Config_a_RoutingPolicy_FROM_X__Seq0__Line1__set_localpreference_200 150) AND (<= Config_a_RoutingPolicy_FROM_X__Seq0__Line1__set_localpreference_200 4294967295)",
          "roles": [
            "protect"
          ],
          "contention_badges": [
            "Protect at A"
          ],
          "contention_points": [
            {
              "role": "protect",
              "kind": "protect_on_path",
              "badge": "Protect at A",
              "config_owner": "a",
              "verification_device": "a",
              "at_router": "a",
              "via_router": null,
              "good_path": [
                "x",
                "a",
                "d"
              ],
              "good_path_label": "X → A → D",
              "rival_hops": [],
              "rival_hops_label": "",
              "good_route_attrs": {},
              "good_route_summary": "",
              "rival_route_attrs": {},
              "rival_route_summary": "",
              "branch_name": "a-x",
              "provenance_id": "provenance-v1-06295230fe1abce1",
              "subcase": "on_path_stage3",
              "method": "on_path_stage3"
            }
          ],
          "provenance": {
            "constraint_provenance": [
              {
                "formula": "(>= Config_a_RoutingPolicy_FROM_X__Seq0__Line1__set_localpreference_200 150)",
                "scope": "exact_atom",
                "sources": [
                  {
                    "provenance_id": "provenance-v1-06295230fe1abce1",
                    "tagged_provenance_id": "provenance-v1-06295230fe1abce1@path_3_d_a_x",
                    "verification_device": "a",
                    "branch_name": "a-x",
                    "role": "protect",
                    "method": "on_path_stage3",
                    "path_id": "path_3_d_a_x"
                  }
                ]
              },
              {
                "formula": "(<= Config_a_RoutingPolicy_FROM_X__Seq0__Line1__set_localpreference_200 4294967295)",
                "scope": "exact_atom",
                "sources": [
                  {
                    "provenance_id": "provenance-v1-06295230fe1abce1",
                    "tagged_provenance_id": "provenance-v1-06295230fe1abce1@path_3_d_a_x",
                    "verification_device": "a",
                    "branch_name": "a-x",
                    "role": "protect",
                    "method": "on_path_stage3",
                    "path_id": "path_3_d_a_x"
                  }
                ]
              }
            ],
            "binding_obligations": [
              {
                "provenance_id": "provenance-v1-06295230fe1abce1",
                "verification_device": "a",
                "branch_name": "a-x",
                "role": "protect",
                "method": "on_path_stage3",
                "display": "150 – 4294967295",
                "formula": "(>= Config_a_RoutingPolicy_FROM_X__Seq0__Line1__set_localpreference_200 150) AND (<= Config_a_RoutingPolicy_FROM_X__Seq0__Line1__set_localpreference_200 4294967295)",
                "peer_subcases": []
              }
            ]
          },
          "audit": {
            "universal_sound": true,
            "z3_result": "unsat"
          }
        }
      }
    },
    "b": {
      "fields": {
        "Config_b_CommunityList_PREPEND_S__Line1__65103_10__community": {
          "target": "Config_b_CommunityList_PREPEND_S__Line1__65103_10__community",
          "owner": "b",
          "level": "field",
          "configs": [
            "Config_b_CommunityList_PREPEND_S__Line1__65103_10__community"
          ],
          "display": "Includes 65103:10",
          "formula": "(not (= ((_ extract 0 0) Config_b_CommunityList_PREPEND_S__Line1__65103_10__community) #b0))",
          "unrestricted": false,
          "availability": "constrained",
          "relaxed_vs_stage4": false,
          "strictly_relaxed_vs_stage4": false,
          "stage4_display": "Includes 65103:10",
          "stage4_formula": "(not (= ((_ extract 0 0) Config_b_CommunityList_PREPEND_S__Line1__65103_10__community) #b0))",
          "roles": [
            "protect",
            "block"
          ],
          "contention_badges": [
            "Protect at B",
            "Block at D"
          ],
          "contention_points": [
            {
              "role": "protect",
              "kind": "protect_on_path",
              "badge": "Protect at B",
              "config_owner": "b",
              "verification_device": "b",
              "at_router": "b",
              "via_router": null,
              "good_path": [
                "x",
                "b",
                "d"
              ],
              "good_path_label": "X → B → D",
              "rival_hops": [],
              "rival_hops_label": "",
              "good_route_attrs": {},
              "good_route_summary": "",
              "rival_route_attrs": {},
              "rival_route_summary": "",
              "branch_name": "b-x",
              "provenance_id": "provenance-v1-d5204473ceef82ea",
              "subcase": "on_path_stage3",
              "method": "on_path_stage3"
            },
            {
              "role": "block",
              "kind": "block_on_path_peer",
              "badge": "Block at D",
              "config_owner": "b",
              "verification_device": "b",
              "at_router": "d",
              "via_router": null,
              "good_path": [
                "x",
                "a",
                "d"
              ],
              "good_path_label": "X → A → D",
              "rival_hops": [
                "s",
                "b",
                "d"
              ],
              "rival_hops_label": "S → B → D",
              "good_route_attrs": {
                "prefixLength": "32",
                "localPref": "100",
                "metric": "2",
                "originType": "0",
                "med": "0"
              },
              "good_route_summary": "LP 100 · len 2 · INCOMPLETE",
              "rival_route_attrs": {
                "prefixLength": "32",
                "localPref": "100",
                "metric": "2",
                "originType": "2",
                "med": "0"
              },
              "rival_route_summary": "LP 100 · len 2 · IGP",
              "branch_name": "b-s",
              "provenance_id": "provenance-v1-7031bc90dc6e870f",
              "subcase": "subcase_2c_on_path",
              "method": "ag_general_qe:symbolic-staged-projection"
            },
            {
              "role": "block",
              "kind": "block_on_path_peer",
              "badge": "Block at D",
              "config_owner": "b",
              "verification_device": "b",
              "at_router": "d",
              "via_router": null,
              "good_path": [
                "x",
                "a",
                "d"
              ],
              "good_path_label": "X → A → D",
              "rival_hops": [
                "x",
                "b",
                "d"
              ],
              "rival_hops_label": "X → B → D",
              "good_route_attrs": {
                "prefixLength": "32",
                "localPref": "100",
                "metric": "2",
                "originType": "0",
                "med": "0"
              },
              "good_route_summary": "LP 100 · len 2 · INCOMPLETE",
              "rival_route_attrs": {
                "prefixLength": "32",
                "localPref": "100",
                "metric": "1",
                "originType": "0",
                "med": "0"
              },
              "rival_route_summary": "LP 100 · len 1 · INCOMPLETE",
              "branch_name": "b-x",
              "provenance_id": "provenance-v1-d5204473ceef82ea",
              "subcase": "subcase_2c_on_path",
              "method": "ag_general_qe:symbolic-staged-projection"
            }
          ],
          "provenance": {
            "constraint_provenance": [
              {
                "formula": "(not (= ((_ extract 0 0) Config_b_CommunityList_PREPEND_S__Line1__65103_10__community) #b0))",
                "scope": "exact_atom",
                "sources": [
                  {
                    "provenance_id": "provenance-v1-d5204473ceef82ea",
                    "tagged_provenance_id": "provenance-v1-d5204473ceef82ea@path_2_d_b_x",
                    "verification_device": "b",
                    "branch_name": "b-x",
                    "role": "protect",
                    "method": "on_path_stage3",
                    "path_id": "path_2_d_b_x"
                  },
                  {
                    "provenance_id": "provenance-v1-7031bc90dc6e870f",
                    "tagged_provenance_id": "provenance-v1-7031bc90dc6e870f@path_3_d_a_x",
                    "verification_device": "b",
                    "branch_name": "b-s",
                    "role": "block",
                    "method": "ag_general_qe:symbolic-staged-projection",
                    "path_id": "path_3_d_a_x"
                  },
                  {
                    "provenance_id": "provenance-v1-d5204473ceef82ea",
                    "tagged_provenance_id": "provenance-v1-d5204473ceef82ea@path_3_d_a_x",
                    "verification_device": "b",
                    "branch_name": "b-x",
                    "role": "block",
                    "method": "ag_general_qe:symbolic-staged-projection",
                    "path_id": "path_3_d_a_x"
                  }
                ]
              }
            ],
            "binding_obligations": [
              {
                "provenance_id": "provenance-v1-d5204473ceef82ea",
                "verification_device": "b",
                "branch_name": "b-x",
                "role": "protect",
                "method": "on_path_stage3",
                "display": "Includes 65103:10",
                "formula": "(not (= ((_ extract 0 0) Config_b_CommunityList_PREPEND_S__Line1__65103_10__community) #b0))",
                "peer_subcases": []
              },
              {
                "provenance_id": "provenance-v1-7031bc90dc6e870f",
                "verification_device": "b",
                "branch_name": "b-s",
                "role": "block",
                "method": "ag_general_qe:symbolic-staged-projection",
                "display": "Includes 65103:10",
                "formula": "(not (= ((_ extract 0 0) Config_b_CommunityList_PREPEND_S__Line1__65103_10__community) #b0))",
                "peer_subcases": [
                  "d:subcase_2c_on_path",
                  "s:subcase_2b_import_blocked",
                  "x:subcase_2a_link_down"
                ]
              },
              {
                "provenance_id": "provenance-v1-d5204473ceef82ea",
                "verification_device": "b",
                "branch_name": "b-x",
                "role": "block",
                "method": "ag_general_qe:symbolic-staged-projection",
                "display": "Includes 65103:10",
                "formula": "(not (= ((_ extract 0 0) Config_b_CommunityList_PREPEND_S__Line1__65103_10__community) #b0))",
                "peer_subcases": [
                  "d:subcase_2c_on_path",
                  "s:subcase_2b_import_blocked",
                  "x:subcase_2b_import_blocked"
                ]
              }
            ]
          },
          "audit": {
            "universal_sound": true,
            "z3_result": "unsat"
          }
        },
        "Config_b_CommunityList_PREPEND_S__Line1__action": {
          "target": "Config_b_CommunityList_PREPEND_S__Line1__action",
          "owner": "b",
          "level": "field",
          "configs": [
            "Config_b_CommunityList_PREPEND_S__Line1__action"
          ],
          "display": "Permit",
          "formula": "Config_b_CommunityList_PREPEND_S__Line1__action",
          "unrestricted": false,
          "availability": "constrained",
          "relaxed_vs_stage4": false,
          "strictly_relaxed_vs_stage4": false,
          "stage4_display": "Permit",
          "stage4_formula": "Config_b_CommunityList_PREPEND_S__Line1__action",
          "roles": [
            "protect",
            "block"
          ],
          "contention_badges": [
            "Protect at B",
            "Block at D"
          ],
          "contention_points": [
            {
              "role": "protect",
              "kind": "protect_on_path",
              "badge": "Protect at B",
              "config_owner": "b",
              "verification_device": "b",
              "at_router": "b",
              "via_router": null,
              "good_path": [
                "x",
                "b",
                "d"
              ],
              "good_path_label": "X → B → D",
              "rival_hops": [],
              "rival_hops_label": "",
              "good_route_attrs": {},
              "good_route_summary": "",
              "rival_route_attrs": {},
              "rival_route_summary": "",
              "branch_name": "b-x",
              "provenance_id": "provenance-v1-d5204473ceef82ea",
              "subcase": "on_path_stage3",
              "method": "on_path_stage3"
            },
            {
              "role": "block",
              "kind": "block_on_path_peer",
              "badge": "Block at D",
              "config_owner": "b",
              "verification_device": "b",
              "at_router": "d",
              "via_router": null,
              "good_path": [
                "x",
                "a",
                "d"
              ],
              "good_path_label": "X → A → D",
              "rival_hops": [
                "s",
                "b",
                "d"
              ],
              "rival_hops_label": "S → B → D",
              "good_route_attrs": {
                "prefixLength": "32",
                "localPref": "100",
                "metric": "2",
                "originType": "0",
                "med": "0"
              },
              "good_route_summary": "LP 100 · len 2 · INCOMPLETE",
              "rival_route_attrs": {
                "prefixLength": "32",
                "localPref": "100",
                "metric": "2",
                "originType": "2",
                "med": "0"
              },
              "rival_route_summary": "LP 100 · len 2 · IGP",
              "branch_name": "b-s",
              "provenance_id": "provenance-v1-7031bc90dc6e870f",
              "subcase": "subcase_2c_on_path",
              "method": "ag_general_qe:symbolic-staged-projection"
            },
            {
              "role": "block",
              "kind": "block_on_path_peer",
              "badge": "Block at D",
              "config_owner": "b",
              "verification_device": "b",
              "at_router": "d",
              "via_router": null,
              "good_path": [
                "x",
                "a",
                "d"
              ],
              "good_path_label": "X → A → D",
              "rival_hops": [
                "x",
                "b",
                "d"
              ],
              "rival_hops_label": "X → B → D",
              "good_route_attrs": {
                "prefixLength": "32",
                "localPref": "100",
                "metric": "2",
                "originType": "0",
                "med": "0"
              },
              "good_route_summary": "LP 100 · len 2 · INCOMPLETE",
              "rival_route_attrs": {
                "prefixLength": "32",
                "localPref": "100",
                "metric": "1",
                "originType": "0",
                "med": "0"
              },
              "rival_route_summary": "LP 100 · len 1 · INCOMPLETE",
              "branch_name": "b-x",
              "provenance_id": "provenance-v1-d5204473ceef82ea",
              "subcase": "subcase_2c_on_path",
              "method": "ag_general_qe:symbolic-staged-projection"
            }
          ],
          "provenance": {
            "constraint_provenance": [
              {
                "formula": "Config_b_CommunityList_PREPEND_S__Line1__action",
                "scope": "exact_atom",
                "sources": [
                  {
                    "provenance_id": "provenance-v1-d5204473ceef82ea",
                    "tagged_provenance_id": "provenance-v1-d5204473ceef82ea@path_2_d_b_x",
                    "verification_device": "b",
                    "branch_name": "b-x",
                    "role": "protect",
                    "method": "on_path_stage3",
                    "path_id": "path_2_d_b_x"
                  },
                  {
                    "provenance_id": "provenance-v1-7031bc90dc6e870f",
                    "tagged_provenance_id": "provenance-v1-7031bc90dc6e870f@path_3_d_a_x",
                    "verification_device": "b",
                    "branch_name": "b-s",
                    "role": "block",
                    "method": "ag_general_qe:symbolic-staged-projection",
                    "path_id": "path_3_d_a_x"
                  },
                  {
                    "provenance_id": "provenance-v1-d5204473ceef82ea",
                    "tagged_provenance_id": "provenance-v1-d5204473ceef82ea@path_3_d_a_x",
                    "verification_device": "b",
                    "branch_name": "b-x",
                    "role": "block",
                    "method": "ag_general_qe:symbolic-staged-projection",
                    "path_id": "path_3_d_a_x"
                  }
                ]
              }
            ],
            "binding_obligations": [
              {
                "provenance_id": "provenance-v1-d5204473ceef82ea",
                "verification_device": "b",
                "branch_name": "b-x",
                "role": "protect",
                "method": "on_path_stage3",
                "display": "Permit",
                "formula": "Config_b_CommunityList_PREPEND_S__Line1__action",
                "peer_subcases": []
              },
              {
                "provenance_id": "provenance-v1-7031bc90dc6e870f",
                "verification_device": "b",
                "branch_name": "b-s",
                "role": "block",
                "method": "ag_general_qe:symbolic-staged-projection",
                "display": "Permit",
                "formula": "Config_b_CommunityList_PREPEND_S__Line1__action",
                "peer_subcases": [
                  "d:subcase_2c_on_path",
                  "s:subcase_2b_import_blocked",
                  "x:subcase_2a_link_down"
                ]
              },
              {
                "provenance_id": "provenance-v1-d5204473ceef82ea",
                "verification_device": "b",
                "branch_name": "b-x",
                "role": "block",
                "method": "ag_general_qe:symbolic-staged-projection",
                "display": "Permit",
                "formula": "Config_b_CommunityList_PREPEND_S__Line1__action",
                "peer_subcases": [
                  "d:subcase_2c_on_path",
                  "s:subcase_2b_import_blocked",
                  "x:subcase_2b_import_blocked"
                ]
              }
            ]
          },
          "audit": {
            "universal_sound": true,
            "z3_result": "unsat"
          }
        },
        "Config_b_CommunityList_PREPEND_S__Line1__enable": {
          "target": "Config_b_CommunityList_PREPEND_S__Line1__enable",
          "owner": "b",
          "level": "field",
          "configs": [
            "Config_b_CommunityList_PREPEND_S__Line1__enable"
          ],
          "display": "Enabled",
          "formula": "Config_b_CommunityList_PREPEND_S__Line1__enable",
          "unrestricted": false,
          "availability": "constrained",
          "relaxed_vs_stage4": false,
          "strictly_relaxed_vs_stage4": false,
          "stage4_display": "Enabled",
          "stage4_formula": "Config_b_CommunityList_PREPEND_S__Line1__enable",
          "roles": [
            "protect",
            "block"
          ],
          "contention_badges": [
            "Protect at B",
            "Block at D"
          ],
          "contention_points": [
            {
              "role": "protect",
              "kind": "protect_on_path",
              "badge": "Protect at B",
              "config_owner": "b",
              "verification_device": "b",
              "at_router": "b",
              "via_router": null,
              "good_path": [
                "x",
                "b",
                "d"
              ],
              "good_path_label": "X → B → D",
              "rival_hops": [],
              "rival_hops_label": "",
              "good_route_attrs": {},
              "good_route_summary": "",
              "rival_route_attrs": {},
              "rival_route_summary": "",
              "branch_name": "b-x",
              "provenance_id": "provenance-v1-d5204473ceef82ea",
              "subcase": "on_path_stage3",
              "method": "on_path_stage3"
            },
            {
              "role": "block",
              "kind": "block_on_path_peer",
              "badge": "Block at D",
              "config_owner": "b",
              "verification_device": "b",
              "at_router": "d",
              "via_router": null,
              "good_path": [
                "x",
                "a",
                "d"
              ],
              "good_path_label": "X → A → D",
              "rival_hops": [
                "s",
                "b",
                "d"
              ],
              "rival_hops_label": "S → B → D",
              "good_route_attrs": {
                "prefixLength": "32",
                "localPref": "100",
                "metric": "2",
                "originType": "0",
                "med": "0"
              },
              "good_route_summary": "LP 100 · len 2 · INCOMPLETE",
              "rival_route_attrs": {
                "prefixLength": "32",
                "localPref": "100",
                "metric": "2",
                "originType": "2",
                "med": "0"
              },
              "rival_route_summary": "LP 100 · len 2 · IGP",
              "branch_name": "b-s",
              "provenance_id": "provenance-v1-7031bc90dc6e870f",
              "subcase": "subcase_2c_on_path",
              "method": "ag_general_qe:symbolic-staged-projection"
            },
            {
              "role": "block",
              "kind": "block_on_path_peer",
              "badge": "Block at D",
              "config_owner": "b",
              "verification_device": "b",
              "at_router": "d",
              "via_router": null,
              "good_path": [
                "x",
                "a",
                "d"
              ],
              "good_path_label": "X → A → D",
              "rival_hops": [
                "x",
                "b",
                "d"
              ],
              "rival_hops_label": "X → B → D",
              "good_route_attrs": {
                "prefixLength": "32",
                "localPref": "100",
                "metric": "2",
                "originType": "0",
                "med": "0"
              },
              "good_route_summary": "LP 100 · len 2 · INCOMPLETE",
              "rival_route_attrs": {
                "prefixLength": "32",
                "localPref": "100",
                "metric": "1",
                "originType": "0",
                "med": "0"
              },
              "rival_route_summary": "LP 100 · len 1 · INCOMPLETE",
              "branch_name": "b-x",
              "provenance_id": "provenance-v1-d5204473ceef82ea",
              "subcase": "subcase_2c_on_path",
              "method": "ag_general_qe:symbolic-staged-projection"
            }
          ],
          "provenance": {
            "constraint_provenance": [
              {
                "formula": "Config_b_CommunityList_PREPEND_S__Line1__enable",
                "scope": "exact_atom",
                "sources": [
                  {
                    "provenance_id": "provenance-v1-d5204473ceef82ea",
                    "tagged_provenance_id": "provenance-v1-d5204473ceef82ea@path_2_d_b_x",
                    "verification_device": "b",
                    "branch_name": "b-x",
                    "role": "protect",
                    "method": "on_path_stage3",
                    "path_id": "path_2_d_b_x"
                  },
                  {
                    "provenance_id": "provenance-v1-7031bc90dc6e870f",
                    "tagged_provenance_id": "provenance-v1-7031bc90dc6e870f@path_3_d_a_x",
                    "verification_device": "b",
                    "branch_name": "b-s",
                    "role": "block",
                    "method": "ag_general_qe:symbolic-staged-projection",
                    "path_id": "path_3_d_a_x"
                  },
                  {
                    "provenance_id": "provenance-v1-d5204473ceef82ea",
                    "tagged_provenance_id": "provenance-v1-d5204473ceef82ea@path_3_d_a_x",
                    "verification_device": "b",
                    "branch_name": "b-x",
                    "role": "block",
                    "method": "ag_general_qe:symbolic-staged-projection",
                    "path_id": "path_3_d_a_x"
                  }
                ]
              }
            ],
            "binding_obligations": [
              {
                "provenance_id": "provenance-v1-d5204473ceef82ea",
                "verification_device": "b",
                "branch_name": "b-x",
                "role": "protect",
                "method": "on_path_stage3",
                "display": "Enabled",
                "formula": "Config_b_CommunityList_PREPEND_S__Line1__enable",
                "peer_subcases": []
              },
              {
                "provenance_id": "provenance-v1-7031bc90dc6e870f",
                "verification_device": "b",
                "branch_name": "b-s",
                "role": "block",
                "method": "ag_general_qe:symbolic-staged-projection",
                "display": "Enabled",
                "formula": "Config_b_CommunityList_PREPEND_S__Line1__enable",
                "peer_subcases": [
                  "d:subcase_2c_on_path",
                  "s:subcase_2b_import_blocked",
                  "x:subcase_2a_link_down"
                ]
              },
              {
                "provenance_id": "provenance-v1-d5204473ceef82ea",
                "verification_device": "b",
                "branch_name": "b-x",
                "role": "block",
                "method": "ag_general_qe:symbolic-staged-projection",
                "display": "Enabled",
                "formula": "Config_b_CommunityList_PREPEND_S__Line1__enable",
                "peer_subcases": [
                  "d:subcase_2c_on_path",
                  "s:subcase_2b_import_blocked",
                  "x:subcase_2b_import_blocked"
                ]
              }
            ]
          },
          "audit": {
            "universal_sound": true,
            "z3_result": "unsat"
          }
        },
        "Config_b_RoutingPolicy_FROM_S__Seq10__Line1__match_community_list_enable": {
          "target": "Config_b_RoutingPolicy_FROM_S__Seq10__Line1__match_community_list_enable",
          "owner": "b",
          "level": "field",
          "configs": [
            "Config_b_RoutingPolicy_FROM_S__Seq10__Line1__match_community_list_enable"
          ],
          "display": "Enabled",
          "formula": "Config_b_RoutingPolicy_FROM_S__Seq10__Line1__match_community_list_enable",
          "unrestricted": false,
          "availability": "constrained",
          "relaxed_vs_stage4": false,
          "strictly_relaxed_vs_stage4": false,
          "stage4_display": "Enabled",
          "stage4_formula": "Config_b_RoutingPolicy_FROM_S__Seq10__Line1__match_community_list_enable",
          "roles": [
            "protect",
            "block"
          ],
          "contention_badges": [
            "Protect at B",
            "Block at D"
          ],
          "contention_points": [
            {
              "role": "protect",
              "kind": "protect_on_path",
              "badge": "Protect at B",
              "config_owner": "b",
              "verification_device": "b",
              "at_router": "b",
              "via_router": null,
              "good_path": [
                "x",
                "b",
                "d"
              ],
              "good_path_label": "X → B → D",
              "rival_hops": [],
              "rival_hops_label": "",
              "good_route_attrs": {},
              "good_route_summary": "",
              "rival_route_attrs": {},
              "rival_route_summary": "",
              "branch_name": "b-x",
              "provenance_id": "provenance-v1-d5204473ceef82ea",
              "subcase": "on_path_stage3",
              "method": "on_path_stage3"
            },
            {
              "role": "block",
              "kind": "block_on_path_peer",
              "badge": "Block at D",
              "config_owner": "b",
              "verification_device": "b",
              "at_router": "d",
              "via_router": null,
              "good_path": [
                "x",
                "a",
                "d"
              ],
              "good_path_label": "X → A → D",
              "rival_hops": [
                "s",
                "b",
                "d"
              ],
              "rival_hops_label": "S → B → D",
              "good_route_attrs": {
                "prefixLength": "32",
                "localPref": "100",
                "metric": "2",
                "originType": "0",
                "med": "0"
              },
              "good_route_summary": "LP 100 · len 2 · INCOMPLETE",
              "rival_route_attrs": {
                "prefixLength": "32",
                "localPref": "100",
                "metric": "2",
                "originType": "2",
                "med": "0"
              },
              "rival_route_summary": "LP 100 · len 2 · IGP",
              "branch_name": "b-s",
              "provenance_id": "provenance-v1-7031bc90dc6e870f",
              "subcase": "subcase_2c_on_path",
              "method": "ag_general_qe:symbolic-staged-projection"
            },
            {
              "role": "block",
              "kind": "block_on_path_peer",
              "badge": "Block at D",
              "config_owner": "b",
              "verification_device": "b",
              "at_router": "d",
              "via_router": null,
              "good_path": [
                "x",
                "a",
                "d"
              ],
              "good_path_label": "X → A → D",
              "rival_hops": [
                "x",
                "b",
                "d"
              ],
              "rival_hops_label": "X → B → D",
              "good_route_attrs": {
                "prefixLength": "32",
                "localPref": "100",
                "metric": "2",
                "originType": "0",
                "med": "0"
              },
              "good_route_summary": "LP 100 · len 2 · INCOMPLETE",
              "rival_route_attrs": {
                "prefixLength": "32",
                "localPref": "100",
                "metric": "1",
                "originType": "0",
                "med": "0"
              },
              "rival_route_summary": "LP 100 · len 1 · INCOMPLETE",
              "branch_name": "b-x",
              "provenance_id": "provenance-v1-d5204473ceef82ea",
              "subcase": "subcase_2c_on_path",
              "method": "ag_general_qe:symbolic-staged-projection"
            }
          ],
          "provenance": {
            "constraint_provenance": [
              {
                "formula": "Config_b_RoutingPolicy_FROM_S__Seq10__Line1__match_community_list_enable",
                "scope": "exact_atom",
                "sources": [
                  {
                    "provenance_id": "provenance-v1-d5204473ceef82ea",
                    "tagged_provenance_id": "provenance-v1-d5204473ceef82ea@path_2_d_b_x",
                    "verification_device": "b",
                    "branch_name": "b-x",
                    "role": "protect",
                    "method": "on_path_stage3",
                    "path_id": "path_2_d_b_x"
                  },
                  {
                    "provenance_id": "provenance-v1-7031bc90dc6e870f",
                    "tagged_provenance_id": "provenance-v1-7031bc90dc6e870f@path_3_d_a_x",
                    "verification_device": "b",
                    "branch_name": "b-s",
                    "role": "block",
                    "method": "ag_general_qe:symbolic-staged-projection",
                    "path_id": "path_3_d_a_x"
                  },
                  {
                    "provenance_id": "provenance-v1-d5204473ceef82ea",
                    "tagged_provenance_id": "provenance-v1-d5204473ceef82ea@path_3_d_a_x",
                    "verification_device": "b",
                    "branch_name": "b-x",
                    "role": "block",
                    "method": "ag_general_qe:symbolic-staged-projection",
                    "path_id": "path_3_d_a_x"
                  }
                ]
              }
            ],
            "binding_obligations": [
              {
                "provenance_id": "provenance-v1-d5204473ceef82ea",
                "verification_device": "b",
                "branch_name": "b-x",
                "role": "protect",
                "method": "on_path_stage3",
                "display": "Enabled",
                "formula": "Config_b_RoutingPolicy_FROM_S__Seq10__Line1__match_community_list_enable",
                "peer_subcases": []
              },
              {
                "provenance_id": "provenance-v1-7031bc90dc6e870f",
                "verification_device": "b",
                "branch_name": "b-s",
                "role": "block",
                "method": "ag_general_qe:symbolic-staged-projection",
                "display": "Enabled",
                "formula": "Config_b_RoutingPolicy_FROM_S__Seq10__Line1__match_community_list_enable",
                "peer_subcases": [
                  "d:subcase_2c_on_path",
                  "s:subcase_2b_import_blocked",
                  "x:subcase_2a_link_down"
                ]
              },
              {
                "provenance_id": "provenance-v1-d5204473ceef82ea",
                "verification_device": "b",
                "branch_name": "b-x",
                "role": "block",
                "method": "ag_general_qe:symbolic-staged-projection",
                "display": "Enabled",
                "formula": "Config_b_RoutingPolicy_FROM_S__Seq10__Line1__match_community_list_enable",
                "peer_subcases": [
                  "d:subcase_2c_on_path",
                  "s:subcase_2b_import_blocked",
                  "x:subcase_2b_import_blocked"
                ]
              }
            ]
          },
          "audit": {
            "universal_sound": true,
            "z3_result": "unsat"
          }
        },
        "Config_b_RoutingPolicy_FROM_S__Seq10__Line2__prepend_aspath_cost": {
          "target": "Config_b_RoutingPolicy_FROM_S__Seq10__Line2__prepend_aspath_cost",
          "owner": "b",
          "level": "field",
          "configs": [
            "Config_b_RoutingPolicy_FROM_S__Seq10__Line2__prepend_aspath_cost"
          ],
          "display": "count ≥ 1",
          "formula": "(>= Config_b_RoutingPolicy_FROM_S__Seq10__Line2__prepend_aspath_cost 1)",
          "unrestricted": false,
          "availability": "constrained",
          "relaxed_vs_stage4": true,
          "strictly_relaxed_vs_stage4": true,
          "stage4_display": "count = 1",
          "stage4_formula": "(= Config_b_RoutingPolicy_FROM_S__Seq10__Line2__prepend_aspath_cost 1)",
          "roles": [
            "protect",
            "block"
          ],
          "contention_badges": [
            "Protect at B",
            "Block at D"
          ],
          "contention_points": [
            {
              "role": "protect",
              "kind": "protect_on_path",
              "badge": "Protect at B",
              "config_owner": "b",
              "verification_device": "b",
              "at_router": "b",
              "via_router": null,
              "good_path": [
                "x",
                "b",
                "d"
              ],
              "good_path_label": "X → B → D",
              "rival_hops": [],
              "rival_hops_label": "",
              "good_route_attrs": {},
              "good_route_summary": "",
              "rival_route_attrs": {},
              "rival_route_summary": "",
              "branch_name": "b-x",
              "provenance_id": "provenance-v1-d5204473ceef82ea",
              "subcase": "on_path_stage3",
              "method": "on_path_stage3"
            },
            {
              "role": "block",
              "kind": "block_on_path_peer",
              "badge": "Block at D",
              "config_owner": "b",
              "verification_device": "b",
              "at_router": "d",
              "via_router": null,
              "good_path": [
                "x",
                "a",
                "d"
              ],
              "good_path_label": "X → A → D",
              "rival_hops": [
                "s",
                "b",
                "d"
              ],
              "rival_hops_label": "S → B → D",
              "good_route_attrs": {
                "prefixLength": "32",
                "localPref": "100",
                "metric": "2",
                "originType": "0",
                "med": "0"
              },
              "good_route_summary": "LP 100 · len 2 · INCOMPLETE",
              "rival_route_attrs": {
                "prefixLength": "32",
                "localPref": "100",
                "metric": "2",
                "originType": "2",
                "med": "0"
              },
              "rival_route_summary": "LP 100 · len 2 · IGP",
              "branch_name": "b-s",
              "provenance_id": "provenance-v1-7031bc90dc6e870f",
              "subcase": "subcase_2c_on_path",
              "method": "ag_general_qe:symbolic-staged-projection"
            },
            {
              "role": "block",
              "kind": "block_on_path_peer",
              "badge": "Block at D",
              "config_owner": "b",
              "verification_device": "b",
              "at_router": "d",
              "via_router": null,
              "good_path": [
                "x",
                "a",
                "d"
              ],
              "good_path_label": "X → A → D",
              "rival_hops": [
                "x",
                "b",
                "d"
              ],
              "rival_hops_label": "X → B → D",
              "good_route_attrs": {
                "prefixLength": "32",
                "localPref": "100",
                "metric": "2",
                "originType": "0",
                "med": "0"
              },
              "good_route_summary": "LP 100 · len 2 · INCOMPLETE",
              "rival_route_attrs": {
                "prefixLength": "32",
                "localPref": "100",
                "metric": "1",
                "originType": "0",
                "med": "0"
              },
              "rival_route_summary": "LP 100 · len 1 · INCOMPLETE",
              "branch_name": "b-x",
              "provenance_id": "provenance-v1-d5204473ceef82ea",
              "subcase": "subcase_2c_on_path",
              "method": "ag_general_qe:symbolic-staged-projection"
            }
          ],
          "provenance": {
            "constraint_provenance": [
              {
                "formula": "(>= Config_b_RoutingPolicy_FROM_S__Seq10__Line2__prepend_aspath_cost 1)",
                "scope": "exact_atom",
                "sources": [
                  {
                    "provenance_id": "provenance-v1-d5204473ceef82ea",
                    "tagged_provenance_id": "provenance-v1-d5204473ceef82ea@path_2_d_b_x",
                    "verification_device": "b",
                    "branch_name": "b-x",
                    "role": "protect",
                    "method": "on_path_stage3",
                    "path_id": "path_2_d_b_x"
                  },
                  {
                    "provenance_id": "provenance-v1-7031bc90dc6e870f",
                    "tagged_provenance_id": "provenance-v1-7031bc90dc6e870f@path_3_d_a_x",
                    "verification_device": "b",
                    "branch_name": "b-s",
                    "role": "block",
                    "method": "ag_general_qe:symbolic-staged-projection",
                    "path_id": "path_3_d_a_x"
                  },
                  {
                    "provenance_id": "provenance-v1-d5204473ceef82ea",
                    "tagged_provenance_id": "provenance-v1-d5204473ceef82ea@path_3_d_a_x",
                    "verification_device": "b",
                    "branch_name": "b-x",
                    "role": "block",
                    "method": "ag_general_qe:symbolic-staged-projection",
                    "path_id": "path_3_d_a_x"
                  }
                ]
              }
            ],
            "binding_obligations": [
              {
                "provenance_id": "provenance-v1-d5204473ceef82ea",
                "verification_device": "b",
                "branch_name": "b-x",
                "role": "protect",
                "method": "on_path_stage3",
                "display": "count ≥ 1",
                "formula": "(>= Config_b_RoutingPolicy_FROM_S__Seq10__Line2__prepend_aspath_cost 1)",
                "peer_subcases": []
              },
              {
                "provenance_id": "provenance-v1-7031bc90dc6e870f",
                "verification_device": "b",
                "branch_name": "b-s",
                "role": "block",
                "method": "ag_general_qe:symbolic-staged-projection",
                "display": "count ≥ 1",
                "formula": "(>= Config_b_RoutingPolicy_FROM_S__Seq10__Line2__prepend_aspath_cost 1)",
                "peer_subcases": [
                  "d:subcase_2c_on_path",
                  "s:subcase_2b_import_blocked",
                  "x:subcase_2a_link_down"
                ]
              },
              {
                "provenance_id": "provenance-v1-d5204473ceef82ea",
                "verification_device": "b",
                "branch_name": "b-x",
                "role": "block",
                "method": "ag_general_qe:symbolic-staged-projection",
                "display": "count ≥ 1",
                "formula": "(>= Config_b_RoutingPolicy_FROM_S__Seq10__Line2__prepend_aspath_cost 1)",
                "peer_subcases": [
                  "d:subcase_2c_on_path",
                  "s:subcase_2b_import_blocked",
                  "x:subcase_2b_import_blocked"
                ]
              }
            ]
          },
          "audit": {
            "universal_sound": true,
            "z3_result": "unsat"
          }
        },
        "Config_b_RoutingPolicy_FROM_S__Seq10__Line2__prepend_aspath_enable": {
          "target": "Config_b_RoutingPolicy_FROM_S__Seq10__Line2__prepend_aspath_enable",
          "owner": "b",
          "level": "field",
          "configs": [
            "Config_b_RoutingPolicy_FROM_S__Seq10__Line2__prepend_aspath_enable"
          ],
          "display": "Enabled",
          "formula": "Config_b_RoutingPolicy_FROM_S__Seq10__Line2__prepend_aspath_enable",
          "unrestricted": false,
          "availability": "constrained",
          "relaxed_vs_stage4": false,
          "strictly_relaxed_vs_stage4": false,
          "stage4_display": "Enabled",
          "stage4_formula": "Config_b_RoutingPolicy_FROM_S__Seq10__Line2__prepend_aspath_enable",
          "roles": [
            "protect",
            "block"
          ],
          "contention_badges": [
            "Protect at B",
            "Block at D"
          ],
          "contention_points": [
            {
              "role": "protect",
              "kind": "protect_on_path",
              "badge": "Protect at B",
              "config_owner": "b",
              "verification_device": "b",
              "at_router": "b",
              "via_router": null,
              "good_path": [
                "x",
                "b",
                "d"
              ],
              "good_path_label": "X → B → D",
              "rival_hops": [],
              "rival_hops_label": "",
              "good_route_attrs": {},
              "good_route_summary": "",
              "rival_route_attrs": {},
              "rival_route_summary": "",
              "branch_name": "b-x",
              "provenance_id": "provenance-v1-d5204473ceef82ea",
              "subcase": "on_path_stage3",
              "method": "on_path_stage3"
            },
            {
              "role": "block",
              "kind": "block_on_path_peer",
              "badge": "Block at D",
              "config_owner": "b",
              "verification_device": "b",
              "at_router": "d",
              "via_router": null,
              "good_path": [
                "x",
                "a",
                "d"
              ],
              "good_path_label": "X → A → D",
              "rival_hops": [
                "s",
                "b",
                "d"
              ],
              "rival_hops_label": "S → B → D",
              "good_route_attrs": {
                "prefixLength": "32",
                "localPref": "100",
                "metric": "2",
                "originType": "0",
                "med": "0"
              },
              "good_route_summary": "LP 100 · len 2 · INCOMPLETE",
              "rival_route_attrs": {
                "prefixLength": "32",
                "localPref": "100",
                "metric": "2",
                "originType": "2",
                "med": "0"
              },
              "rival_route_summary": "LP 100 · len 2 · IGP",
              "branch_name": "b-s",
              "provenance_id": "provenance-v1-7031bc90dc6e870f",
              "subcase": "subcase_2c_on_path",
              "method": "ag_general_qe:symbolic-staged-projection"
            },
            {
              "role": "block",
              "kind": "block_on_path_peer",
              "badge": "Block at D",
              "config_owner": "b",
              "verification_device": "b",
              "at_router": "d",
              "via_router": null,
              "good_path": [
                "x",
                "a",
                "d"
              ],
              "good_path_label": "X → A → D",
              "rival_hops": [
                "x",
                "b",
                "d"
              ],
              "rival_hops_label": "X → B → D",
              "good_route_attrs": {
                "prefixLength": "32",
                "localPref": "100",
                "metric": "2",
                "originType": "0",
                "med": "0"
              },
              "good_route_summary": "LP 100 · len 2 · INCOMPLETE",
              "rival_route_attrs": {
                "prefixLength": "32",
                "localPref": "100",
                "metric": "1",
                "originType": "0",
                "med": "0"
              },
              "rival_route_summary": "LP 100 · len 1 · INCOMPLETE",
              "branch_name": "b-x",
              "provenance_id": "provenance-v1-d5204473ceef82ea",
              "subcase": "subcase_2c_on_path",
              "method": "ag_general_qe:symbolic-staged-projection"
            }
          ],
          "provenance": {
            "constraint_provenance": [
              {
                "formula": "Config_b_RoutingPolicy_FROM_S__Seq10__Line2__prepend_aspath_enable",
                "scope": "exact_atom",
                "sources": [
                  {
                    "provenance_id": "provenance-v1-d5204473ceef82ea",
                    "tagged_provenance_id": "provenance-v1-d5204473ceef82ea@path_2_d_b_x",
                    "verification_device": "b",
                    "branch_name": "b-x",
                    "role": "protect",
                    "method": "on_path_stage3",
                    "path_id": "path_2_d_b_x"
                  },
                  {
                    "provenance_id": "provenance-v1-7031bc90dc6e870f",
                    "tagged_provenance_id": "provenance-v1-7031bc90dc6e870f@path_3_d_a_x",
                    "verification_device": "b",
                    "branch_name": "b-s",
                    "role": "block",
                    "method": "ag_general_qe:symbolic-staged-projection",
                    "path_id": "path_3_d_a_x"
                  },
                  {
                    "provenance_id": "provenance-v1-d5204473ceef82ea",
                    "tagged_provenance_id": "provenance-v1-d5204473ceef82ea@path_3_d_a_x",
                    "verification_device": "b",
                    "branch_name": "b-x",
                    "role": "block",
                    "method": "ag_general_qe:symbolic-staged-projection",
                    "path_id": "path_3_d_a_x"
                  }
                ]
              }
            ],
            "binding_obligations": [
              {
                "provenance_id": "provenance-v1-d5204473ceef82ea",
                "verification_device": "b",
                "branch_name": "b-x",
                "role": "protect",
                "method": "on_path_stage3",
                "display": "Enabled",
                "formula": "Config_b_RoutingPolicy_FROM_S__Seq10__Line2__prepend_aspath_enable",
                "peer_subcases": []
              },
              {
                "provenance_id": "provenance-v1-7031bc90dc6e870f",
                "verification_device": "b",
                "branch_name": "b-s",
                "role": "block",
                "method": "ag_general_qe:symbolic-staged-projection",
                "display": "Enabled",
                "formula": "Config_b_RoutingPolicy_FROM_S__Seq10__Line2__prepend_aspath_enable",
                "peer_subcases": [
                  "d:subcase_2c_on_path",
                  "s:subcase_2b_import_blocked",
                  "x:subcase_2a_link_down"
                ]
              },
              {
                "provenance_id": "provenance-v1-d5204473ceef82ea",
                "verification_device": "b",
                "branch_name": "b-x",
                "role": "block",
                "method": "ag_general_qe:symbolic-staged-projection",
                "display": "Enabled",
                "formula": "Config_b_RoutingPolicy_FROM_S__Seq10__Line2__prepend_aspath_enable",
                "peer_subcases": [
                  "d:subcase_2c_on_path",
                  "s:subcase_2b_import_blocked",
                  "x:subcase_2b_import_blocked"
                ]
              }
            ]
          },
          "audit": {
            "universal_sound": true,
            "z3_result": "unsat"
          }
        }
      },
      "lines": {
        "Config_b_CommunityList_PREPEND_S__Line1": {
          "target": "Config_b_CommunityList_PREPEND_S__Line1",
          "owner": "b",
          "level": "line",
          "configs": [
            "Config_b_CommunityList_PREPEND_S__Line1__65103_10__community",
            "Config_b_CommunityList_PREPEND_S__Line1__action",
            "Config_b_CommunityList_PREPEND_S__Line1__enable"
          ],
          "display": "Permit · Enabled · Includes 65103:10",
          "formula": "Config_b_CommunityList_PREPEND_S__Line1__action AND Config_b_CommunityList_PREPEND_S__Line1__enable AND (not (= ((_ extract 0 0) Config_b_CommunityList_PREPEND_S__Line1__65103_10__community) #b0))",
          "unrestricted": false,
          "availability": "constrained",
          "relaxed_vs_stage4": false,
          "strictly_relaxed_vs_stage4": false,
          "stage4_display": "Permit · Enabled · Includes 65103:10",
          "stage4_formula": "(not (= ((_ extract 0 0) Config_b_CommunityList_PREPEND_S__Line1__65103_10__community) #b0)) AND Config_b_CommunityList_PREPEND_S__Line1__action AND Config_b_CommunityList_PREPEND_S__Line1__enable",
          "roles": [
            "protect",
            "block"
          ],
          "contention_badges": [
            "Protect at B",
            "Block at D"
          ],
          "contention_points": [
            {
              "role": "protect",
              "kind": "protect_on_path",
              "badge": "Protect at B",
              "config_owner": "b",
              "verification_device": "b",
              "at_router": "b",
              "via_router": null,
              "good_path": [
                "x",
                "b",
                "d"
              ],
              "good_path_label": "X → B → D",
              "rival_hops": [],
              "rival_hops_label": "",
              "good_route_attrs": {},
              "good_route_summary": "",
              "rival_route_attrs": {},
              "rival_route_summary": "",
              "branch_name": "b-x",
              "provenance_id": "provenance-v1-d5204473ceef82ea",
              "subcase": "on_path_stage3",
              "method": "on_path_stage3"
            },
            {
              "role": "block",
              "kind": "block_on_path_peer",
              "badge": "Block at D",
              "config_owner": "b",
              "verification_device": "b",
              "at_router": "d",
              "via_router": null,
              "good_path": [
                "x",
                "a",
                "d"
              ],
              "good_path_label": "X → A → D",
              "rival_hops": [
                "s",
                "b",
                "d"
              ],
              "rival_hops_label": "S → B → D",
              "good_route_attrs": {
                "prefixLength": "32",
                "localPref": "100",
                "metric": "2",
                "originType": "0",
                "med": "0"
              },
              "good_route_summary": "LP 100 · len 2 · INCOMPLETE",
              "rival_route_attrs": {
                "prefixLength": "32",
                "localPref": "100",
                "metric": "2",
                "originType": "2",
                "med": "0"
              },
              "rival_route_summary": "LP 100 · len 2 · IGP",
              "branch_name": "b-s",
              "provenance_id": "provenance-v1-7031bc90dc6e870f",
              "subcase": "subcase_2c_on_path",
              "method": "ag_general_qe:symbolic-staged-projection"
            },
            {
              "role": "block",
              "kind": "block_on_path_peer",
              "badge": "Block at D",
              "config_owner": "b",
              "verification_device": "b",
              "at_router": "d",
              "via_router": null,
              "good_path": [
                "x",
                "a",
                "d"
              ],
              "good_path_label": "X → A → D",
              "rival_hops": [
                "x",
                "b",
                "d"
              ],
              "rival_hops_label": "X → B → D",
              "good_route_attrs": {
                "prefixLength": "32",
                "localPref": "100",
                "metric": "2",
                "originType": "0",
                "med": "0"
              },
              "good_route_summary": "LP 100 · len 2 · INCOMPLETE",
              "rival_route_attrs": {
                "prefixLength": "32",
                "localPref": "100",
                "metric": "1",
                "originType": "0",
                "med": "0"
              },
              "rival_route_summary": "LP 100 · len 1 · INCOMPLETE",
              "branch_name": "b-x",
              "provenance_id": "provenance-v1-d5204473ceef82ea",
              "subcase": "subcase_2c_on_path",
              "method": "ag_general_qe:symbolic-staged-projection"
            }
          ],
          "provenance": {
            "constraint_provenance": [
              {
                "formula": "Config_b_CommunityList_PREPEND_S__Line1__action",
                "scope": "exact_atom",
                "sources": [
                  {
                    "provenance_id": "provenance-v1-d5204473ceef82ea",
                    "tagged_provenance_id": "provenance-v1-d5204473ceef82ea@path_2_d_b_x",
                    "verification_device": "b",
                    "branch_name": "b-x",
                    "role": "protect",
                    "method": "on_path_stage3",
                    "path_id": "path_2_d_b_x"
                  },
                  {
                    "provenance_id": "provenance-v1-7031bc90dc6e870f",
                    "tagged_provenance_id": "provenance-v1-7031bc90dc6e870f@path_3_d_a_x",
                    "verification_device": "b",
                    "branch_name": "b-s",
                    "role": "block",
                    "method": "ag_general_qe:symbolic-staged-projection",
                    "path_id": "path_3_d_a_x"
                  },
                  {
                    "provenance_id": "provenance-v1-d5204473ceef82ea",
                    "tagged_provenance_id": "provenance-v1-d5204473ceef82ea@path_3_d_a_x",
                    "verification_device": "b",
                    "branch_name": "b-x",
                    "role": "block",
                    "method": "ag_general_qe:symbolic-staged-projection",
                    "path_id": "path_3_d_a_x"
                  }
                ]
              },
              {
                "formula": "Config_b_CommunityList_PREPEND_S__Line1__enable",
                "scope": "exact_atom",
                "sources": [
                  {
                    "provenance_id": "provenance-v1-d5204473ceef82ea",
                    "tagged_provenance_id": "provenance-v1-d5204473ceef82ea@path_2_d_b_x",
                    "verification_device": "b",
                    "branch_name": "b-x",
                    "role": "protect",
                    "method": "on_path_stage3",
                    "path_id": "path_2_d_b_x"
                  },
                  {
                    "provenance_id": "provenance-v1-7031bc90dc6e870f",
                    "tagged_provenance_id": "provenance-v1-7031bc90dc6e870f@path_3_d_a_x",
                    "verification_device": "b",
                    "branch_name": "b-s",
                    "role": "block",
                    "method": "ag_general_qe:symbolic-staged-projection",
                    "path_id": "path_3_d_a_x"
                  },
                  {
                    "provenance_id": "provenance-v1-d5204473ceef82ea",
                    "tagged_provenance_id": "provenance-v1-d5204473ceef82ea@path_3_d_a_x",
                    "verification_device": "b",
                    "branch_name": "b-x",
                    "role": "block",
                    "method": "ag_general_qe:symbolic-staged-projection",
                    "path_id": "path_3_d_a_x"
                  }
                ]
              },
              {
                "formula": "(not (= ((_ extract 0 0) Config_b_CommunityList_PREPEND_S__Line1__65103_10__community) #b0))",
                "scope": "exact_atom",
                "sources": [
                  {
                    "provenance_id": "provenance-v1-d5204473ceef82ea",
                    "tagged_provenance_id": "provenance-v1-d5204473ceef82ea@path_2_d_b_x",
                    "verification_device": "b",
                    "branch_name": "b-x",
                    "role": "protect",
                    "method": "on_path_stage3",
                    "path_id": "path_2_d_b_x"
                  },
                  {
                    "provenance_id": "provenance-v1-7031bc90dc6e870f",
                    "tagged_provenance_id": "provenance-v1-7031bc90dc6e870f@path_3_d_a_x",
                    "verification_device": "b",
                    "branch_name": "b-s",
                    "role": "block",
                    "method": "ag_general_qe:symbolic-staged-projection",
                    "path_id": "path_3_d_a_x"
                  },
                  {
                    "provenance_id": "provenance-v1-d5204473ceef82ea",
                    "tagged_provenance_id": "provenance-v1-d5204473ceef82ea@path_3_d_a_x",
                    "verification_device": "b",
                    "branch_name": "b-x",
                    "role": "block",
                    "method": "ag_general_qe:symbolic-staged-projection",
                    "path_id": "path_3_d_a_x"
                  }
                ]
              }
            ],
            "binding_obligations": [
              {
                "provenance_id": "provenance-v1-d5204473ceef82ea",
                "verification_device": "b",
                "branch_name": "b-x",
                "role": "protect",
                "method": "on_path_stage3",
                "display": "Permit · Enabled · Includes 65103:10",
                "formula": "Config_b_CommunityList_PREPEND_S__Line1__action AND Config_b_CommunityList_PREPEND_S__Line1__enable AND (not (= ((_ extract 0 0) Config_b_CommunityList_PREPEND_S__Line1__65103_10__community) #b0))",
                "peer_subcases": []
              },
              {
                "provenance_id": "provenance-v1-7031bc90dc6e870f",
                "verification_device": "b",
                "branch_name": "b-s",
                "role": "block",
                "method": "ag_general_qe:symbolic-staged-projection",
                "display": "Permit · Enabled · Includes 65103:10",
                "formula": "(not (= ((_ extract 0 0) Config_b_CommunityList_PREPEND_S__Line1__65103_10__community) #b0)) AND Config_b_CommunityList_PREPEND_S__Line1__enable AND Config_b_CommunityList_PREPEND_S__Line1__action",
                "peer_subcases": [
                  "d:subcase_2c_on_path",
                  "s:subcase_2b_import_blocked",
                  "x:subcase_2a_link_down"
                ]
              },
              {
                "provenance_id": "provenance-v1-d5204473ceef82ea",
                "verification_device": "b",
                "branch_name": "b-x",
                "role": "block",
                "method": "ag_general_qe:symbolic-staged-projection",
                "display": "Permit · Enabled · Includes 65103:10",
                "formula": "Config_b_CommunityList_PREPEND_S__Line1__action AND Config_b_CommunityList_PREPEND_S__Line1__enable AND (not (= ((_ extract 0 0) Config_b_CommunityList_PREPEND_S__Line1__65103_10__community) #b0))",
                "peer_subcases": [
                  "d:subcase_2c_on_path",
                  "s:subcase_2b_import_blocked",
                  "x:subcase_2b_import_blocked"
                ]
              }
            ]
          },
          "audit": {
            "universal_sound": true,
            "z3_result": "unsat"
          }
        },
        "Config_b_RoutingPolicy_FROM_S__Seq10__Line1": {
          "target": "Config_b_RoutingPolicy_FROM_S__Seq10__Line1",
          "owner": "b",
          "level": "line",
          "configs": [
            "Config_b_RoutingPolicy_FROM_S__Seq10__Line1__match_community_list_enable"
          ],
          "display": "Enabled",
          "formula": "Config_b_RoutingPolicy_FROM_S__Seq10__Line1__match_community_list_enable",
          "unrestricted": false,
          "availability": "constrained",
          "relaxed_vs_stage4": false,
          "strictly_relaxed_vs_stage4": false,
          "stage4_display": "Enabled",
          "stage4_formula": "Config_b_RoutingPolicy_FROM_S__Seq10__Line1__match_community_list_enable",
          "roles": [
            "protect",
            "block"
          ],
          "contention_badges": [
            "Protect at B",
            "Block at D"
          ],
          "contention_points": [
            {
              "role": "protect",
              "kind": "protect_on_path",
              "badge": "Protect at B",
              "config_owner": "b",
              "verification_device": "b",
              "at_router": "b",
              "via_router": null,
              "good_path": [
                "x",
                "b",
                "d"
              ],
              "good_path_label": "X → B → D",
              "rival_hops": [],
              "rival_hops_label": "",
              "good_route_attrs": {},
              "good_route_summary": "",
              "rival_route_attrs": {},
              "rival_route_summary": "",
              "branch_name": "b-x",
              "provenance_id": "provenance-v1-d5204473ceef82ea",
              "subcase": "on_path_stage3",
              "method": "on_path_stage3"
            },
            {
              "role": "block",
              "kind": "block_on_path_peer",
              "badge": "Block at D",
              "config_owner": "b",
              "verification_device": "b",
              "at_router": "d",
              "via_router": null,
              "good_path": [
                "x",
                "a",
                "d"
              ],
              "good_path_label": "X → A → D",
              "rival_hops": [
                "s",
                "b",
                "d"
              ],
              "rival_hops_label": "S → B → D",
              "good_route_attrs": {
                "prefixLength": "32",
                "localPref": "100",
                "metric": "2",
                "originType": "0",
                "med": "0"
              },
              "good_route_summary": "LP 100 · len 2 · INCOMPLETE",
              "rival_route_attrs": {
                "prefixLength": "32",
                "localPref": "100",
                "metric": "2",
                "originType": "2",
                "med": "0"
              },
              "rival_route_summary": "LP 100 · len 2 · IGP",
              "branch_name": "b-s",
              "provenance_id": "provenance-v1-7031bc90dc6e870f",
              "subcase": "subcase_2c_on_path",
              "method": "ag_general_qe:symbolic-staged-projection"
            },
            {
              "role": "block",
              "kind": "block_on_path_peer",
              "badge": "Block at D",
              "config_owner": "b",
              "verification_device": "b",
              "at_router": "d",
              "via_router": null,
              "good_path": [
                "x",
                "a",
                "d"
              ],
              "good_path_label": "X → A → D",
              "rival_hops": [
                "x",
                "b",
                "d"
              ],
              "rival_hops_label": "X → B → D",
              "good_route_attrs": {
                "prefixLength": "32",
                "localPref": "100",
                "metric": "2",
                "originType": "0",
                "med": "0"
              },
              "good_route_summary": "LP 100 · len 2 · INCOMPLETE",
              "rival_route_attrs": {
                "prefixLength": "32",
                "localPref": "100",
                "metric": "1",
                "originType": "0",
                "med": "0"
              },
              "rival_route_summary": "LP 100 · len 1 · INCOMPLETE",
              "branch_name": "b-x",
              "provenance_id": "provenance-v1-d5204473ceef82ea",
              "subcase": "subcase_2c_on_path",
              "method": "ag_general_qe:symbolic-staged-projection"
            }
          ],
          "provenance": {
            "constraint_provenance": [
              {
                "formula": "Config_b_RoutingPolicy_FROM_S__Seq10__Line1__match_community_list_enable",
                "scope": "exact_atom",
                "sources": [
                  {
                    "provenance_id": "provenance-v1-d5204473ceef82ea",
                    "tagged_provenance_id": "provenance-v1-d5204473ceef82ea@path_2_d_b_x",
                    "verification_device": "b",
                    "branch_name": "b-x",
                    "role": "protect",
                    "method": "on_path_stage3",
                    "path_id": "path_2_d_b_x"
                  },
                  {
                    "provenance_id": "provenance-v1-7031bc90dc6e870f",
                    "tagged_provenance_id": "provenance-v1-7031bc90dc6e870f@path_3_d_a_x",
                    "verification_device": "b",
                    "branch_name": "b-s",
                    "role": "block",
                    "method": "ag_general_qe:symbolic-staged-projection",
                    "path_id": "path_3_d_a_x"
                  },
                  {
                    "provenance_id": "provenance-v1-d5204473ceef82ea",
                    "tagged_provenance_id": "provenance-v1-d5204473ceef82ea@path_3_d_a_x",
                    "verification_device": "b",
                    "branch_name": "b-x",
                    "role": "block",
                    "method": "ag_general_qe:symbolic-staged-projection",
                    "path_id": "path_3_d_a_x"
                  }
                ]
              }
            ],
            "binding_obligations": [
              {
                "provenance_id": "provenance-v1-d5204473ceef82ea",
                "verification_device": "b",
                "branch_name": "b-x",
                "role": "protect",
                "method": "on_path_stage3",
                "display": "Enabled",
                "formula": "Config_b_RoutingPolicy_FROM_S__Seq10__Line1__match_community_list_enable",
                "peer_subcases": []
              },
              {
                "provenance_id": "provenance-v1-7031bc90dc6e870f",
                "verification_device": "b",
                "branch_name": "b-s",
                "role": "block",
                "method": "ag_general_qe:symbolic-staged-projection",
                "display": "Enabled",
                "formula": "Config_b_RoutingPolicy_FROM_S__Seq10__Line1__match_community_list_enable",
                "peer_subcases": [
                  "d:subcase_2c_on_path",
                  "s:subcase_2b_import_blocked",
                  "x:subcase_2a_link_down"
                ]
              },
              {
                "provenance_id": "provenance-v1-d5204473ceef82ea",
                "verification_device": "b",
                "branch_name": "b-x",
                "role": "block",
                "method": "ag_general_qe:symbolic-staged-projection",
                "display": "Enabled",
                "formula": "Config_b_RoutingPolicy_FROM_S__Seq10__Line1__match_community_list_enable",
                "peer_subcases": [
                  "d:subcase_2c_on_path",
                  "s:subcase_2b_import_blocked",
                  "x:subcase_2b_import_blocked"
                ]
              }
            ]
          },
          "audit": {
            "universal_sound": true,
            "z3_result": "unsat"
          }
        },
        "Config_b_RoutingPolicy_FROM_S__Seq10__Line2": {
          "target": "Config_b_RoutingPolicy_FROM_S__Seq10__Line2",
          "owner": "b",
          "level": "line",
          "configs": [
            "Config_b_RoutingPolicy_FROM_S__Seq10__Line2__prepend_aspath_cost",
            "Config_b_RoutingPolicy_FROM_S__Seq10__Line2__prepend_aspath_enable"
          ],
          "display": "Enabled · count ≥ 1",
          "formula": "Config_b_RoutingPolicy_FROM_S__Seq10__Line2__prepend_aspath_enable AND (>= Config_b_RoutingPolicy_FROM_S__Seq10__Line2__prepend_aspath_cost 1)",
          "unrestricted": false,
          "availability": "constrained",
          "relaxed_vs_stage4": true,
          "strictly_relaxed_vs_stage4": true,
          "stage4_display": "Enabled · count = 1",
          "stage4_formula": "Config_b_RoutingPolicy_FROM_S__Seq10__Line2__prepend_aspath_enable AND (= Config_b_RoutingPolicy_FROM_S__Seq10__Line2__prepend_aspath_cost 1)",
          "roles": [
            "protect",
            "block"
          ],
          "contention_badges": [
            "Protect at B",
            "Block at D"
          ],
          "contention_points": [
            {
              "role": "protect",
              "kind": "protect_on_path",
              "badge": "Protect at B",
              "config_owner": "b",
              "verification_device": "b",
              "at_router": "b",
              "via_router": null,
              "good_path": [
                "x",
                "b",
                "d"
              ],
              "good_path_label": "X → B → D",
              "rival_hops": [],
              "rival_hops_label": "",
              "good_route_attrs": {},
              "good_route_summary": "",
              "rival_route_attrs": {},
              "rival_route_summary": "",
              "branch_name": "b-x",
              "provenance_id": "provenance-v1-d5204473ceef82ea",
              "subcase": "on_path_stage3",
              "method": "on_path_stage3"
            },
            {
              "role": "block",
              "kind": "block_on_path_peer",
              "badge": "Block at D",
              "config_owner": "b",
              "verification_device": "b",
              "at_router": "d",
              "via_router": null,
              "good_path": [
                "x",
                "a",
                "d"
              ],
              "good_path_label": "X → A → D",
              "rival_hops": [
                "s",
                "b",
                "d"
              ],
              "rival_hops_label": "S → B → D",
              "good_route_attrs": {
                "prefixLength": "32",
                "localPref": "100",
                "metric": "2",
                "originType": "0",
                "med": "0"
              },
              "good_route_summary": "LP 100 · len 2 · INCOMPLETE",
              "rival_route_attrs": {
                "prefixLength": "32",
                "localPref": "100",
                "metric": "2",
                "originType": "2",
                "med": "0"
              },
              "rival_route_summary": "LP 100 · len 2 · IGP",
              "branch_name": "b-s",
              "provenance_id": "provenance-v1-7031bc90dc6e870f",
              "subcase": "subcase_2c_on_path",
              "method": "ag_general_qe:symbolic-staged-projection"
            },
            {
              "role": "block",
              "kind": "block_on_path_peer",
              "badge": "Block at D",
              "config_owner": "b",
              "verification_device": "b",
              "at_router": "d",
              "via_router": null,
              "good_path": [
                "x",
                "a",
                "d"
              ],
              "good_path_label": "X → A → D",
              "rival_hops": [
                "x",
                "b",
                "d"
              ],
              "rival_hops_label": "X → B → D",
              "good_route_attrs": {
                "prefixLength": "32",
                "localPref": "100",
                "metric": "2",
                "originType": "0",
                "med": "0"
              },
              "good_route_summary": "LP 100 · len 2 · INCOMPLETE",
              "rival_route_attrs": {
                "prefixLength": "32",
                "localPref": "100",
                "metric": "1",
                "originType": "0",
                "med": "0"
              },
              "rival_route_summary": "LP 100 · len 1 · INCOMPLETE",
              "branch_name": "b-x",
              "provenance_id": "provenance-v1-d5204473ceef82ea",
              "subcase": "subcase_2c_on_path",
              "method": "ag_general_qe:symbolic-staged-projection"
            }
          ],
          "provenance": {
            "constraint_provenance": [
              {
                "formula": "Config_b_RoutingPolicy_FROM_S__Seq10__Line2__prepend_aspath_enable",
                "scope": "ag_simplified_equivalent",
                "sources": [
                  {
                    "provenance_id": "provenance-v1-d5204473ceef82ea",
                    "tagged_provenance_id": "provenance-v1-d5204473ceef82ea@path_2_d_b_x",
                    "verification_device": "b",
                    "branch_name": "b-x",
                    "role": "protect",
                    "method": "on_path_stage3",
                    "path_id": "path_2_d_b_x"
                  },
                  {
                    "provenance_id": "provenance-v1-7031bc90dc6e870f",
                    "tagged_provenance_id": "provenance-v1-7031bc90dc6e870f@path_3_d_a_x",
                    "verification_device": "b",
                    "branch_name": "b-s",
                    "role": "block",
                    "method": "ag_general_qe:symbolic-staged-projection",
                    "path_id": "path_3_d_a_x"
                  },
                  {
                    "provenance_id": "provenance-v1-d5204473ceef82ea",
                    "tagged_provenance_id": "provenance-v1-d5204473ceef82ea@path_3_d_a_x",
                    "verification_device": "b",
                    "branch_name": "b-x",
                    "role": "block",
                    "method": "ag_general_qe:symbolic-staged-projection",
                    "path_id": "path_3_d_a_x"
                  }
                ]
              },
              {
                "formula": "(>= Config_b_RoutingPolicy_FROM_S__Seq10__Line2__prepend_aspath_cost 1)",
                "scope": "ag_simplified_equivalent",
                "sources": [
                  {
                    "provenance_id": "provenance-v1-d5204473ceef82ea",
                    "tagged_provenance_id": "provenance-v1-d5204473ceef82ea@path_2_d_b_x",
                    "verification_device": "b",
                    "branch_name": "b-x",
                    "role": "protect",
                    "method": "on_path_stage3",
                    "path_id": "path_2_d_b_x"
                  },
                  {
                    "provenance_id": "provenance-v1-7031bc90dc6e870f",
                    "tagged_provenance_id": "provenance-v1-7031bc90dc6e870f@path_3_d_a_x",
                    "verification_device": "b",
                    "branch_name": "b-s",
                    "role": "block",
                    "method": "ag_general_qe:symbolic-staged-projection",
                    "path_id": "path_3_d_a_x"
                  },
                  {
                    "provenance_id": "provenance-v1-d5204473ceef82ea",
                    "tagged_provenance_id": "provenance-v1-d5204473ceef82ea@path_3_d_a_x",
                    "verification_device": "b",
                    "branch_name": "b-x",
                    "role": "block",
                    "method": "ag_general_qe:symbolic-staged-projection",
                    "path_id": "path_3_d_a_x"
                  }
                ]
              }
            ],
            "binding_obligations": [
              {
                "provenance_id": "provenance-v1-d5204473ceef82ea",
                "verification_device": "b",
                "branch_name": "b-x",
                "role": "protect",
                "method": "on_path_stage3",
                "display": "count ≥ 1 · (or Config_b_RoutingPolicy_FROM_S__Seq10__Line2__prepend_aspath_enable (and (not Config_b_RoutingPolicy_FROM_S__Seq10__Line2__prepend_aspath_enable) (<= Config_b_RoutingPolicy_FROM_S__Seq10__Line2__prepend_aspath_cost 0) (>= Config_b_RoutingPolicy_FROM_S__Seq10__Line2__prepend_aspath_cost 0)))",
                "formula": "(>= Config_b_RoutingPolicy_FROM_S__Seq10__Line2__prepend_aspath_cost 1) AND (or Config_b_RoutingPolicy_FROM_S__Seq10__Line2__prepend_aspath_enable (and (not Config_b_RoutingPolicy_FROM_S__Seq10__Line2__prepend_aspath_enable) (<= Config_b_RoutingPolicy_FROM_S__Seq10__Line2__prepend_aspath_cost 0) (>= Config_b_RoutingPolicy_FROM_S__Seq10__Line2__prepend_aspath_cost 0)))",
                "peer_subcases": []
              },
              {
                "provenance_id": "provenance-v1-7031bc90dc6e870f",
                "verification_device": "b",
                "branch_name": "b-s",
                "role": "block",
                "method": "ag_general_qe:symbolic-staged-projection",
                "display": "Enabled · count ≥ 1",
                "formula": "Config_b_RoutingPolicy_FROM_S__Seq10__Line2__prepend_aspath_enable AND (>= Config_b_RoutingPolicy_FROM_S__Seq10__Line2__prepend_aspath_cost 1)",
                "peer_subcases": [
                  "d:subcase_2c_on_path",
                  "s:subcase_2b_import_blocked",
                  "x:subcase_2a_link_down"
                ]
              },
              {
                "provenance_id": "provenance-v1-d5204473ceef82ea",
                "verification_device": "b",
                "branch_name": "b-x",
                "role": "block",
                "method": "ag_general_qe:symbolic-staged-projection",
                "display": "Enabled · count ≥ 1",
                "formula": "Config_b_RoutingPolicy_FROM_S__Seq10__Line2__prepend_aspath_enable AND (>= Config_b_RoutingPolicy_FROM_S__Seq10__Line2__prepend_aspath_cost 1)",
                "peer_subcases": [
                  "d:subcase_2c_on_path",
                  "s:subcase_2b_import_blocked",
                  "x:subcase_2b_import_blocked"
                ]
              }
            ]
          },
          "audit": {
            "universal_sound": true,
            "z3_result": "unsat"
          }
        }
      }
    },
    "s": {
      "fields": {
        "Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__action": {
          "target": "Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__action",
          "owner": "s",
          "level": "field",
          "configs": [
            "Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__action"
          ],
          "display": "Permit",
          "formula": "Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__action",
          "unrestricted": false,
          "availability": "constrained",
          "relaxed_vs_stage4": false,
          "strictly_relaxed_vs_stage4": false,
          "stage4_display": "Permit",
          "stage4_formula": "Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__action",
          "roles": [
            "protect",
            "block"
          ],
          "contention_badges": [
            "Block at A",
            "Block at B",
            "Protect at B",
            "Block at D (via B)"
          ],
          "contention_points": [
            {
              "role": "block",
              "kind": "block_multihop_peer",
              "badge": "Block at A",
              "config_owner": "s",
              "verification_device": "s",
              "at_router": "a",
              "via_router": null,
              "good_path": [
                "x",
                "d"
              ],
              "good_path_label": "X → D",
              "rival_hops": [
                "s",
                "a"
              ],
              "rival_hops_label": "S → A",
              "good_route_attrs": {
                "prefixLength": "32",
                "localPref": "150",
                "metric": "2",
                "originType": "2",
                "med": "0",
                "community": "#b00"
              },
              "good_route_summary": "LP 150 · len 2 · IGP",
              "rival_route_attrs": {
                "prefixLength": "32",
                "adminDist": "0",
                "localPref": "100",
                "metric": "0",
                "originType": "0",
                "med": "0",
                "community": "(_ bv0 2)"
              },
              "rival_route_summary": "AD 0 · LP 100 · len 0 · INCOMPLETE",
              "branch_name": "s",
              "provenance_id": "provenance-v1-f8ce15729beb7d73",
              "subcase": "subcase_2d_off_path_mono",
              "method": "ag_general_qe:symbolic-staged-projection"
            },
            {
              "role": "block",
              "kind": "block_multihop_peer",
              "badge": "Block at B",
              "config_owner": "s",
              "verification_device": "s",
              "at_router": "b",
              "via_router": null,
              "good_path": [
                "x",
                "d"
              ],
              "good_path_label": "X → D",
              "rival_hops": [
                "s",
                "b"
              ],
              "rival_hops_label": "S → B",
              "good_route_attrs": {
                "prefixLength": "32",
                "localPref": "100",
                "metric": "2",
                "originType": "2",
                "med": "0",
                "community": "#b01"
              },
              "good_route_summary": "LP 100 · len 2 · IGP",
              "rival_route_attrs": {
                "prefixLength": "32",
                "adminDist": "0",
                "localPref": "100",
                "metric": "0",
                "originType": "0",
                "med": "0",
                "community": "(_ bv0 2)"
              },
              "rival_route_summary": "AD 0 · LP 100 · len 0 · INCOMPLETE",
              "branch_name": "s",
              "provenance_id": "provenance-v1-f8ce15729beb7d73",
              "subcase": "subcase_2d_off_path_mono",
              "method": "ag_general_qe:symbolic-staged-projection"
            },
            {
              "role": "protect",
              "kind": "protect_on_path",
              "badge": "Protect at B",
              "config_owner": "s",
              "verification_device": "b",
              "at_router": "b",
              "via_router": "b",
              "good_path": [
                "x",
                "b",
                "d"
              ],
              "good_path_label": "X → B → D",
              "rival_hops": [],
              "rival_hops_label": "",
              "good_route_attrs": {},
              "good_route_summary": "",
              "rival_route_attrs": {},
              "rival_route_summary": "",
              "branch_name": "b-x",
              "provenance_id": "provenance-v1-d5204473ceef82ea",
              "subcase": "on_path_stage3",
              "method": "on_path_stage3"
            },
            {
              "role": "block",
              "kind": "block_multihop_peer",
              "badge": "Block at A",
              "config_owner": "s",
              "verification_device": "s",
              "at_router": "a",
              "via_router": null,
              "good_path": [
                "x",
                "b",
                "d"
              ],
              "good_path_label": "X → B → D",
              "rival_hops": [
                "s",
                "a"
              ],
              "rival_hops_label": "S → A",
              "good_route_attrs": {
                "prefixLength": "32",
                "localPref": "150",
                "metric": "2",
                "originType": "2",
                "med": "0",
                "community": "#b00"
              },
              "good_route_summary": "LP 150 · len 2 · IGP",
              "rival_route_attrs": {
                "prefixLength": "32",
                "adminDist": "0",
                "localPref": "100",
                "metric": "0",
                "originType": "0",
                "med": "0",
                "community": "(_ bv0 2)"
              },
              "rival_route_summary": "AD 0 · LP 100 · len 0 · INCOMPLETE",
              "branch_name": "s",
              "provenance_id": "provenance-v1-f8ce15729beb7d73",
              "subcase": "subcase_2d_off_path_mono",
              "method": "ag_general_qe:symbolic-staged-projection"
            },
            {
              "role": "block",
              "kind": "block_on_path_peer",
              "badge": "Block at B",
              "config_owner": "s",
              "verification_device": "s",
              "at_router": "b",
              "via_router": null,
              "good_path": [
                "x",
                "b",
                "d"
              ],
              "good_path_label": "X → B → D",
              "rival_hops": [
                "s",
                "b"
              ],
              "rival_hops_label": "S → B",
              "good_route_attrs": {
                "prefixLength": "32",
                "localPref": "100",
                "metric": "1",
                "originType": "0",
                "med": "0"
              },
              "good_route_summary": "LP 100 · len 1 · INCOMPLETE",
              "rival_route_attrs": {
                "prefixLength": "32",
                "adminDist": "0",
                "localPref": "100",
                "metric": "0",
                "originType": "0",
                "med": "0"
              },
              "rival_route_summary": "AD 0 · LP 100 · len 0 · INCOMPLETE",
              "branch_name": "s",
              "provenance_id": "provenance-v1-f8ce15729beb7d73",
              "subcase": "subcase_2c_on_path",
              "method": "ag_general_qe:symbolic-staged-projection"
            },
            {
              "role": "block",
              "kind": "block_on_path_peer",
              "badge": "Block at D (via B)",
              "config_owner": "s",
              "verification_device": "b",
              "at_router": "d",
              "via_router": "b",
              "good_path": [
                "x",
                "a",
                "d"
              ],
              "good_path_label": "X → A → D",
              "rival_hops": [
                "s",
                "b",
                "d"
              ],
              "rival_hops_label": "S → B → D",
              "good_route_attrs": {
                "prefixLength": "32",
                "localPref": "100",
                "metric": "2",
                "originType": "0",
                "med": "0"
              },
              "good_route_summary": "LP 100 · len 2 · INCOMPLETE",
              "rival_route_attrs": {
                "prefixLength": "32",
                "localPref": "100",
                "metric": "2",
                "originType": "2",
                "med": "0"
              },
              "rival_route_summary": "LP 100 · len 2 · IGP",
              "branch_name": "b-s",
              "provenance_id": "provenance-v1-7031bc90dc6e870f",
              "subcase": "subcase_2c_on_path",
              "method": "ag_general_qe:symbolic-staged-projection"
            },
            {
              "role": "block",
              "kind": "block_on_path_peer",
              "badge": "Block at D (via B)",
              "config_owner": "s",
              "verification_device": "b",
              "at_router": "d",
              "via_router": "b",
              "good_path": [
                "x",
                "a",
                "d"
              ],
              "good_path_label": "X → A → D",
              "rival_hops": [
                "x",
                "b",
                "d"
              ],
              "rival_hops_label": "X → B → D",
              "good_route_attrs": {
                "prefixLength": "32",
                "localPref": "100",
                "metric": "2",
                "originType": "0",
                "med": "0"
              },
              "good_route_summary": "LP 100 · len 2 · INCOMPLETE",
              "rival_route_attrs": {
                "prefixLength": "32",
                "localPref": "100",
                "metric": "1",
                "originType": "0",
                "med": "0"
              },
              "rival_route_summary": "LP 100 · len 1 · INCOMPLETE",
              "branch_name": "b-x",
              "provenance_id": "provenance-v1-d5204473ceef82ea",
              "subcase": "subcase_2c_on_path",
              "method": "ag_general_qe:symbolic-staged-projection"
            },
            {
              "role": "block",
              "kind": "block_on_path_peer",
              "badge": "Block at A",
              "config_owner": "s",
              "verification_device": "s",
              "at_router": "a",
              "via_router": null,
              "good_path": [
                "x",
                "a",
                "d"
              ],
              "good_path_label": "X → A → D",
              "rival_hops": [
                "s",
                "a"
              ],
              "rival_hops_label": "S → A",
              "good_route_attrs": {
                "prefixLength": "32",
                "localPref": "200",
                "metric": "1",
                "originType": "0",
                "med": "0"
              },
              "good_route_summary": "LP 200 · len 1 · INCOMPLETE",
              "rival_route_attrs": {
                "prefixLength": "32",
                "adminDist": "0",
                "localPref": "100",
                "metric": "0",
                "originType": "0",
                "med": "0"
              },
              "rival_route_summary": "AD 0 · LP 100 · len 0 · INCOMPLETE",
              "branch_name": "s",
              "provenance_id": "provenance-v1-f8ce15729beb7d73",
              "subcase": "subcase_2c_on_path",
              "method": "ag_general_qe:symbolic-staged-projection"
            },
            {
              "role": "block",
              "kind": "block_multihop_peer",
              "badge": "Block at B",
              "config_owner": "s",
              "verification_device": "s",
              "at_router": "b",
              "via_router": null,
              "good_path": [
                "x",
                "a",
                "d"
              ],
              "good_path_label": "X → A → D",
              "rival_hops": [
                "s",
                "b"
              ],
              "rival_hops_label": "S → B",
              "good_route_attrs": {
                "prefixLength": "32",
                "localPref": "100",
                "metric": "2",
                "originType": "2",
                "med": "0",
                "community": "#b01"
              },
              "good_route_summary": "LP 100 · len 2 · IGP",
              "rival_route_attrs": {
                "prefixLength": "32",
                "adminDist": "0",
                "localPref": "100",
                "metric": "0",
                "originType": "0",
                "med": "0",
                "community": "(_ bv0 2)"
              },
              "rival_route_summary": "AD 0 · LP 100 · len 0 · INCOMPLETE",
              "branch_name": "s",
              "provenance_id": "provenance-v1-f8ce15729beb7d73",
              "subcase": "subcase_2d_off_path_mono",
              "method": "ag_general_qe:symbolic-staged-projection"
            }
          ],
          "provenance": {
            "constraint_provenance": [
              {
                "formula": "Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__action",
                "scope": "exact_atom",
                "sources": [
                  {
                    "provenance_id": "provenance-v1-f8ce15729beb7d73",
                    "tagged_provenance_id": "provenance-v1-f8ce15729beb7d73@path_1_d_x",
                    "verification_device": "s",
                    "branch_name": "s",
                    "role": "block",
                    "method": "ag_general_qe:symbolic-staged-projection",
                    "path_id": "path_1_d_x"
                  },
                  {
                    "provenance_id": "provenance-v1-d5204473ceef82ea",
                    "tagged_provenance_id": "provenance-v1-d5204473ceef82ea@path_2_d_b_x",
                    "verification_device": "b",
                    "branch_name": "b-x",
                    "role": "protect",
                    "method": "on_path_stage3",
                    "path_id": "path_2_d_b_x"
                  },
                  {
                    "provenance_id": "provenance-v1-f8ce15729beb7d73",
                    "tagged_provenance_id": "provenance-v1-f8ce15729beb7d73@path_2_d_b_x",
                    "verification_device": "s",
                    "branch_name": "s",
                    "role": "block",
                    "method": "ag_general_qe:symbolic-staged-projection",
                    "path_id": "path_2_d_b_x"
                  },
                  {
                    "provenance_id": "provenance-v1-7031bc90dc6e870f",
                    "tagged_provenance_id": "provenance-v1-7031bc90dc6e870f@path_3_d_a_x",
                    "verification_device": "b",
                    "branch_name": "b-s",
                    "role": "block",
                    "method": "ag_general_qe:symbolic-staged-projection",
                    "path_id": "path_3_d_a_x"
                  },
                  {
                    "provenance_id": "provenance-v1-d5204473ceef82ea",
                    "tagged_provenance_id": "provenance-v1-d5204473ceef82ea@path_3_d_a_x",
                    "verification_device": "b",
                    "branch_name": "b-x",
                    "role": "block",
                    "method": "ag_general_qe:symbolic-staged-projection",
                    "path_id": "path_3_d_a_x"
                  },
                  {
                    "provenance_id": "provenance-v1-f8ce15729beb7d73",
                    "tagged_provenance_id": "provenance-v1-f8ce15729beb7d73@path_3_d_a_x",
                    "verification_device": "s",
                    "branch_name": "s",
                    "role": "block",
                    "method": "ag_general_qe:symbolic-staged-projection",
                    "path_id": "path_3_d_a_x"
                  }
                ]
              }
            ],
            "binding_obligations": [
              {
                "provenance_id": "provenance-v1-f8ce15729beb7d73",
                "verification_device": "s",
                "branch_name": "s",
                "role": "block",
                "method": "ag_general_qe:symbolic-staged-projection",
                "display": "Permit",
                "formula": "Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__action",
                "peer_subcases": [
                  "a:subcase_2d_off_path_mono",
                  "b:subcase_2d_off_path_mono"
                ]
              },
              {
                "provenance_id": "provenance-v1-d5204473ceef82ea",
                "verification_device": "b",
                "branch_name": "b-x",
                "role": "protect",
                "method": "on_path_stage3",
                "display": "Permit",
                "formula": "Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__action",
                "peer_subcases": []
              },
              {
                "provenance_id": "provenance-v1-f8ce15729beb7d73",
                "verification_device": "s",
                "branch_name": "s",
                "role": "block",
                "method": "ag_general_qe:symbolic-staged-projection",
                "display": "Permit",
                "formula": "Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__action",
                "peer_subcases": [
                  "a:subcase_2d_off_path_mono",
                  "b:subcase_2c_on_path"
                ]
              },
              {
                "provenance_id": "provenance-v1-7031bc90dc6e870f",
                "verification_device": "b",
                "branch_name": "b-s",
                "role": "block",
                "method": "ag_general_qe:symbolic-staged-projection",
                "display": "Permit",
                "formula": "Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__action",
                "peer_subcases": [
                  "d:subcase_2c_on_path",
                  "s:subcase_2b_import_blocked",
                  "x:subcase_2a_link_down"
                ]
              },
              {
                "provenance_id": "provenance-v1-d5204473ceef82ea",
                "verification_device": "b",
                "branch_name": "b-x",
                "role": "block",
                "method": "ag_general_qe:symbolic-staged-projection",
                "display": "Permit",
                "formula": "Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__action",
                "peer_subcases": [
                  "d:subcase_2c_on_path",
                  "s:subcase_2b_import_blocked",
                  "x:subcase_2b_import_blocked"
                ]
              },
              {
                "provenance_id": "provenance-v1-f8ce15729beb7d73",
                "verification_device": "s",
                "branch_name": "s",
                "role": "block",
                "method": "ag_general_qe:symbolic-staged-projection",
                "display": "Permit",
                "formula": "Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__action",
                "peer_subcases": [
                  "a:subcase_2c_on_path",
                  "b:subcase_2d_off_path_mono"
                ]
              }
            ]
          },
          "audit": {
            "universal_sound": true,
            "z3_result": "unsat"
          }
        },
        "Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__enable": {
          "target": "Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__enable",
          "owner": "s",
          "level": "field",
          "configs": [
            "Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__enable"
          ],
          "display": "Enabled",
          "formula": "Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__enable",
          "unrestricted": false,
          "availability": "constrained",
          "relaxed_vs_stage4": false,
          "strictly_relaxed_vs_stage4": false,
          "stage4_display": "Enabled",
          "stage4_formula": "Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__enable",
          "roles": [
            "protect",
            "block"
          ],
          "contention_badges": [
            "Block at A",
            "Block at B",
            "Protect at B",
            "Block at D (via B)"
          ],
          "contention_points": [
            {
              "role": "block",
              "kind": "block_multihop_peer",
              "badge": "Block at A",
              "config_owner": "s",
              "verification_device": "s",
              "at_router": "a",
              "via_router": null,
              "good_path": [
                "x",
                "d"
              ],
              "good_path_label": "X → D",
              "rival_hops": [
                "s",
                "a"
              ],
              "rival_hops_label": "S → A",
              "good_route_attrs": {
                "prefixLength": "32",
                "localPref": "150",
                "metric": "2",
                "originType": "2",
                "med": "0",
                "community": "#b00"
              },
              "good_route_summary": "LP 150 · len 2 · IGP",
              "rival_route_attrs": {
                "prefixLength": "32",
                "adminDist": "0",
                "localPref": "100",
                "metric": "0",
                "originType": "0",
                "med": "0",
                "community": "(_ bv0 2)"
              },
              "rival_route_summary": "AD 0 · LP 100 · len 0 · INCOMPLETE",
              "branch_name": "s",
              "provenance_id": "provenance-v1-f8ce15729beb7d73",
              "subcase": "subcase_2d_off_path_mono",
              "method": "ag_general_qe:symbolic-staged-projection"
            },
            {
              "role": "block",
              "kind": "block_multihop_peer",
              "badge": "Block at B",
              "config_owner": "s",
              "verification_device": "s",
              "at_router": "b",
              "via_router": null,
              "good_path": [
                "x",
                "d"
              ],
              "good_path_label": "X → D",
              "rival_hops": [
                "s",
                "b"
              ],
              "rival_hops_label": "S → B",
              "good_route_attrs": {
                "prefixLength": "32",
                "localPref": "100",
                "metric": "2",
                "originType": "2",
                "med": "0",
                "community": "#b01"
              },
              "good_route_summary": "LP 100 · len 2 · IGP",
              "rival_route_attrs": {
                "prefixLength": "32",
                "adminDist": "0",
                "localPref": "100",
                "metric": "0",
                "originType": "0",
                "med": "0",
                "community": "(_ bv0 2)"
              },
              "rival_route_summary": "AD 0 · LP 100 · len 0 · INCOMPLETE",
              "branch_name": "s",
              "provenance_id": "provenance-v1-f8ce15729beb7d73",
              "subcase": "subcase_2d_off_path_mono",
              "method": "ag_general_qe:symbolic-staged-projection"
            },
            {
              "role": "protect",
              "kind": "protect_on_path",
              "badge": "Protect at B",
              "config_owner": "s",
              "verification_device": "b",
              "at_router": "b",
              "via_router": "b",
              "good_path": [
                "x",
                "b",
                "d"
              ],
              "good_path_label": "X → B → D",
              "rival_hops": [],
              "rival_hops_label": "",
              "good_route_attrs": {},
              "good_route_summary": "",
              "rival_route_attrs": {},
              "rival_route_summary": "",
              "branch_name": "b-x",
              "provenance_id": "provenance-v1-d5204473ceef82ea",
              "subcase": "on_path_stage3",
              "method": "on_path_stage3"
            },
            {
              "role": "block",
              "kind": "block_multihop_peer",
              "badge": "Block at A",
              "config_owner": "s",
              "verification_device": "s",
              "at_router": "a",
              "via_router": null,
              "good_path": [
                "x",
                "b",
                "d"
              ],
              "good_path_label": "X → B → D",
              "rival_hops": [
                "s",
                "a"
              ],
              "rival_hops_label": "S → A",
              "good_route_attrs": {
                "prefixLength": "32",
                "localPref": "150",
                "metric": "2",
                "originType": "2",
                "med": "0",
                "community": "#b00"
              },
              "good_route_summary": "LP 150 · len 2 · IGP",
              "rival_route_attrs": {
                "prefixLength": "32",
                "adminDist": "0",
                "localPref": "100",
                "metric": "0",
                "originType": "0",
                "med": "0",
                "community": "(_ bv0 2)"
              },
              "rival_route_summary": "AD 0 · LP 100 · len 0 · INCOMPLETE",
              "branch_name": "s",
              "provenance_id": "provenance-v1-f8ce15729beb7d73",
              "subcase": "subcase_2d_off_path_mono",
              "method": "ag_general_qe:symbolic-staged-projection"
            },
            {
              "role": "block",
              "kind": "block_on_path_peer",
              "badge": "Block at B",
              "config_owner": "s",
              "verification_device": "s",
              "at_router": "b",
              "via_router": null,
              "good_path": [
                "x",
                "b",
                "d"
              ],
              "good_path_label": "X → B → D",
              "rival_hops": [
                "s",
                "b"
              ],
              "rival_hops_label": "S → B",
              "good_route_attrs": {
                "prefixLength": "32",
                "localPref": "100",
                "metric": "1",
                "originType": "0",
                "med": "0"
              },
              "good_route_summary": "LP 100 · len 1 · INCOMPLETE",
              "rival_route_attrs": {
                "prefixLength": "32",
                "adminDist": "0",
                "localPref": "100",
                "metric": "0",
                "originType": "0",
                "med": "0"
              },
              "rival_route_summary": "AD 0 · LP 100 · len 0 · INCOMPLETE",
              "branch_name": "s",
              "provenance_id": "provenance-v1-f8ce15729beb7d73",
              "subcase": "subcase_2c_on_path",
              "method": "ag_general_qe:symbolic-staged-projection"
            },
            {
              "role": "block",
              "kind": "block_on_path_peer",
              "badge": "Block at D (via B)",
              "config_owner": "s",
              "verification_device": "b",
              "at_router": "d",
              "via_router": "b",
              "good_path": [
                "x",
                "a",
                "d"
              ],
              "good_path_label": "X → A → D",
              "rival_hops": [
                "s",
                "b",
                "d"
              ],
              "rival_hops_label": "S → B → D",
              "good_route_attrs": {
                "prefixLength": "32",
                "localPref": "100",
                "metric": "2",
                "originType": "0",
                "med": "0"
              },
              "good_route_summary": "LP 100 · len 2 · INCOMPLETE",
              "rival_route_attrs": {
                "prefixLength": "32",
                "localPref": "100",
                "metric": "2",
                "originType": "2",
                "med": "0"
              },
              "rival_route_summary": "LP 100 · len 2 · IGP",
              "branch_name": "b-s",
              "provenance_id": "provenance-v1-7031bc90dc6e870f",
              "subcase": "subcase_2c_on_path",
              "method": "ag_general_qe:symbolic-staged-projection"
            },
            {
              "role": "block",
              "kind": "block_on_path_peer",
              "badge": "Block at D (via B)",
              "config_owner": "s",
              "verification_device": "b",
              "at_router": "d",
              "via_router": "b",
              "good_path": [
                "x",
                "a",
                "d"
              ],
              "good_path_label": "X → A → D",
              "rival_hops": [
                "x",
                "b",
                "d"
              ],
              "rival_hops_label": "X → B → D",
              "good_route_attrs": {
                "prefixLength": "32",
                "localPref": "100",
                "metric": "2",
                "originType": "0",
                "med": "0"
              },
              "good_route_summary": "LP 100 · len 2 · INCOMPLETE",
              "rival_route_attrs": {
                "prefixLength": "32",
                "localPref": "100",
                "metric": "1",
                "originType": "0",
                "med": "0"
              },
              "rival_route_summary": "LP 100 · len 1 · INCOMPLETE",
              "branch_name": "b-x",
              "provenance_id": "provenance-v1-d5204473ceef82ea",
              "subcase": "subcase_2c_on_path",
              "method": "ag_general_qe:symbolic-staged-projection"
            },
            {
              "role": "block",
              "kind": "block_on_path_peer",
              "badge": "Block at A",
              "config_owner": "s",
              "verification_device": "s",
              "at_router": "a",
              "via_router": null,
              "good_path": [
                "x",
                "a",
                "d"
              ],
              "good_path_label": "X → A → D",
              "rival_hops": [
                "s",
                "a"
              ],
              "rival_hops_label": "S → A",
              "good_route_attrs": {
                "prefixLength": "32",
                "localPref": "200",
                "metric": "1",
                "originType": "0",
                "med": "0"
              },
              "good_route_summary": "LP 200 · len 1 · INCOMPLETE",
              "rival_route_attrs": {
                "prefixLength": "32",
                "adminDist": "0",
                "localPref": "100",
                "metric": "0",
                "originType": "0",
                "med": "0"
              },
              "rival_route_summary": "AD 0 · LP 100 · len 0 · INCOMPLETE",
              "branch_name": "s",
              "provenance_id": "provenance-v1-f8ce15729beb7d73",
              "subcase": "subcase_2c_on_path",
              "method": "ag_general_qe:symbolic-staged-projection"
            },
            {
              "role": "block",
              "kind": "block_multihop_peer",
              "badge": "Block at B",
              "config_owner": "s",
              "verification_device": "s",
              "at_router": "b",
              "via_router": null,
              "good_path": [
                "x",
                "a",
                "d"
              ],
              "good_path_label": "X → A → D",
              "rival_hops": [
                "s",
                "b"
              ],
              "rival_hops_label": "S → B",
              "good_route_attrs": {
                "prefixLength": "32",
                "localPref": "100",
                "metric": "2",
                "originType": "2",
                "med": "0",
                "community": "#b01"
              },
              "good_route_summary": "LP 100 · len 2 · IGP",
              "rival_route_attrs": {
                "prefixLength": "32",
                "adminDist": "0",
                "localPref": "100",
                "metric": "0",
                "originType": "0",
                "med": "0",
                "community": "(_ bv0 2)"
              },
              "rival_route_summary": "AD 0 · LP 100 · len 0 · INCOMPLETE",
              "branch_name": "s",
              "provenance_id": "provenance-v1-f8ce15729beb7d73",
              "subcase": "subcase_2d_off_path_mono",
              "method": "ag_general_qe:symbolic-staged-projection"
            }
          ],
          "provenance": {
            "constraint_provenance": [
              {
                "formula": "Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__enable",
                "scope": "exact_atom",
                "sources": [
                  {
                    "provenance_id": "provenance-v1-f8ce15729beb7d73",
                    "tagged_provenance_id": "provenance-v1-f8ce15729beb7d73@path_1_d_x",
                    "verification_device": "s",
                    "branch_name": "s",
                    "role": "block",
                    "method": "ag_general_qe:symbolic-staged-projection",
                    "path_id": "path_1_d_x"
                  },
                  {
                    "provenance_id": "provenance-v1-d5204473ceef82ea",
                    "tagged_provenance_id": "provenance-v1-d5204473ceef82ea@path_2_d_b_x",
                    "verification_device": "b",
                    "branch_name": "b-x",
                    "role": "protect",
                    "method": "on_path_stage3",
                    "path_id": "path_2_d_b_x"
                  },
                  {
                    "provenance_id": "provenance-v1-f8ce15729beb7d73",
                    "tagged_provenance_id": "provenance-v1-f8ce15729beb7d73@path_2_d_b_x",
                    "verification_device": "s",
                    "branch_name": "s",
                    "role": "block",
                    "method": "ag_general_qe:symbolic-staged-projection",
                    "path_id": "path_2_d_b_x"
                  },
                  {
                    "provenance_id": "provenance-v1-7031bc90dc6e870f",
                    "tagged_provenance_id": "provenance-v1-7031bc90dc6e870f@path_3_d_a_x",
                    "verification_device": "b",
                    "branch_name": "b-s",
                    "role": "block",
                    "method": "ag_general_qe:symbolic-staged-projection",
                    "path_id": "path_3_d_a_x"
                  },
                  {
                    "provenance_id": "provenance-v1-d5204473ceef82ea",
                    "tagged_provenance_id": "provenance-v1-d5204473ceef82ea@path_3_d_a_x",
                    "verification_device": "b",
                    "branch_name": "b-x",
                    "role": "block",
                    "method": "ag_general_qe:symbolic-staged-projection",
                    "path_id": "path_3_d_a_x"
                  },
                  {
                    "provenance_id": "provenance-v1-f8ce15729beb7d73",
                    "tagged_provenance_id": "provenance-v1-f8ce15729beb7d73@path_3_d_a_x",
                    "verification_device": "s",
                    "branch_name": "s",
                    "role": "block",
                    "method": "ag_general_qe:symbolic-staged-projection",
                    "path_id": "path_3_d_a_x"
                  }
                ]
              }
            ],
            "binding_obligations": [
              {
                "provenance_id": "provenance-v1-f8ce15729beb7d73",
                "verification_device": "s",
                "branch_name": "s",
                "role": "block",
                "method": "ag_general_qe:symbolic-staged-projection",
                "display": "Enabled",
                "formula": "Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__enable",
                "peer_subcases": [
                  "a:subcase_2d_off_path_mono",
                  "b:subcase_2d_off_path_mono"
                ]
              },
              {
                "provenance_id": "provenance-v1-d5204473ceef82ea",
                "verification_device": "b",
                "branch_name": "b-x",
                "role": "protect",
                "method": "on_path_stage3",
                "display": "Enabled",
                "formula": "Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__enable",
                "peer_subcases": []
              },
              {
                "provenance_id": "provenance-v1-f8ce15729beb7d73",
                "verification_device": "s",
                "branch_name": "s",
                "role": "block",
                "method": "ag_general_qe:symbolic-staged-projection",
                "display": "Enabled",
                "formula": "Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__enable",
                "peer_subcases": [
                  "a:subcase_2d_off_path_mono",
                  "b:subcase_2c_on_path"
                ]
              },
              {
                "provenance_id": "provenance-v1-7031bc90dc6e870f",
                "verification_device": "b",
                "branch_name": "b-s",
                "role": "block",
                "method": "ag_general_qe:symbolic-staged-projection",
                "display": "Enabled",
                "formula": "Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__enable",
                "peer_subcases": [
                  "d:subcase_2c_on_path",
                  "s:subcase_2b_import_blocked",
                  "x:subcase_2a_link_down"
                ]
              },
              {
                "provenance_id": "provenance-v1-d5204473ceef82ea",
                "verification_device": "b",
                "branch_name": "b-x",
                "role": "block",
                "method": "ag_general_qe:symbolic-staged-projection",
                "display": "Enabled",
                "formula": "Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__enable",
                "peer_subcases": [
                  "d:subcase_2c_on_path",
                  "s:subcase_2b_import_blocked",
                  "x:subcase_2b_import_blocked"
                ]
              },
              {
                "provenance_id": "provenance-v1-f8ce15729beb7d73",
                "verification_device": "s",
                "branch_name": "s",
                "role": "block",
                "method": "ag_general_qe:symbolic-staged-projection",
                "display": "Enabled",
                "formula": "Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__enable",
                "peer_subcases": [
                  "a:subcase_2c_on_path",
                  "b:subcase_2d_off_path_mono"
                ]
              }
            ]
          },
          "audit": {
            "universal_sound": true,
            "z3_result": "unsat"
          }
        },
        "Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__ip": {
          "target": "Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__ip",
          "owner": "s",
          "level": "field",
          "configs": [
            "Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__ip",
            "Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask"
          ],
          "display": "(= (concat #b00000 ((_ extract 26 26) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 24 24) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 18 18) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 16 16) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 10 10) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 8 8) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 2 2) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 0 0) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) (bvnot (bvor (bvnot Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__ip) (bvnot Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask))))",
          "formula": "(= (concat #b00000 ((_ extract 26 26) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 24 24) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 18 18) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 16 16) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 10 10) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 8 8) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 2 2) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 0 0) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) (bvnot (bvor (bvnot Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__ip) (bvnot Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask))))",
          "unrestricted": false,
          "availability": "constrained",
          "relaxed_vs_stage4": false,
          "strictly_relaxed_vs_stage4": false,
          "stage4_display": "(= (concat #b00000 ((_ extract 26 26) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 24 24) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 18 18) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 16 16) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 10 10) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 8 8) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 2 2) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 0 0) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) (bvnot (bvor (bvnot Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__ip) (bvnot Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask))))",
          "stage4_formula": "(= (concat #b00000 ((_ extract 26 26) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 24 24) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 18 18) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 16 16) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 10 10) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 8 8) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 2 2) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 0 0) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) (bvnot (bvor (bvnot Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__ip) (bvnot Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask))))",
          "roles": [
            "protect",
            "block"
          ],
          "contention_badges": [
            "Block at A",
            "Block at B",
            "Protect at B",
            "Block at D (via B)"
          ],
          "contention_points": [
            {
              "role": "block",
              "kind": "block_multihop_peer",
              "badge": "Block at A",
              "config_owner": "s",
              "verification_device": "s",
              "at_router": "a",
              "via_router": null,
              "good_path": [
                "x",
                "d"
              ],
              "good_path_label": "X → D",
              "rival_hops": [
                "s",
                "a"
              ],
              "rival_hops_label": "S → A",
              "good_route_attrs": {
                "prefixLength": "32",
                "localPref": "150",
                "metric": "2",
                "originType": "2",
                "med": "0",
                "community": "#b00"
              },
              "good_route_summary": "LP 150 · len 2 · IGP",
              "rival_route_attrs": {
                "prefixLength": "32",
                "adminDist": "0",
                "localPref": "100",
                "metric": "0",
                "originType": "0",
                "med": "0",
                "community": "(_ bv0 2)"
              },
              "rival_route_summary": "AD 0 · LP 100 · len 0 · INCOMPLETE",
              "branch_name": "s",
              "provenance_id": "provenance-v1-f8ce15729beb7d73",
              "subcase": "subcase_2d_off_path_mono",
              "method": "ag_general_qe:symbolic-staged-projection"
            },
            {
              "role": "block",
              "kind": "block_multihop_peer",
              "badge": "Block at B",
              "config_owner": "s",
              "verification_device": "s",
              "at_router": "b",
              "via_router": null,
              "good_path": [
                "x",
                "d"
              ],
              "good_path_label": "X → D",
              "rival_hops": [
                "s",
                "b"
              ],
              "rival_hops_label": "S → B",
              "good_route_attrs": {
                "prefixLength": "32",
                "localPref": "100",
                "metric": "2",
                "originType": "2",
                "med": "0",
                "community": "#b01"
              },
              "good_route_summary": "LP 100 · len 2 · IGP",
              "rival_route_attrs": {
                "prefixLength": "32",
                "adminDist": "0",
                "localPref": "100",
                "metric": "0",
                "originType": "0",
                "med": "0",
                "community": "(_ bv0 2)"
              },
              "rival_route_summary": "AD 0 · LP 100 · len 0 · INCOMPLETE",
              "branch_name": "s",
              "provenance_id": "provenance-v1-f8ce15729beb7d73",
              "subcase": "subcase_2d_off_path_mono",
              "method": "ag_general_qe:symbolic-staged-projection"
            },
            {
              "role": "protect",
              "kind": "protect_on_path",
              "badge": "Protect at B",
              "config_owner": "s",
              "verification_device": "b",
              "at_router": "b",
              "via_router": "b",
              "good_path": [
                "x",
                "b",
                "d"
              ],
              "good_path_label": "X → B → D",
              "rival_hops": [],
              "rival_hops_label": "",
              "good_route_attrs": {},
              "good_route_summary": "",
              "rival_route_attrs": {},
              "rival_route_summary": "",
              "branch_name": "b-x",
              "provenance_id": "provenance-v1-d5204473ceef82ea",
              "subcase": "on_path_stage3",
              "method": "on_path_stage3"
            },
            {
              "role": "block",
              "kind": "block_multihop_peer",
              "badge": "Block at A",
              "config_owner": "s",
              "verification_device": "s",
              "at_router": "a",
              "via_router": null,
              "good_path": [
                "x",
                "b",
                "d"
              ],
              "good_path_label": "X → B → D",
              "rival_hops": [
                "s",
                "a"
              ],
              "rival_hops_label": "S → A",
              "good_route_attrs": {
                "prefixLength": "32",
                "localPref": "150",
                "metric": "2",
                "originType": "2",
                "med": "0",
                "community": "#b00"
              },
              "good_route_summary": "LP 150 · len 2 · IGP",
              "rival_route_attrs": {
                "prefixLength": "32",
                "adminDist": "0",
                "localPref": "100",
                "metric": "0",
                "originType": "0",
                "med": "0",
                "community": "(_ bv0 2)"
              },
              "rival_route_summary": "AD 0 · LP 100 · len 0 · INCOMPLETE",
              "branch_name": "s",
              "provenance_id": "provenance-v1-f8ce15729beb7d73",
              "subcase": "subcase_2d_off_path_mono",
              "method": "ag_general_qe:symbolic-staged-projection"
            },
            {
              "role": "block",
              "kind": "block_on_path_peer",
              "badge": "Block at B",
              "config_owner": "s",
              "verification_device": "s",
              "at_router": "b",
              "via_router": null,
              "good_path": [
                "x",
                "b",
                "d"
              ],
              "good_path_label": "X → B → D",
              "rival_hops": [
                "s",
                "b"
              ],
              "rival_hops_label": "S → B",
              "good_route_attrs": {
                "prefixLength": "32",
                "localPref": "100",
                "metric": "1",
                "originType": "0",
                "med": "0"
              },
              "good_route_summary": "LP 100 · len 1 · INCOMPLETE",
              "rival_route_attrs": {
                "prefixLength": "32",
                "adminDist": "0",
                "localPref": "100",
                "metric": "0",
                "originType": "0",
                "med": "0"
              },
              "rival_route_summary": "AD 0 · LP 100 · len 0 · INCOMPLETE",
              "branch_name": "s",
              "provenance_id": "provenance-v1-f8ce15729beb7d73",
              "subcase": "subcase_2c_on_path",
              "method": "ag_general_qe:symbolic-staged-projection"
            },
            {
              "role": "block",
              "kind": "block_on_path_peer",
              "badge": "Block at D (via B)",
              "config_owner": "s",
              "verification_device": "b",
              "at_router": "d",
              "via_router": "b",
              "good_path": [
                "x",
                "a",
                "d"
              ],
              "good_path_label": "X → A → D",
              "rival_hops": [
                "s",
                "b",
                "d"
              ],
              "rival_hops_label": "S → B → D",
              "good_route_attrs": {
                "prefixLength": "32",
                "localPref": "100",
                "metric": "2",
                "originType": "0",
                "med": "0"
              },
              "good_route_summary": "LP 100 · len 2 · INCOMPLETE",
              "rival_route_attrs": {
                "prefixLength": "32",
                "localPref": "100",
                "metric": "2",
                "originType": "2",
                "med": "0"
              },
              "rival_route_summary": "LP 100 · len 2 · IGP",
              "branch_name": "b-s",
              "provenance_id": "provenance-v1-7031bc90dc6e870f",
              "subcase": "subcase_2c_on_path",
              "method": "ag_general_qe:symbolic-staged-projection"
            },
            {
              "role": "block",
              "kind": "block_on_path_peer",
              "badge": "Block at D (via B)",
              "config_owner": "s",
              "verification_device": "b",
              "at_router": "d",
              "via_router": "b",
              "good_path": [
                "x",
                "a",
                "d"
              ],
              "good_path_label": "X → A → D",
              "rival_hops": [
                "x",
                "b",
                "d"
              ],
              "rival_hops_label": "X → B → D",
              "good_route_attrs": {
                "prefixLength": "32",
                "localPref": "100",
                "metric": "2",
                "originType": "0",
                "med": "0"
              },
              "good_route_summary": "LP 100 · len 2 · INCOMPLETE",
              "rival_route_attrs": {
                "prefixLength": "32",
                "localPref": "100",
                "metric": "1",
                "originType": "0",
                "med": "0"
              },
              "rival_route_summary": "LP 100 · len 1 · INCOMPLETE",
              "branch_name": "b-x",
              "provenance_id": "provenance-v1-d5204473ceef82ea",
              "subcase": "subcase_2c_on_path",
              "method": "ag_general_qe:symbolic-staged-projection"
            },
            {
              "role": "block",
              "kind": "block_on_path_peer",
              "badge": "Block at A",
              "config_owner": "s",
              "verification_device": "s",
              "at_router": "a",
              "via_router": null,
              "good_path": [
                "x",
                "a",
                "d"
              ],
              "good_path_label": "X → A → D",
              "rival_hops": [
                "s",
                "a"
              ],
              "rival_hops_label": "S → A",
              "good_route_attrs": {
                "prefixLength": "32",
                "localPref": "200",
                "metric": "1",
                "originType": "0",
                "med": "0"
              },
              "good_route_summary": "LP 200 · len 1 · INCOMPLETE",
              "rival_route_attrs": {
                "prefixLength": "32",
                "adminDist": "0",
                "localPref": "100",
                "metric": "0",
                "originType": "0",
                "med": "0"
              },
              "rival_route_summary": "AD 0 · LP 100 · len 0 · INCOMPLETE",
              "branch_name": "s",
              "provenance_id": "provenance-v1-f8ce15729beb7d73",
              "subcase": "subcase_2c_on_path",
              "method": "ag_general_qe:symbolic-staged-projection"
            },
            {
              "role": "block",
              "kind": "block_multihop_peer",
              "badge": "Block at B",
              "config_owner": "s",
              "verification_device": "s",
              "at_router": "b",
              "via_router": null,
              "good_path": [
                "x",
                "a",
                "d"
              ],
              "good_path_label": "X → A → D",
              "rival_hops": [
                "s",
                "b"
              ],
              "rival_hops_label": "S → B",
              "good_route_attrs": {
                "prefixLength": "32",
                "localPref": "100",
                "metric": "2",
                "originType": "2",
                "med": "0",
                "community": "#b01"
              },
              "good_route_summary": "LP 100 · len 2 · IGP",
              "rival_route_attrs": {
                "prefixLength": "32",
                "adminDist": "0",
                "localPref": "100",
                "metric": "0",
                "originType": "0",
                "med": "0",
                "community": "(_ bv0 2)"
              },
              "rival_route_summary": "AD 0 · LP 100 · len 0 · INCOMPLETE",
              "branch_name": "s",
              "provenance_id": "provenance-v1-f8ce15729beb7d73",
              "subcase": "subcase_2d_off_path_mono",
              "method": "ag_general_qe:symbolic-staged-projection"
            }
          ],
          "provenance": {
            "constraint_provenance": [
              {
                "formula": "(= (concat #b00000 ((_ extract 26 26) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 24 24) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 18 18) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 16 16) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 10 10) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 8 8) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 2 2) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 0 0) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) (bvnot (bvor (bvnot Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__ip) (bvnot Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask))))",
                "scope": "exact_atom",
                "sources": [
                  {
                    "provenance_id": "provenance-v1-f8ce15729beb7d73",
                    "tagged_provenance_id": "provenance-v1-f8ce15729beb7d73@path_1_d_x",
                    "verification_device": "s",
                    "branch_name": "s",
                    "role": "block",
                    "method": "ag_general_qe:symbolic-staged-projection",
                    "path_id": "path_1_d_x"
                  },
                  {
                    "provenance_id": "provenance-v1-d5204473ceef82ea",
                    "tagged_provenance_id": "provenance-v1-d5204473ceef82ea@path_2_d_b_x",
                    "verification_device": "b",
                    "branch_name": "b-x",
                    "role": "protect",
                    "method": "on_path_stage3",
                    "path_id": "path_2_d_b_x"
                  },
                  {
                    "provenance_id": "provenance-v1-f8ce15729beb7d73",
                    "tagged_provenance_id": "provenance-v1-f8ce15729beb7d73@path_2_d_b_x",
                    "verification_device": "s",
                    "branch_name": "s",
                    "role": "block",
                    "method": "ag_general_qe:symbolic-staged-projection",
                    "path_id": "path_2_d_b_x"
                  },
                  {
                    "provenance_id": "provenance-v1-7031bc90dc6e870f",
                    "tagged_provenance_id": "provenance-v1-7031bc90dc6e870f@path_3_d_a_x",
                    "verification_device": "b",
                    "branch_name": "b-s",
                    "role": "block",
                    "method": "ag_general_qe:symbolic-staged-projection",
                    "path_id": "path_3_d_a_x"
                  },
                  {
                    "provenance_id": "provenance-v1-d5204473ceef82ea",
                    "tagged_provenance_id": "provenance-v1-d5204473ceef82ea@path_3_d_a_x",
                    "verification_device": "b",
                    "branch_name": "b-x",
                    "role": "block",
                    "method": "ag_general_qe:symbolic-staged-projection",
                    "path_id": "path_3_d_a_x"
                  },
                  {
                    "provenance_id": "provenance-v1-f8ce15729beb7d73",
                    "tagged_provenance_id": "provenance-v1-f8ce15729beb7d73@path_3_d_a_x",
                    "verification_device": "s",
                    "branch_name": "s",
                    "role": "block",
                    "method": "ag_general_qe:symbolic-staged-projection",
                    "path_id": "path_3_d_a_x"
                  }
                ]
              }
            ],
            "binding_obligations": [
              {
                "provenance_id": "provenance-v1-f8ce15729beb7d73",
                "verification_device": "s",
                "branch_name": "s",
                "role": "block",
                "method": "ag_general_qe:symbolic-staged-projection",
                "display": "(= (concat #b00000 ((_ extract 26 26) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 24 24) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 18 18) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 16 16) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 10 10) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 8 8) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 2 2) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 0 0) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) (bvand Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__ip Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask))",
                "formula": "(= (concat #b00000 ((_ extract 26 26) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 24 24) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 18 18) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 16 16) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 10 10) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 8 8) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 2 2) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 0 0) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) (bvand Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__ip Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask))",
                "peer_subcases": [
                  "a:subcase_2d_off_path_mono",
                  "b:subcase_2d_off_path_mono"
                ]
              },
              {
                "provenance_id": "provenance-v1-d5204473ceef82ea",
                "verification_device": "b",
                "branch_name": "b-x",
                "role": "protect",
                "method": "on_path_stage3",
                "display": "(= (concat #b00000 ((_ extract 26 26) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 24 24) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 18 18) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 16 16) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 10 10) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 8 8) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 2 2) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 0 0) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) (bvand Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__ip Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask))",
                "formula": "(= (concat #b00000 ((_ extract 26 26) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 24 24) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 18 18) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 16 16) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 10 10) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 8 8) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 2 2) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 0 0) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) (bvand Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__ip Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask))",
                "peer_subcases": []
              },
              {
                "provenance_id": "provenance-v1-f8ce15729beb7d73",
                "verification_device": "s",
                "branch_name": "s",
                "role": "block",
                "method": "ag_general_qe:symbolic-staged-projection",
                "display": "(= (concat #b00000 ((_ extract 26 26) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 24 24) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 18 18) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 16 16) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 10 10) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 8 8) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 2 2) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 0 0) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) (bvand Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__ip Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask))",
                "formula": "(= (concat #b00000 ((_ extract 26 26) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 24 24) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 18 18) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 16 16) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 10 10) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 8 8) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 2 2) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 0 0) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) (bvand Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__ip Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask))",
                "peer_subcases": [
                  "a:subcase_2d_off_path_mono",
                  "b:subcase_2c_on_path"
                ]
              },
              {
                "provenance_id": "provenance-v1-7031bc90dc6e870f",
                "verification_device": "b",
                "branch_name": "b-s",
                "role": "block",
                "method": "ag_general_qe:symbolic-staged-projection",
                "display": "(= (concat #b00000 ((_ extract 26 26) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 24 24) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 18 18) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 16 16) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 10 10) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 8 8) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 2 2) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 0 0) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) (bvand Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__ip Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask))",
                "formula": "(= (concat #b00000 ((_ extract 26 26) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 24 24) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 18 18) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 16 16) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 10 10) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 8 8) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 2 2) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 0 0) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) (bvand Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__ip Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask))",
                "peer_subcases": [
                  "d:subcase_2c_on_path",
                  "s:subcase_2b_import_blocked",
                  "x:subcase_2a_link_down"
                ]
              },
              {
                "provenance_id": "provenance-v1-d5204473ceef82ea",
                "verification_device": "b",
                "branch_name": "b-x",
                "role": "block",
                "method": "ag_general_qe:symbolic-staged-projection",
                "display": "(= (concat #b00000 ((_ extract 26 26) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 24 24) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 18 18) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 16 16) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 10 10) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 8 8) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 2 2) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 0 0) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) (bvand Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__ip Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask))",
                "formula": "(= (concat #b00000 ((_ extract 26 26) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 24 24) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 18 18) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 16 16) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 10 10) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 8 8) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 2 2) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 0 0) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) (bvand Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__ip Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask))",
                "peer_subcases": [
                  "d:subcase_2c_on_path",
                  "s:subcase_2b_import_blocked",
                  "x:subcase_2b_import_blocked"
                ]
              },
              {
                "provenance_id": "provenance-v1-f8ce15729beb7d73",
                "verification_device": "s",
                "branch_name": "s",
                "role": "block",
                "method": "ag_general_qe:symbolic-staged-projection",
                "display": "(= (concat #b00000 ((_ extract 26 26) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 24 24) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 18 18) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 16 16) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 10 10) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 8 8) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 2 2) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 0 0) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) (bvand Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__ip Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask))",
                "formula": "(= (concat #b00000 ((_ extract 26 26) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 24 24) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 18 18) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 16 16) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 10 10) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 8 8) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 2 2) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 0 0) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) (bvand Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__ip Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask))",
                "peer_subcases": [
                  "a:subcase_2c_on_path",
                  "b:subcase_2d_off_path_mono"
                ]
              }
            ]
          },
          "audit": {
            "universal_sound": true,
            "z3_result": "unsat"
          }
        },
        "Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__length": {
          "target": "Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__length",
          "owner": "s",
          "level": "field",
          "configs": [
            "Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__length"
          ],
          "display": "0 – 32",
          "formula": "(>= Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__length 0) AND (<= Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__length 32)",
          "unrestricted": false,
          "availability": "constrained",
          "relaxed_vs_stage4": false,
          "strictly_relaxed_vs_stage4": false,
          "stage4_display": "0 – 32",
          "stage4_formula": "(>= Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__length 0) AND (<= Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__length 32)",
          "roles": [],
          "contention_badges": [],
          "contention_points": [],
          "provenance": {
            "constraint_provenance": [],
            "binding_obligations": []
          },
          "audit": {
            "universal_sound": true,
            "z3_result": "unsat"
          }
        },
        "Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end": {
          "target": "Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end",
          "owner": "s",
          "level": "field",
          "configs": [
            "Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end"
          ],
          "display": "= 32",
          "formula": "(= Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end 32)",
          "unrestricted": false,
          "availability": "constrained",
          "relaxed_vs_stage4": false,
          "strictly_relaxed_vs_stage4": false,
          "stage4_display": "= 32",
          "stage4_formula": "(= Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end 32)",
          "roles": [],
          "contention_badges": [],
          "contention_points": [],
          "provenance": {
            "constraint_provenance": [],
            "binding_obligations": []
          },
          "audit": {
            "universal_sound": true,
            "z3_result": "unsat"
          }
        },
        "Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_start": {
          "target": "Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_start",
          "owner": "s",
          "level": "field",
          "configs": [
            "Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_start"
          ],
          "display": "= 32",
          "formula": "(= Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_start 32)",
          "unrestricted": false,
          "availability": "constrained",
          "relaxed_vs_stage4": false,
          "strictly_relaxed_vs_stage4": false,
          "stage4_display": "= 32",
          "stage4_formula": "(= Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_start 32)",
          "roles": [],
          "contention_badges": [],
          "contention_points": [],
          "provenance": {
            "constraint_provenance": [],
            "binding_obligations": []
          },
          "audit": {
            "universal_sound": true,
            "z3_result": "unsat"
          }
        },
        "Config_s_RoutingPolicy_BLOCK_REIMPORT__Seq10__Line1__match_prefixlist_enable": {
          "target": "Config_s_RoutingPolicy_BLOCK_REIMPORT__Seq10__Line1__match_prefixlist_enable",
          "owner": "s",
          "level": "field",
          "configs": [
            "Config_s_RoutingPolicy_BLOCK_REIMPORT__Seq10__Line1__match_prefixlist_enable"
          ],
          "display": "Unrestricted",
          "formula": "true",
          "unrestricted": true,
          "availability": "unrestricted",
          "relaxed_vs_stage4": false,
          "strictly_relaxed_vs_stage4": false,
          "stage4_display": "Unrestricted",
          "stage4_formula": "true",
          "roles": [],
          "contention_badges": [],
          "contention_points": [],
          "provenance": {
            "constraint_provenance": [],
            "binding_obligations": []
          },
          "audit": {
            "universal_sound": true,
            "z3_result": "unsat"
          }
        },
        "Config_s_RoutingPolicy_TAG_TO_B__Seq10__Line1__match_prefixlist_enable": {
          "target": "Config_s_RoutingPolicy_TAG_TO_B__Seq10__Line1__match_prefixlist_enable",
          "owner": "s",
          "level": "field",
          "configs": [
            "Config_s_RoutingPolicy_TAG_TO_B__Seq10__Line1__match_prefixlist_enable"
          ],
          "display": "Enabled",
          "formula": "Config_s_RoutingPolicy_TAG_TO_B__Seq10__Line1__match_prefixlist_enable",
          "unrestricted": false,
          "availability": "constrained",
          "relaxed_vs_stage4": false,
          "strictly_relaxed_vs_stage4": false,
          "stage4_display": "Enabled",
          "stage4_formula": "Config_s_RoutingPolicy_TAG_TO_B__Seq10__Line1__match_prefixlist_enable",
          "roles": [
            "protect",
            "block"
          ],
          "contention_badges": [
            "Protect at B",
            "Block at D (via B)"
          ],
          "contention_points": [
            {
              "role": "protect",
              "kind": "protect_on_path",
              "badge": "Protect at B",
              "config_owner": "s",
              "verification_device": "b",
              "at_router": "b",
              "via_router": "b",
              "good_path": [
                "x",
                "b",
                "d"
              ],
              "good_path_label": "X → B → D",
              "rival_hops": [],
              "rival_hops_label": "",
              "good_route_attrs": {},
              "good_route_summary": "",
              "rival_route_attrs": {},
              "rival_route_summary": "",
              "branch_name": "b-x",
              "provenance_id": "provenance-v1-d5204473ceef82ea",
              "subcase": "on_path_stage3",
              "method": "on_path_stage3"
            },
            {
              "role": "block",
              "kind": "block_on_path_peer",
              "badge": "Block at D (via B)",
              "config_owner": "s",
              "verification_device": "b",
              "at_router": "d",
              "via_router": "b",
              "good_path": [
                "x",
                "a",
                "d"
              ],
              "good_path_label": "X → A → D",
              "rival_hops": [
                "s",
                "b",
                "d"
              ],
              "rival_hops_label": "S → B → D",
              "good_route_attrs": {
                "prefixLength": "32",
                "localPref": "100",
                "metric": "2",
                "originType": "0",
                "med": "0"
              },
              "good_route_summary": "LP 100 · len 2 · INCOMPLETE",
              "rival_route_attrs": {
                "prefixLength": "32",
                "localPref": "100",
                "metric": "2",
                "originType": "2",
                "med": "0"
              },
              "rival_route_summary": "LP 100 · len 2 · IGP",
              "branch_name": "b-s",
              "provenance_id": "provenance-v1-7031bc90dc6e870f",
              "subcase": "subcase_2c_on_path",
              "method": "ag_general_qe:symbolic-staged-projection"
            },
            {
              "role": "block",
              "kind": "block_on_path_peer",
              "badge": "Block at D (via B)",
              "config_owner": "s",
              "verification_device": "b",
              "at_router": "d",
              "via_router": "b",
              "good_path": [
                "x",
                "a",
                "d"
              ],
              "good_path_label": "X → A → D",
              "rival_hops": [
                "x",
                "b",
                "d"
              ],
              "rival_hops_label": "X → B → D",
              "good_route_attrs": {
                "prefixLength": "32",
                "localPref": "100",
                "metric": "2",
                "originType": "0",
                "med": "0"
              },
              "good_route_summary": "LP 100 · len 2 · INCOMPLETE",
              "rival_route_attrs": {
                "prefixLength": "32",
                "localPref": "100",
                "metric": "1",
                "originType": "0",
                "med": "0"
              },
              "rival_route_summary": "LP 100 · len 1 · INCOMPLETE",
              "branch_name": "b-x",
              "provenance_id": "provenance-v1-d5204473ceef82ea",
              "subcase": "subcase_2c_on_path",
              "method": "ag_general_qe:symbolic-staged-projection"
            }
          ],
          "provenance": {
            "constraint_provenance": [
              {
                "formula": "Config_s_RoutingPolicy_TAG_TO_B__Seq10__Line1__match_prefixlist_enable",
                "scope": "exact_atom",
                "sources": [
                  {
                    "provenance_id": "provenance-v1-d5204473ceef82ea",
                    "tagged_provenance_id": "provenance-v1-d5204473ceef82ea@path_2_d_b_x",
                    "verification_device": "b",
                    "branch_name": "b-x",
                    "role": "protect",
                    "method": "on_path_stage3",
                    "path_id": "path_2_d_b_x"
                  },
                  {
                    "provenance_id": "provenance-v1-7031bc90dc6e870f",
                    "tagged_provenance_id": "provenance-v1-7031bc90dc6e870f@path_3_d_a_x",
                    "verification_device": "b",
                    "branch_name": "b-s",
                    "role": "block",
                    "method": "ag_general_qe:symbolic-staged-projection",
                    "path_id": "path_3_d_a_x"
                  },
                  {
                    "provenance_id": "provenance-v1-d5204473ceef82ea",
                    "tagged_provenance_id": "provenance-v1-d5204473ceef82ea@path_3_d_a_x",
                    "verification_device": "b",
                    "branch_name": "b-x",
                    "role": "block",
                    "method": "ag_general_qe:symbolic-staged-projection",
                    "path_id": "path_3_d_a_x"
                  }
                ]
              }
            ],
            "binding_obligations": [
              {
                "provenance_id": "provenance-v1-d5204473ceef82ea",
                "verification_device": "b",
                "branch_name": "b-x",
                "role": "protect",
                "method": "on_path_stage3",
                "display": "Enabled",
                "formula": "Config_s_RoutingPolicy_TAG_TO_B__Seq10__Line1__match_prefixlist_enable",
                "peer_subcases": []
              },
              {
                "provenance_id": "provenance-v1-7031bc90dc6e870f",
                "verification_device": "b",
                "branch_name": "b-s",
                "role": "block",
                "method": "ag_general_qe:symbolic-staged-projection",
                "display": "Enabled",
                "formula": "Config_s_RoutingPolicy_TAG_TO_B__Seq10__Line1__match_prefixlist_enable",
                "peer_subcases": [
                  "d:subcase_2c_on_path",
                  "s:subcase_2b_import_blocked",
                  "x:subcase_2a_link_down"
                ]
              },
              {
                "provenance_id": "provenance-v1-d5204473ceef82ea",
                "verification_device": "b",
                "branch_name": "b-x",
                "role": "block",
                "method": "ag_general_qe:symbolic-staged-projection",
                "display": "Enabled",
                "formula": "Config_s_RoutingPolicy_TAG_TO_B__Seq10__Line1__match_prefixlist_enable",
                "peer_subcases": [
                  "d:subcase_2c_on_path",
                  "s:subcase_2b_import_blocked",
                  "x:subcase_2b_import_blocked"
                ]
              }
            ]
          },
          "audit": {
            "universal_sound": true,
            "z3_result": "unsat"
          }
        },
        "Config_s_RoutingPolicy_TAG_TO_B__Seq10__Line2__add_community_65103_10__community": {
          "target": "Config_s_RoutingPolicy_TAG_TO_B__Seq10__Line2__add_community_65103_10__community",
          "owner": "s",
          "level": "field",
          "configs": [
            "Config_s_RoutingPolicy_TAG_TO_B__Seq10__Line2__add_community_65103_10__community"
          ],
          "display": "Includes 65103:10",
          "formula": "(not (= ((_ extract 0 0) Config_s_RoutingPolicy_TAG_TO_B__Seq10__Line2__add_community_65103_10__community) #b0))",
          "unrestricted": false,
          "availability": "constrained",
          "relaxed_vs_stage4": true,
          "strictly_relaxed_vs_stage4": true,
          "stage4_display": "Exact 65103:10",
          "stage4_formula": "(= Config_s_RoutingPolicy_TAG_TO_B__Seq10__Line2__add_community_65103_10__community #b01)",
          "roles": [
            "protect"
          ],
          "contention_badges": [
            "Protect at B"
          ],
          "contention_points": [
            {
              "role": "protect",
              "kind": "protect_on_path",
              "badge": "Protect at B",
              "config_owner": "s",
              "verification_device": "b",
              "at_router": "b",
              "via_router": "b",
              "good_path": [
                "x",
                "b",
                "d"
              ],
              "good_path_label": "X → B → D",
              "rival_hops": [],
              "rival_hops_label": "",
              "good_route_attrs": {},
              "good_route_summary": "",
              "rival_route_attrs": {},
              "rival_route_summary": "",
              "branch_name": "b-x",
              "provenance_id": "provenance-v1-d5204473ceef82ea",
              "subcase": "on_path_stage3",
              "method": "on_path_stage3"
            }
          ],
          "provenance": {
            "constraint_provenance": [
              {
                "formula": "(not (= ((_ extract 0 0) Config_s_RoutingPolicy_TAG_TO_B__Seq10__Line2__add_community_65103_10__community) #b0))",
                "scope": "exact_atom",
                "sources": [
                  {
                    "provenance_id": "provenance-v1-d5204473ceef82ea",
                    "tagged_provenance_id": "provenance-v1-d5204473ceef82ea@path_2_d_b_x",
                    "verification_device": "b",
                    "branch_name": "b-x",
                    "role": "protect",
                    "method": "on_path_stage3",
                    "path_id": "path_2_d_b_x"
                  }
                ]
              }
            ],
            "binding_obligations": [
              {
                "provenance_id": "provenance-v1-d5204473ceef82ea",
                "verification_device": "b",
                "branch_name": "b-x",
                "role": "protect",
                "method": "on_path_stage3",
                "display": "Includes 65103:10",
                "formula": "(not (= ((_ extract 0 0) Config_s_RoutingPolicy_TAG_TO_B__Seq10__Line2__add_community_65103_10__community) #b0))",
                "peer_subcases": []
              }
            ]
          },
          "audit": {
            "universal_sound": true,
            "z3_result": "unsat"
          }
        },
        "Config_s_RoutingPolicy_TAG_TO_B__Seq10__Line2__add_community_enable": {
          "target": "Config_s_RoutingPolicy_TAG_TO_B__Seq10__Line2__add_community_enable",
          "owner": "s",
          "level": "field",
          "configs": [
            "Config_s_RoutingPolicy_TAG_TO_B__Seq10__Line2__add_community_enable"
          ],
          "display": "Enabled",
          "formula": "Config_s_RoutingPolicy_TAG_TO_B__Seq10__Line2__add_community_enable",
          "unrestricted": false,
          "availability": "constrained",
          "relaxed_vs_stage4": false,
          "strictly_relaxed_vs_stage4": false,
          "stage4_display": "Enabled",
          "stage4_formula": "Config_s_RoutingPolicy_TAG_TO_B__Seq10__Line2__add_community_enable",
          "roles": [
            "protect",
            "block"
          ],
          "contention_badges": [
            "Protect at B",
            "Block at D (via B)"
          ],
          "contention_points": [
            {
              "role": "protect",
              "kind": "protect_on_path",
              "badge": "Protect at B",
              "config_owner": "s",
              "verification_device": "b",
              "at_router": "b",
              "via_router": "b",
              "good_path": [
                "x",
                "b",
                "d"
              ],
              "good_path_label": "X → B → D",
              "rival_hops": [],
              "rival_hops_label": "",
              "good_route_attrs": {},
              "good_route_summary": "",
              "rival_route_attrs": {},
              "rival_route_summary": "",
              "branch_name": "b-x",
              "provenance_id": "provenance-v1-d5204473ceef82ea",
              "subcase": "on_path_stage3",
              "method": "on_path_stage3"
            },
            {
              "role": "block",
              "kind": "block_on_path_peer",
              "badge": "Block at D (via B)",
              "config_owner": "s",
              "verification_device": "b",
              "at_router": "d",
              "via_router": "b",
              "good_path": [
                "x",
                "a",
                "d"
              ],
              "good_path_label": "X → A → D",
              "rival_hops": [
                "s",
                "b",
                "d"
              ],
              "rival_hops_label": "S → B → D",
              "good_route_attrs": {
                "prefixLength": "32",
                "localPref": "100",
                "metric": "2",
                "originType": "0",
                "med": "0"
              },
              "good_route_summary": "LP 100 · len 2 · INCOMPLETE",
              "rival_route_attrs": {
                "prefixLength": "32",
                "localPref": "100",
                "metric": "2",
                "originType": "2",
                "med": "0"
              },
              "rival_route_summary": "LP 100 · len 2 · IGP",
              "branch_name": "b-s",
              "provenance_id": "provenance-v1-7031bc90dc6e870f",
              "subcase": "subcase_2c_on_path",
              "method": "ag_general_qe:symbolic-staged-projection"
            },
            {
              "role": "block",
              "kind": "block_on_path_peer",
              "badge": "Block at D (via B)",
              "config_owner": "s",
              "verification_device": "b",
              "at_router": "d",
              "via_router": "b",
              "good_path": [
                "x",
                "a",
                "d"
              ],
              "good_path_label": "X → A → D",
              "rival_hops": [
                "x",
                "b",
                "d"
              ],
              "rival_hops_label": "X → B → D",
              "good_route_attrs": {
                "prefixLength": "32",
                "localPref": "100",
                "metric": "2",
                "originType": "0",
                "med": "0"
              },
              "good_route_summary": "LP 100 · len 2 · INCOMPLETE",
              "rival_route_attrs": {
                "prefixLength": "32",
                "localPref": "100",
                "metric": "1",
                "originType": "0",
                "med": "0"
              },
              "rival_route_summary": "LP 100 · len 1 · INCOMPLETE",
              "branch_name": "b-x",
              "provenance_id": "provenance-v1-d5204473ceef82ea",
              "subcase": "subcase_2c_on_path",
              "method": "ag_general_qe:symbolic-staged-projection"
            }
          ],
          "provenance": {
            "constraint_provenance": [
              {
                "formula": "Config_s_RoutingPolicy_TAG_TO_B__Seq10__Line2__add_community_enable",
                "scope": "exact_atom",
                "sources": [
                  {
                    "provenance_id": "provenance-v1-d5204473ceef82ea",
                    "tagged_provenance_id": "provenance-v1-d5204473ceef82ea@path_2_d_b_x",
                    "verification_device": "b",
                    "branch_name": "b-x",
                    "role": "protect",
                    "method": "on_path_stage3",
                    "path_id": "path_2_d_b_x"
                  },
                  {
                    "provenance_id": "provenance-v1-7031bc90dc6e870f",
                    "tagged_provenance_id": "provenance-v1-7031bc90dc6e870f@path_3_d_a_x",
                    "verification_device": "b",
                    "branch_name": "b-s",
                    "role": "block",
                    "method": "ag_general_qe:symbolic-staged-projection",
                    "path_id": "path_3_d_a_x"
                  },
                  {
                    "provenance_id": "provenance-v1-d5204473ceef82ea",
                    "tagged_provenance_id": "provenance-v1-d5204473ceef82ea@path_3_d_a_x",
                    "verification_device": "b",
                    "branch_name": "b-x",
                    "role": "block",
                    "method": "ag_general_qe:symbolic-staged-projection",
                    "path_id": "path_3_d_a_x"
                  }
                ]
              }
            ],
            "binding_obligations": [
              {
                "provenance_id": "provenance-v1-d5204473ceef82ea",
                "verification_device": "b",
                "branch_name": "b-x",
                "role": "protect",
                "method": "on_path_stage3",
                "display": "Enabled",
                "formula": "Config_s_RoutingPolicy_TAG_TO_B__Seq10__Line2__add_community_enable",
                "peer_subcases": []
              },
              {
                "provenance_id": "provenance-v1-7031bc90dc6e870f",
                "verification_device": "b",
                "branch_name": "b-s",
                "role": "block",
                "method": "ag_general_qe:symbolic-staged-projection",
                "display": "Enabled",
                "formula": "Config_s_RoutingPolicy_TAG_TO_B__Seq10__Line2__add_community_enable",
                "peer_subcases": [
                  "d:subcase_2c_on_path",
                  "s:subcase_2b_import_blocked",
                  "x:subcase_2a_link_down"
                ]
              },
              {
                "provenance_id": "provenance-v1-d5204473ceef82ea",
                "verification_device": "b",
                "branch_name": "b-x",
                "role": "block",
                "method": "ag_general_qe:symbolic-staged-projection",
                "display": "Enabled",
                "formula": "Config_s_RoutingPolicy_TAG_TO_B__Seq10__Line2__add_community_enable",
                "peer_subcases": [
                  "d:subcase_2c_on_path",
                  "s:subcase_2b_import_blocked",
                  "x:subcase_2b_import_blocked"
                ]
              }
            ]
          },
          "audit": {
            "universal_sound": true,
            "z3_result": "unsat"
          }
        }
      },
      "lines": {
        "Config_s_RouteFilterList_TARGET__Line1": {
          "target": "Config_s_RouteFilterList_TARGET__Line1",
          "owner": "s",
          "level": "line",
          "configs": [
            "Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__action",
            "Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__enable",
            "Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__ip",
            "Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__length",
            "Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask",
            "Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end",
            "Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_start"
          ],
          "display": "Permit · Enabled · 32 – 32 · (>= Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_start Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__length) · (= (concat #b00000 ((_ extract 26 26) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 24 24) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 18 18) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 16 16) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 10 10) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 8 8) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 2 2) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 0 0) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) (bvnot (bvor (bvnot Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__ip) (bvnot Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask))))",
          "formula": "(>= Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__length 0) AND (<= Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end 32) AND (<= Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_start 32) AND (>= Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_start Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__length) AND (>= Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end 32) AND Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__enable AND (= (concat #b00000 ((_ extract 26 26) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 24 24) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 18 18) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 16 16) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 10 10) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 8 8) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 2 2) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 0 0) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) (bvnot (bvor (bvnot Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__ip) (bvnot Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask)))) AND Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__action",
          "unrestricted": false,
          "availability": "constrained",
          "relaxed_vs_stage4": false,
          "strictly_relaxed_vs_stage4": false,
          "stage4_display": "Permit · Enabled · = 32 · (= (concat #b00000 ((_ extract 26 26) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 24 24) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 18 18) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 16 16) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 10 10) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 8 8) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 2 2) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 0 0) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) (bvnot (bvor (bvnot Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__ip) (bvnot Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask)))) · (>= Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_start Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__length)",
          "stage4_formula": "(>= Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__length 0) AND (<= Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_start 32) AND (= (concat #b00000 ((_ extract 26 26) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 24 24) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 18 18) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 16 16) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 10 10) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 8 8) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 2 2) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 0 0) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) (bvnot (bvor (bvnot Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__ip) (bvnot Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask)))) AND (>= Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_start Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__length) AND Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__action AND Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__enable AND (= Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end 32)",
          "roles": [
            "protect",
            "block"
          ],
          "contention_badges": [
            "Block at A",
            "Block at B",
            "Protect at B",
            "Block at D (via B)"
          ],
          "contention_points": [
            {
              "role": "block",
              "kind": "block_multihop_peer",
              "badge": "Block at A",
              "config_owner": "s",
              "verification_device": "s",
              "at_router": "a",
              "via_router": null,
              "good_path": [
                "x",
                "d"
              ],
              "good_path_label": "X → D",
              "rival_hops": [
                "s",
                "a"
              ],
              "rival_hops_label": "S → A",
              "good_route_attrs": {
                "prefixLength": "32",
                "localPref": "150",
                "metric": "2",
                "originType": "2",
                "med": "0",
                "community": "#b00"
              },
              "good_route_summary": "LP 150 · len 2 · IGP",
              "rival_route_attrs": {
                "prefixLength": "32",
                "adminDist": "0",
                "localPref": "100",
                "metric": "0",
                "originType": "0",
                "med": "0",
                "community": "(_ bv0 2)"
              },
              "rival_route_summary": "AD 0 · LP 100 · len 0 · INCOMPLETE",
              "branch_name": "s",
              "provenance_id": "provenance-v1-f8ce15729beb7d73",
              "subcase": "subcase_2d_off_path_mono",
              "method": "ag_general_qe:symbolic-staged-projection"
            },
            {
              "role": "block",
              "kind": "block_multihop_peer",
              "badge": "Block at B",
              "config_owner": "s",
              "verification_device": "s",
              "at_router": "b",
              "via_router": null,
              "good_path": [
                "x",
                "d"
              ],
              "good_path_label": "X → D",
              "rival_hops": [
                "s",
                "b"
              ],
              "rival_hops_label": "S → B",
              "good_route_attrs": {
                "prefixLength": "32",
                "localPref": "100",
                "metric": "2",
                "originType": "2",
                "med": "0",
                "community": "#b01"
              },
              "good_route_summary": "LP 100 · len 2 · IGP",
              "rival_route_attrs": {
                "prefixLength": "32",
                "adminDist": "0",
                "localPref": "100",
                "metric": "0",
                "originType": "0",
                "med": "0",
                "community": "(_ bv0 2)"
              },
              "rival_route_summary": "AD 0 · LP 100 · len 0 · INCOMPLETE",
              "branch_name": "s",
              "provenance_id": "provenance-v1-f8ce15729beb7d73",
              "subcase": "subcase_2d_off_path_mono",
              "method": "ag_general_qe:symbolic-staged-projection"
            },
            {
              "role": "protect",
              "kind": "protect_on_path",
              "badge": "Protect at B",
              "config_owner": "s",
              "verification_device": "b",
              "at_router": "b",
              "via_router": "b",
              "good_path": [
                "x",
                "b",
                "d"
              ],
              "good_path_label": "X → B → D",
              "rival_hops": [],
              "rival_hops_label": "",
              "good_route_attrs": {},
              "good_route_summary": "",
              "rival_route_attrs": {},
              "rival_route_summary": "",
              "branch_name": "b-x",
              "provenance_id": "provenance-v1-d5204473ceef82ea",
              "subcase": "on_path_stage3",
              "method": "on_path_stage3"
            },
            {
              "role": "block",
              "kind": "block_multihop_peer",
              "badge": "Block at A",
              "config_owner": "s",
              "verification_device": "s",
              "at_router": "a",
              "via_router": null,
              "good_path": [
                "x",
                "b",
                "d"
              ],
              "good_path_label": "X → B → D",
              "rival_hops": [
                "s",
                "a"
              ],
              "rival_hops_label": "S → A",
              "good_route_attrs": {
                "prefixLength": "32",
                "localPref": "150",
                "metric": "2",
                "originType": "2",
                "med": "0",
                "community": "#b00"
              },
              "good_route_summary": "LP 150 · len 2 · IGP",
              "rival_route_attrs": {
                "prefixLength": "32",
                "adminDist": "0",
                "localPref": "100",
                "metric": "0",
                "originType": "0",
                "med": "0",
                "community": "(_ bv0 2)"
              },
              "rival_route_summary": "AD 0 · LP 100 · len 0 · INCOMPLETE",
              "branch_name": "s",
              "provenance_id": "provenance-v1-f8ce15729beb7d73",
              "subcase": "subcase_2d_off_path_mono",
              "method": "ag_general_qe:symbolic-staged-projection"
            },
            {
              "role": "block",
              "kind": "block_on_path_peer",
              "badge": "Block at B",
              "config_owner": "s",
              "verification_device": "s",
              "at_router": "b",
              "via_router": null,
              "good_path": [
                "x",
                "b",
                "d"
              ],
              "good_path_label": "X → B → D",
              "rival_hops": [
                "s",
                "b"
              ],
              "rival_hops_label": "S → B",
              "good_route_attrs": {
                "prefixLength": "32",
                "localPref": "100",
                "metric": "1",
                "originType": "0",
                "med": "0"
              },
              "good_route_summary": "LP 100 · len 1 · INCOMPLETE",
              "rival_route_attrs": {
                "prefixLength": "32",
                "adminDist": "0",
                "localPref": "100",
                "metric": "0",
                "originType": "0",
                "med": "0"
              },
              "rival_route_summary": "AD 0 · LP 100 · len 0 · INCOMPLETE",
              "branch_name": "s",
              "provenance_id": "provenance-v1-f8ce15729beb7d73",
              "subcase": "subcase_2c_on_path",
              "method": "ag_general_qe:symbolic-staged-projection"
            },
            {
              "role": "block",
              "kind": "block_on_path_peer",
              "badge": "Block at D (via B)",
              "config_owner": "s",
              "verification_device": "b",
              "at_router": "d",
              "via_router": "b",
              "good_path": [
                "x",
                "a",
                "d"
              ],
              "good_path_label": "X → A → D",
              "rival_hops": [
                "s",
                "b",
                "d"
              ],
              "rival_hops_label": "S → B → D",
              "good_route_attrs": {
                "prefixLength": "32",
                "localPref": "100",
                "metric": "2",
                "originType": "0",
                "med": "0"
              },
              "good_route_summary": "LP 100 · len 2 · INCOMPLETE",
              "rival_route_attrs": {
                "prefixLength": "32",
                "localPref": "100",
                "metric": "2",
                "originType": "2",
                "med": "0"
              },
              "rival_route_summary": "LP 100 · len 2 · IGP",
              "branch_name": "b-s",
              "provenance_id": "provenance-v1-7031bc90dc6e870f",
              "subcase": "subcase_2c_on_path",
              "method": "ag_general_qe:symbolic-staged-projection"
            },
            {
              "role": "block",
              "kind": "block_on_path_peer",
              "badge": "Block at D (via B)",
              "config_owner": "s",
              "verification_device": "b",
              "at_router": "d",
              "via_router": "b",
              "good_path": [
                "x",
                "a",
                "d"
              ],
              "good_path_label": "X → A → D",
              "rival_hops": [
                "x",
                "b",
                "d"
              ],
              "rival_hops_label": "X → B → D",
              "good_route_attrs": {
                "prefixLength": "32",
                "localPref": "100",
                "metric": "2",
                "originType": "0",
                "med": "0"
              },
              "good_route_summary": "LP 100 · len 2 · INCOMPLETE",
              "rival_route_attrs": {
                "prefixLength": "32",
                "localPref": "100",
                "metric": "1",
                "originType": "0",
                "med": "0"
              },
              "rival_route_summary": "LP 100 · len 1 · INCOMPLETE",
              "branch_name": "b-x",
              "provenance_id": "provenance-v1-d5204473ceef82ea",
              "subcase": "subcase_2c_on_path",
              "method": "ag_general_qe:symbolic-staged-projection"
            },
            {
              "role": "block",
              "kind": "block_on_path_peer",
              "badge": "Block at A",
              "config_owner": "s",
              "verification_device": "s",
              "at_router": "a",
              "via_router": null,
              "good_path": [
                "x",
                "a",
                "d"
              ],
              "good_path_label": "X → A → D",
              "rival_hops": [
                "s",
                "a"
              ],
              "rival_hops_label": "S → A",
              "good_route_attrs": {
                "prefixLength": "32",
                "localPref": "200",
                "metric": "1",
                "originType": "0",
                "med": "0"
              },
              "good_route_summary": "LP 200 · len 1 · INCOMPLETE",
              "rival_route_attrs": {
                "prefixLength": "32",
                "adminDist": "0",
                "localPref": "100",
                "metric": "0",
                "originType": "0",
                "med": "0"
              },
              "rival_route_summary": "AD 0 · LP 100 · len 0 · INCOMPLETE",
              "branch_name": "s",
              "provenance_id": "provenance-v1-f8ce15729beb7d73",
              "subcase": "subcase_2c_on_path",
              "method": "ag_general_qe:symbolic-staged-projection"
            },
            {
              "role": "block",
              "kind": "block_multihop_peer",
              "badge": "Block at B",
              "config_owner": "s",
              "verification_device": "s",
              "at_router": "b",
              "via_router": null,
              "good_path": [
                "x",
                "a",
                "d"
              ],
              "good_path_label": "X → A → D",
              "rival_hops": [
                "s",
                "b"
              ],
              "rival_hops_label": "S → B",
              "good_route_attrs": {
                "prefixLength": "32",
                "localPref": "100",
                "metric": "2",
                "originType": "2",
                "med": "0",
                "community": "#b01"
              },
              "good_route_summary": "LP 100 · len 2 · IGP",
              "rival_route_attrs": {
                "prefixLength": "32",
                "adminDist": "0",
                "localPref": "100",
                "metric": "0",
                "originType": "0",
                "med": "0",
                "community": "(_ bv0 2)"
              },
              "rival_route_summary": "AD 0 · LP 100 · len 0 · INCOMPLETE",
              "branch_name": "s",
              "provenance_id": "provenance-v1-f8ce15729beb7d73",
              "subcase": "subcase_2d_off_path_mono",
              "method": "ag_general_qe:symbolic-staged-projection"
            }
          ],
          "provenance": {
            "constraint_provenance": [
              {
                "formula": "(>= Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__length 0)",
                "scope": "exact_atom",
                "sources": [
                  {
                    "provenance_id": "provenance-v1-f8ce15729beb7d73",
                    "tagged_provenance_id": "provenance-v1-f8ce15729beb7d73@path_1_d_x",
                    "verification_device": "s",
                    "branch_name": "s",
                    "role": "block",
                    "method": "ag_general_qe:symbolic-staged-projection",
                    "path_id": "path_1_d_x"
                  },
                  {
                    "provenance_id": "provenance-v1-d5204473ceef82ea",
                    "tagged_provenance_id": "provenance-v1-d5204473ceef82ea@path_2_d_b_x",
                    "verification_device": "b",
                    "branch_name": "b-x",
                    "role": "protect",
                    "method": "on_path_stage3",
                    "path_id": "path_2_d_b_x"
                  },
                  {
                    "provenance_id": "provenance-v1-f8ce15729beb7d73",
                    "tagged_provenance_id": "provenance-v1-f8ce15729beb7d73@path_2_d_b_x",
                    "verification_device": "s",
                    "branch_name": "s",
                    "role": "block",
                    "method": "ag_general_qe:symbolic-staged-projection",
                    "path_id": "path_2_d_b_x"
                  },
                  {
                    "provenance_id": "provenance-v1-7031bc90dc6e870f",
                    "tagged_provenance_id": "provenance-v1-7031bc90dc6e870f@path_3_d_a_x",
                    "verification_device": "b",
                    "branch_name": "b-s",
                    "role": "block",
                    "method": "ag_general_qe:symbolic-staged-projection",
                    "path_id": "path_3_d_a_x"
                  },
                  {
                    "provenance_id": "provenance-v1-d5204473ceef82ea",
                    "tagged_provenance_id": "provenance-v1-d5204473ceef82ea@path_3_d_a_x",
                    "verification_device": "b",
                    "branch_name": "b-x",
                    "role": "block",
                    "method": "ag_general_qe:symbolic-staged-projection",
                    "path_id": "path_3_d_a_x"
                  },
                  {
                    "provenance_id": "provenance-v1-f8ce15729beb7d73",
                    "tagged_provenance_id": "provenance-v1-f8ce15729beb7d73@path_3_d_a_x",
                    "verification_device": "s",
                    "branch_name": "s",
                    "role": "block",
                    "method": "ag_general_qe:symbolic-staged-projection",
                    "path_id": "path_3_d_a_x"
                  }
                ]
              },
              {
                "formula": "(<= Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end 32)",
                "scope": "exact_atom",
                "sources": [
                  {
                    "provenance_id": "provenance-v1-f8ce15729beb7d73",
                    "tagged_provenance_id": "provenance-v1-f8ce15729beb7d73@path_1_d_x",
                    "verification_device": "s",
                    "branch_name": "s",
                    "role": "block",
                    "method": "ag_general_qe:symbolic-staged-projection",
                    "path_id": "path_1_d_x"
                  },
                  {
                    "provenance_id": "provenance-v1-f8ce15729beb7d73",
                    "tagged_provenance_id": "provenance-v1-f8ce15729beb7d73@path_3_d_a_x",
                    "verification_device": "s",
                    "branch_name": "s",
                    "role": "block",
                    "method": "ag_general_qe:symbolic-staged-projection",
                    "path_id": "path_3_d_a_x"
                  }
                ]
              },
              {
                "formula": "(<= Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_start 32)",
                "scope": "exact_atom",
                "sources": [
                  {
                    "provenance_id": "provenance-v1-f8ce15729beb7d73",
                    "tagged_provenance_id": "provenance-v1-f8ce15729beb7d73@path_1_d_x",
                    "verification_device": "s",
                    "branch_name": "s",
                    "role": "block",
                    "method": "ag_general_qe:symbolic-staged-projection",
                    "path_id": "path_1_d_x"
                  },
                  {
                    "provenance_id": "provenance-v1-d5204473ceef82ea",
                    "tagged_provenance_id": "provenance-v1-d5204473ceef82ea@path_2_d_b_x",
                    "verification_device": "b",
                    "branch_name": "b-x",
                    "role": "protect",
                    "method": "on_path_stage3",
                    "path_id": "path_2_d_b_x"
                  },
                  {
                    "provenance_id": "provenance-v1-f8ce15729beb7d73",
                    "tagged_provenance_id": "provenance-v1-f8ce15729beb7d73@path_2_d_b_x",
                    "verification_device": "s",
                    "branch_name": "s",
                    "role": "block",
                    "method": "ag_general_qe:symbolic-staged-projection",
                    "path_id": "path_2_d_b_x"
                  },
                  {
                    "provenance_id": "provenance-v1-7031bc90dc6e870f",
                    "tagged_provenance_id": "provenance-v1-7031bc90dc6e870f@path_3_d_a_x",
                    "verification_device": "b",
                    "branch_name": "b-s",
                    "role": "block",
                    "method": "ag_general_qe:symbolic-staged-projection",
                    "path_id": "path_3_d_a_x"
                  },
                  {
                    "provenance_id": "provenance-v1-d5204473ceef82ea",
                    "tagged_provenance_id": "provenance-v1-d5204473ceef82ea@path_3_d_a_x",
                    "verification_device": "b",
                    "branch_name": "b-x",
                    "role": "block",
                    "method": "ag_general_qe:symbolic-staged-projection",
                    "path_id": "path_3_d_a_x"
                  }
                ]
              },
              {
                "formula": "(>= Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_start Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__length)",
                "scope": "exact_atom",
                "sources": [
                  {
                    "provenance_id": "provenance-v1-f8ce15729beb7d73",
                    "tagged_provenance_id": "provenance-v1-f8ce15729beb7d73@path_1_d_x",
                    "verification_device": "s",
                    "branch_name": "s",
                    "role": "block",
                    "method": "ag_general_qe:symbolic-staged-projection",
                    "path_id": "path_1_d_x"
                  },
                  {
                    "provenance_id": "provenance-v1-d5204473ceef82ea",
                    "tagged_provenance_id": "provenance-v1-d5204473ceef82ea@path_2_d_b_x",
                    "verification_device": "b",
                    "branch_name": "b-x",
                    "role": "protect",
                    "method": "on_path_stage3",
                    "path_id": "path_2_d_b_x"
                  },
                  {
                    "provenance_id": "provenance-v1-f8ce15729beb7d73",
                    "tagged_provenance_id": "provenance-v1-f8ce15729beb7d73@path_2_d_b_x",
                    "verification_device": "s",
                    "branch_name": "s",
                    "role": "block",
                    "method": "ag_general_qe:symbolic-staged-projection",
                    "path_id": "path_2_d_b_x"
                  },
                  {
                    "provenance_id": "provenance-v1-7031bc90dc6e870f",
                    "tagged_provenance_id": "provenance-v1-7031bc90dc6e870f@path_3_d_a_x",
                    "verification_device": "b",
                    "branch_name": "b-s",
                    "role": "block",
                    "method": "ag_general_qe:symbolic-staged-projection",
                    "path_id": "path_3_d_a_x"
                  },
                  {
                    "provenance_id": "provenance-v1-d5204473ceef82ea",
                    "tagged_provenance_id": "provenance-v1-d5204473ceef82ea@path_3_d_a_x",
                    "verification_device": "b",
                    "branch_name": "b-x",
                    "role": "block",
                    "method": "ag_general_qe:symbolic-staged-projection",
                    "path_id": "path_3_d_a_x"
                  },
                  {
                    "provenance_id": "provenance-v1-f8ce15729beb7d73",
                    "tagged_provenance_id": "provenance-v1-f8ce15729beb7d73@path_3_d_a_x",
                    "verification_device": "s",
                    "branch_name": "s",
                    "role": "block",
                    "method": "ag_general_qe:symbolic-staged-projection",
                    "path_id": "path_3_d_a_x"
                  }
                ]
              },
              {
                "formula": "(>= Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end 32)",
                "scope": "exact_atom",
                "sources": [
                  {
                    "provenance_id": "provenance-v1-f8ce15729beb7d73",
                    "tagged_provenance_id": "provenance-v1-f8ce15729beb7d73@path_1_d_x",
                    "verification_device": "s",
                    "branch_name": "s",
                    "role": "block",
                    "method": "ag_general_qe:symbolic-staged-projection",
                    "path_id": "path_1_d_x"
                  }
                ]
              },
              {
                "formula": "Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__enable",
                "scope": "exact_atom",
                "sources": [
                  {
                    "provenance_id": "provenance-v1-f8ce15729beb7d73",
                    "tagged_provenance_id": "provenance-v1-f8ce15729beb7d73@path_1_d_x",
                    "verification_device": "s",
                    "branch_name": "s",
                    "role": "block",
                    "method": "ag_general_qe:symbolic-staged-projection",
                    "path_id": "path_1_d_x"
                  }
                ]
              },
              {
                "formula": "(= (concat #b00000 ((_ extract 26 26) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 24 24) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 18 18) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 16 16) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 10 10) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 8 8) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 2 2) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 0 0) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) (bvnot (bvor (bvnot Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__ip) (bvnot Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask))))",
                "scope": "exact_atom",
                "sources": [
                  {
                    "provenance_id": "provenance-v1-f8ce15729beb7d73",
                    "tagged_provenance_id": "provenance-v1-f8ce15729beb7d73@path_1_d_x",
                    "verification_device": "s",
                    "branch_name": "s",
                    "role": "block",
                    "method": "ag_general_qe:symbolic-staged-projection",
                    "path_id": "path_1_d_x"
                  },
                  {
                    "provenance_id": "provenance-v1-d5204473ceef82ea",
                    "tagged_provenance_id": "provenance-v1-d5204473ceef82ea@path_2_d_b_x",
                    "verification_device": "b",
                    "branch_name": "b-x",
                    "role": "protect",
                    "method": "on_path_stage3",
                    "path_id": "path_2_d_b_x"
                  },
                  {
                    "provenance_id": "provenance-v1-f8ce15729beb7d73",
                    "tagged_provenance_id": "provenance-v1-f8ce15729beb7d73@path_2_d_b_x",
                    "verification_device": "s",
                    "branch_name": "s",
                    "role": "block",
                    "method": "ag_general_qe:symbolic-staged-projection",
                    "path_id": "path_2_d_b_x"
                  },
                  {
                    "provenance_id": "provenance-v1-7031bc90dc6e870f",
                    "tagged_provenance_id": "provenance-v1-7031bc90dc6e870f@path_3_d_a_x",
                    "verification_device": "b",
                    "branch_name": "b-s",
                    "role": "block",
                    "method": "ag_general_qe:symbolic-staged-projection",
                    "path_id": "path_3_d_a_x"
                  },
                  {
                    "provenance_id": "provenance-v1-d5204473ceef82ea",
                    "tagged_provenance_id": "provenance-v1-d5204473ceef82ea@path_3_d_a_x",
                    "verification_device": "b",
                    "branch_name": "b-x",
                    "role": "block",
                    "method": "ag_general_qe:symbolic-staged-projection",
                    "path_id": "path_3_d_a_x"
                  },
                  {
                    "provenance_id": "provenance-v1-f8ce15729beb7d73",
                    "tagged_provenance_id": "provenance-v1-f8ce15729beb7d73@path_3_d_a_x",
                    "verification_device": "s",
                    "branch_name": "s",
                    "role": "block",
                    "method": "ag_general_qe:symbolic-staged-projection",
                    "path_id": "path_3_d_a_x"
                  }
                ]
              },
              {
                "formula": "Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__action",
                "scope": "exact_atom",
                "sources": [
                  {
                    "provenance_id": "provenance-v1-f8ce15729beb7d73",
                    "tagged_provenance_id": "provenance-v1-f8ce15729beb7d73@path_1_d_x",
                    "verification_device": "s",
                    "branch_name": "s",
                    "role": "block",
                    "method": "ag_general_qe:symbolic-staged-projection",
                    "path_id": "path_1_d_x"
                  }
                ]
              }
            ],
            "binding_obligations": [
              {
                "provenance_id": "provenance-v1-f8ce15729beb7d73",
                "verification_device": "s",
                "branch_name": "s",
                "role": "block",
                "method": "ag_general_qe:symbolic-staged-projection",
                "display": "Permit · Enabled · 32 – 32 · (= (concat #b00000 ((_ extract 26 26) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 24 24) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 18 18) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 16 16) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 10 10) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 8 8) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 2 2) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 0 0) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) (bvand Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__ip Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) · (>= Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_start Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__length)",
                "formula": "(>= Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__length 0) AND (>= Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end 32) AND (<= Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end 32) AND (<= Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_start 32) AND Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__enable AND (= (concat #b00000 ((_ extract 26 26) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 24 24) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 18 18) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 16 16) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 10 10) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 8 8) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 2 2) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 0 0) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) (bvand Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__ip Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) AND Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__action AND (>= Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_start Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__length)",
                "peer_subcases": [
                  "a:subcase_2d_off_path_mono",
                  "b:subcase_2d_off_path_mono"
                ]
              },
              {
                "provenance_id": "provenance-v1-d5204473ceef82ea",
                "verification_device": "b",
                "branch_name": "b-x",
                "role": "protect",
                "method": "on_path_stage3",
                "display": "Permit · Enabled · = 32 · (= (concat #b00000 ((_ extract 26 26) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 24 24) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 18 18) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 16 16) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 10 10) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 8 8) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 2 2) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 0 0) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) (bvand Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__ip Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) · (>= Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_start Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__length)",
                "formula": "(>= Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__length 0) AND (<= Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_start 32) AND (= (concat #b00000 ((_ extract 26 26) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 24 24) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 18 18) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 16 16) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 10 10) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 8 8) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 2 2) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 0 0) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) (bvand Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__ip Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) AND (>= Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_start Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__length) AND (= Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__action true) AND (= Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__enable true) AND (= Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end 32)",
                "peer_subcases": []
              },
              {
                "provenance_id": "provenance-v1-f8ce15729beb7d73",
                "verification_device": "s",
                "branch_name": "s",
                "role": "block",
                "method": "ag_general_qe:symbolic-staged-projection",
                "display": "Permit · Enabled · = 32 · (= (concat #b00000 ((_ extract 26 26) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 24 24) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 18 18) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 16 16) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 10 10) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 8 8) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 2 2) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 0 0) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) (bvand Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__ip Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) · (>= Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_start Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__length)",
                "formula": "(>= Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__length 0) AND (<= Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_start 32) AND (= (concat #b00000 ((_ extract 26 26) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 24 24) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 18 18) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 16 16) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 10 10) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 8 8) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 2 2) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 0 0) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) (bvand Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__ip Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) AND (>= Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_start Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__length) AND (= Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__action true) AND (= Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__enable true) AND (= Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end 32)",
                "peer_subcases": [
                  "a:subcase_2d_off_path_mono",
                  "b:subcase_2c_on_path"
                ]
              },
              {
                "provenance_id": "provenance-v1-7031bc90dc6e870f",
                "verification_device": "b",
                "branch_name": "b-s",
                "role": "block",
                "method": "ag_general_qe:symbolic-staged-projection",
                "display": "Permit · Enabled · = 32 · (= (concat #b00000 ((_ extract 26 26) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 24 24) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 18 18) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 16 16) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 10 10) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 8 8) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 2 2) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 0 0) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) (bvand Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__ip Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) · (>= Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_start Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__length)",
                "formula": "(>= Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__length 0) AND (<= Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_start 32) AND (= (concat #b00000 ((_ extract 26 26) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 24 24) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 18 18) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 16 16) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 10 10) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 8 8) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 2 2) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 0 0) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) (bvand Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__ip Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) AND (>= Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_start Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__length) AND (= Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__action true) AND (= Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__enable true) AND (= Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end 32)",
                "peer_subcases": [
                  "d:subcase_2c_on_path",
                  "s:subcase_2b_import_blocked",
                  "x:subcase_2a_link_down"
                ]
              },
              {
                "provenance_id": "provenance-v1-d5204473ceef82ea",
                "verification_device": "b",
                "branch_name": "b-x",
                "role": "block",
                "method": "ag_general_qe:symbolic-staged-projection",
                "display": "Permit · Enabled · = 32 · (= (concat #b00000 ((_ extract 26 26) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 24 24) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 18 18) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 16 16) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 10 10) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 8 8) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 2 2) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 0 0) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) (bvand Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__ip Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) · (>= Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_start Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__length)",
                "formula": "(>= Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__length 0) AND (<= Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_start 32) AND (= (concat #b00000 ((_ extract 26 26) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 24 24) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 18 18) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 16 16) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 10 10) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 8 8) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 2 2) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 0 0) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) (bvand Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__ip Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) AND (>= Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_start Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__length) AND (= Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__action true) AND (= Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__enable true) AND (= Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end 32)",
                "peer_subcases": [
                  "d:subcase_2c_on_path",
                  "s:subcase_2b_import_blocked",
                  "x:subcase_2b_import_blocked"
                ]
              },
              {
                "provenance_id": "provenance-v1-f8ce15729beb7d73",
                "verification_device": "s",
                "branch_name": "s",
                "role": "block",
                "method": "ag_general_qe:symbolic-staged-projection",
                "display": "0 – 32 · (>= Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_start Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__length) · (not (and (not (and Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__enable (<= Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_start 32) (>= Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end 32) (= (concat #b00000 ((_ extract 26 26) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 24 24) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 18 18) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 16 16) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 10 10) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 8 8) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 2 2) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 0 0) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) (bvand Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__ip Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__action)) (not (and (and (<= Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end 31) (>= Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end 32)) (>= Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end 0) (<= Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end 31) (and Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__enable (<= (+ Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_start (* (- 1) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end)) 0) (= (concat #b00000 ((_ extract 26 26) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 24 24) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 18 18) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 16 16) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 10 10) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 8 8) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 2 2) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 0 0) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) (bvand Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__ip Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__action)))))",
                "formula": "(>= Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__length 0) AND (<= Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end 32) AND (>= Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_start Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__length) AND (not (and (not (and Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__enable (<= Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_start 32) (>= Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end 32) (= (concat #b00000 ((_ extract 26 26) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 24 24) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 18 18) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 16 16) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 10 10) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 8 8) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 2 2) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 0 0) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) (bvand Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__ip Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__action)) (not (and (and (<= Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end 31) (>= Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end 32)) (>= Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end 0) (<= Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end 31) (and Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__enable (<= (+ Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_start (* (- 1) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end)) 0) (= (concat #b00000 ((_ extract 26 26) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 24 24) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 18 18) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 16 16) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 10 10) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 8 8) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 2 2) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 0 0) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) (bvand Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__ip Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) Config_s_RouteFilterList_TARGET__Line1__5_5_5_5__action)))))",
                "peer_subcases": [
                  "a:subcase_2c_on_path",
                  "b:subcase_2d_off_path_mono"
                ]
              }
            ]
          },
          "audit": {
            "universal_sound": true,
            "z3_result": "unsat"
          }
        },
        "Config_s_RoutingPolicy_BLOCK_REIMPORT__Seq10__Line1": {
          "target": "Config_s_RoutingPolicy_BLOCK_REIMPORT__Seq10__Line1",
          "owner": "s",
          "level": "line",
          "configs": [
            "Config_s_RoutingPolicy_BLOCK_REIMPORT__Seq10__Line1__match_prefixlist_enable"
          ],
          "display": "Unrestricted",
          "formula": "true",
          "unrestricted": true,
          "availability": "unrestricted",
          "relaxed_vs_stage4": false,
          "strictly_relaxed_vs_stage4": false,
          "stage4_display": "Unrestricted",
          "stage4_formula": "true",
          "roles": [],
          "contention_badges": [],
          "contention_points": [],
          "provenance": {
            "constraint_provenance": [],
            "binding_obligations": []
          },
          "audit": {
            "universal_sound": true,
            "z3_result": "unsat"
          }
        },
        "Config_s_RoutingPolicy_TAG_TO_B__Seq10__Line1": {
          "target": "Config_s_RoutingPolicy_TAG_TO_B__Seq10__Line1",
          "owner": "s",
          "level": "line",
          "configs": [
            "Config_s_RoutingPolicy_TAG_TO_B__Seq10__Line1__match_prefixlist_enable"
          ],
          "display": "Enabled",
          "formula": "Config_s_RoutingPolicy_TAG_TO_B__Seq10__Line1__match_prefixlist_enable",
          "unrestricted": false,
          "availability": "constrained",
          "relaxed_vs_stage4": false,
          "strictly_relaxed_vs_stage4": false,
          "stage4_display": "Enabled",
          "stage4_formula": "Config_s_RoutingPolicy_TAG_TO_B__Seq10__Line1__match_prefixlist_enable",
          "roles": [
            "protect",
            "block"
          ],
          "contention_badges": [
            "Protect at B",
            "Block at D (via B)"
          ],
          "contention_points": [
            {
              "role": "protect",
              "kind": "protect_on_path",
              "badge": "Protect at B",
              "config_owner": "s",
              "verification_device": "b",
              "at_router": "b",
              "via_router": "b",
              "good_path": [
                "x",
                "b",
                "d"
              ],
              "good_path_label": "X → B → D",
              "rival_hops": [],
              "rival_hops_label": "",
              "good_route_attrs": {},
              "good_route_summary": "",
              "rival_route_attrs": {},
              "rival_route_summary": "",
              "branch_name": "b-x",
              "provenance_id": "provenance-v1-d5204473ceef82ea",
              "subcase": "on_path_stage3",
              "method": "on_path_stage3"
            },
            {
              "role": "block",
              "kind": "block_on_path_peer",
              "badge": "Block at D (via B)",
              "config_owner": "s",
              "verification_device": "b",
              "at_router": "d",
              "via_router": "b",
              "good_path": [
                "x",
                "a",
                "d"
              ],
              "good_path_label": "X → A → D",
              "rival_hops": [
                "s",
                "b",
                "d"
              ],
              "rival_hops_label": "S → B → D",
              "good_route_attrs": {
                "prefixLength": "32",
                "localPref": "100",
                "metric": "2",
                "originType": "0",
                "med": "0"
              },
              "good_route_summary": "LP 100 · len 2 · INCOMPLETE",
              "rival_route_attrs": {
                "prefixLength": "32",
                "localPref": "100",
                "metric": "2",
                "originType": "2",
                "med": "0"
              },
              "rival_route_summary": "LP 100 · len 2 · IGP",
              "branch_name": "b-s",
              "provenance_id": "provenance-v1-7031bc90dc6e870f",
              "subcase": "subcase_2c_on_path",
              "method": "ag_general_qe:symbolic-staged-projection"
            },
            {
              "role": "block",
              "kind": "block_on_path_peer",
              "badge": "Block at D (via B)",
              "config_owner": "s",
              "verification_device": "b",
              "at_router": "d",
              "via_router": "b",
              "good_path": [
                "x",
                "a",
                "d"
              ],
              "good_path_label": "X → A → D",
              "rival_hops": [
                "x",
                "b",
                "d"
              ],
              "rival_hops_label": "X → B → D",
              "good_route_attrs": {
                "prefixLength": "32",
                "localPref": "100",
                "metric": "2",
                "originType": "0",
                "med": "0"
              },
              "good_route_summary": "LP 100 · len 2 · INCOMPLETE",
              "rival_route_attrs": {
                "prefixLength": "32",
                "localPref": "100",
                "metric": "1",
                "originType": "0",
                "med": "0"
              },
              "rival_route_summary": "LP 100 · len 1 · INCOMPLETE",
              "branch_name": "b-x",
              "provenance_id": "provenance-v1-d5204473ceef82ea",
              "subcase": "subcase_2c_on_path",
              "method": "ag_general_qe:symbolic-staged-projection"
            }
          ],
          "provenance": {
            "constraint_provenance": [
              {
                "formula": "Config_s_RoutingPolicy_TAG_TO_B__Seq10__Line1__match_prefixlist_enable",
                "scope": "exact_atom",
                "sources": [
                  {
                    "provenance_id": "provenance-v1-d5204473ceef82ea",
                    "tagged_provenance_id": "provenance-v1-d5204473ceef82ea@path_2_d_b_x",
                    "verification_device": "b",
                    "branch_name": "b-x",
                    "role": "protect",
                    "method": "on_path_stage3",
                    "path_id": "path_2_d_b_x"
                  },
                  {
                    "provenance_id": "provenance-v1-7031bc90dc6e870f",
                    "tagged_provenance_id": "provenance-v1-7031bc90dc6e870f@path_3_d_a_x",
                    "verification_device": "b",
                    "branch_name": "b-s",
                    "role": "block",
                    "method": "ag_general_qe:symbolic-staged-projection",
                    "path_id": "path_3_d_a_x"
                  },
                  {
                    "provenance_id": "provenance-v1-d5204473ceef82ea",
                    "tagged_provenance_id": "provenance-v1-d5204473ceef82ea@path_3_d_a_x",
                    "verification_device": "b",
                    "branch_name": "b-x",
                    "role": "block",
                    "method": "ag_general_qe:symbolic-staged-projection",
                    "path_id": "path_3_d_a_x"
                  }
                ]
              }
            ],
            "binding_obligations": [
              {
                "provenance_id": "provenance-v1-d5204473ceef82ea",
                "verification_device": "b",
                "branch_name": "b-x",
                "role": "protect",
                "method": "on_path_stage3",
                "display": "Enabled",
                "formula": "Config_s_RoutingPolicy_TAG_TO_B__Seq10__Line1__match_prefixlist_enable",
                "peer_subcases": []
              },
              {
                "provenance_id": "provenance-v1-7031bc90dc6e870f",
                "verification_device": "b",
                "branch_name": "b-s",
                "role": "block",
                "method": "ag_general_qe:symbolic-staged-projection",
                "display": "Enabled",
                "formula": "Config_s_RoutingPolicy_TAG_TO_B__Seq10__Line1__match_prefixlist_enable",
                "peer_subcases": [
                  "d:subcase_2c_on_path",
                  "s:subcase_2b_import_blocked",
                  "x:subcase_2a_link_down"
                ]
              },
              {
                "provenance_id": "provenance-v1-d5204473ceef82ea",
                "verification_device": "b",
                "branch_name": "b-x",
                "role": "block",
                "method": "ag_general_qe:symbolic-staged-projection",
                "display": "Enabled",
                "formula": "Config_s_RoutingPolicy_TAG_TO_B__Seq10__Line1__match_prefixlist_enable",
                "peer_subcases": [
                  "d:subcase_2c_on_path",
                  "s:subcase_2b_import_blocked",
                  "x:subcase_2b_import_blocked"
                ]
              }
            ]
          },
          "audit": {
            "universal_sound": true,
            "z3_result": "unsat"
          }
        },
        "Config_s_RoutingPolicy_TAG_TO_B__Seq10__Line2": {
          "target": "Config_s_RoutingPolicy_TAG_TO_B__Seq10__Line2",
          "owner": "s",
          "level": "line",
          "configs": [
            "Config_s_RoutingPolicy_TAG_TO_B__Seq10__Line2__add_community_65103_10__community",
            "Config_s_RoutingPolicy_TAG_TO_B__Seq10__Line2__add_community_enable"
          ],
          "display": "Enabled · Includes 65103:10",
          "formula": "Config_s_RoutingPolicy_TAG_TO_B__Seq10__Line2__add_community_enable AND (not (= ((_ extract 0 0) Config_s_RoutingPolicy_TAG_TO_B__Seq10__Line2__add_community_65103_10__community) #b0))",
          "unrestricted": false,
          "availability": "constrained",
          "relaxed_vs_stage4": true,
          "strictly_relaxed_vs_stage4": true,
          "stage4_display": "Enabled · Exact 65103:10",
          "stage4_formula": "Config_s_RoutingPolicy_TAG_TO_B__Seq10__Line2__add_community_enable AND (= Config_s_RoutingPolicy_TAG_TO_B__Seq10__Line2__add_community_65103_10__community #b01)",
          "roles": [
            "protect",
            "block"
          ],
          "contention_badges": [
            "Protect at B",
            "Block at D (via B)"
          ],
          "contention_points": [
            {
              "role": "protect",
              "kind": "protect_on_path",
              "badge": "Protect at B",
              "config_owner": "s",
              "verification_device": "b",
              "at_router": "b",
              "via_router": "b",
              "good_path": [
                "x",
                "b",
                "d"
              ],
              "good_path_label": "X → B → D",
              "rival_hops": [],
              "rival_hops_label": "",
              "good_route_attrs": {},
              "good_route_summary": "",
              "rival_route_attrs": {},
              "rival_route_summary": "",
              "branch_name": "b-x",
              "provenance_id": "provenance-v1-d5204473ceef82ea",
              "subcase": "on_path_stage3",
              "method": "on_path_stage3"
            },
            {
              "role": "block",
              "kind": "block_on_path_peer",
              "badge": "Block at D (via B)",
              "config_owner": "s",
              "verification_device": "b",
              "at_router": "d",
              "via_router": "b",
              "good_path": [
                "x",
                "a",
                "d"
              ],
              "good_path_label": "X → A → D",
              "rival_hops": [
                "s",
                "b",
                "d"
              ],
              "rival_hops_label": "S → B → D",
              "good_route_attrs": {
                "prefixLength": "32",
                "localPref": "100",
                "metric": "2",
                "originType": "0",
                "med": "0"
              },
              "good_route_summary": "LP 100 · len 2 · INCOMPLETE",
              "rival_route_attrs": {
                "prefixLength": "32",
                "localPref": "100",
                "metric": "2",
                "originType": "2",
                "med": "0"
              },
              "rival_route_summary": "LP 100 · len 2 · IGP",
              "branch_name": "b-s",
              "provenance_id": "provenance-v1-7031bc90dc6e870f",
              "subcase": "subcase_2c_on_path",
              "method": "ag_general_qe:symbolic-staged-projection"
            },
            {
              "role": "block",
              "kind": "block_on_path_peer",
              "badge": "Block at D (via B)",
              "config_owner": "s",
              "verification_device": "b",
              "at_router": "d",
              "via_router": "b",
              "good_path": [
                "x",
                "a",
                "d"
              ],
              "good_path_label": "X → A → D",
              "rival_hops": [
                "x",
                "b",
                "d"
              ],
              "rival_hops_label": "X → B → D",
              "good_route_attrs": {
                "prefixLength": "32",
                "localPref": "100",
                "metric": "2",
                "originType": "0",
                "med": "0"
              },
              "good_route_summary": "LP 100 · len 2 · INCOMPLETE",
              "rival_route_attrs": {
                "prefixLength": "32",
                "localPref": "100",
                "metric": "1",
                "originType": "0",
                "med": "0"
              },
              "rival_route_summary": "LP 100 · len 1 · INCOMPLETE",
              "branch_name": "b-x",
              "provenance_id": "provenance-v1-d5204473ceef82ea",
              "subcase": "subcase_2c_on_path",
              "method": "ag_general_qe:symbolic-staged-projection"
            }
          ],
          "provenance": {
            "constraint_provenance": [
              {
                "formula": "Config_s_RoutingPolicy_TAG_TO_B__Seq10__Line2__add_community_enable",
                "scope": "exact_atom",
                "sources": [
                  {
                    "provenance_id": "provenance-v1-d5204473ceef82ea",
                    "tagged_provenance_id": "provenance-v1-d5204473ceef82ea@path_2_d_b_x",
                    "verification_device": "b",
                    "branch_name": "b-x",
                    "role": "protect",
                    "method": "on_path_stage3",
                    "path_id": "path_2_d_b_x"
                  },
                  {
                    "provenance_id": "provenance-v1-7031bc90dc6e870f",
                    "tagged_provenance_id": "provenance-v1-7031bc90dc6e870f@path_3_d_a_x",
                    "verification_device": "b",
                    "branch_name": "b-s",
                    "role": "block",
                    "method": "ag_general_qe:symbolic-staged-projection",
                    "path_id": "path_3_d_a_x"
                  },
                  {
                    "provenance_id": "provenance-v1-d5204473ceef82ea",
                    "tagged_provenance_id": "provenance-v1-d5204473ceef82ea@path_3_d_a_x",
                    "verification_device": "b",
                    "branch_name": "b-x",
                    "role": "block",
                    "method": "ag_general_qe:symbolic-staged-projection",
                    "path_id": "path_3_d_a_x"
                  }
                ]
              },
              {
                "formula": "(not (= ((_ extract 0 0) Config_s_RoutingPolicy_TAG_TO_B__Seq10__Line2__add_community_65103_10__community) #b0))",
                "scope": "exact_atom",
                "sources": [
                  {
                    "provenance_id": "provenance-v1-d5204473ceef82ea",
                    "tagged_provenance_id": "provenance-v1-d5204473ceef82ea@path_2_d_b_x",
                    "verification_device": "b",
                    "branch_name": "b-x",
                    "role": "protect",
                    "method": "on_path_stage3",
                    "path_id": "path_2_d_b_x"
                  },
                  {
                    "provenance_id": "provenance-v1-7031bc90dc6e870f",
                    "tagged_provenance_id": "provenance-v1-7031bc90dc6e870f@path_3_d_a_x",
                    "verification_device": "b",
                    "branch_name": "b-s",
                    "role": "block",
                    "method": "ag_general_qe:symbolic-staged-projection",
                    "path_id": "path_3_d_a_x"
                  },
                  {
                    "provenance_id": "provenance-v1-d5204473ceef82ea",
                    "tagged_provenance_id": "provenance-v1-d5204473ceef82ea@path_3_d_a_x",
                    "verification_device": "b",
                    "branch_name": "b-x",
                    "role": "block",
                    "method": "ag_general_qe:symbolic-staged-projection",
                    "path_id": "path_3_d_a_x"
                  }
                ]
              }
            ],
            "binding_obligations": [
              {
                "provenance_id": "provenance-v1-d5204473ceef82ea",
                "verification_device": "b",
                "branch_name": "b-x",
                "role": "protect",
                "method": "on_path_stage3",
                "display": "Enabled · Includes 65103:10",
                "formula": "Config_s_RoutingPolicy_TAG_TO_B__Seq10__Line2__add_community_enable AND (not (= ((_ extract 0 0) Config_s_RoutingPolicy_TAG_TO_B__Seq10__Line2__add_community_65103_10__community) #b0))",
                "peer_subcases": []
              },
              {
                "provenance_id": "provenance-v1-7031bc90dc6e870f",
                "verification_device": "b",
                "branch_name": "b-s",
                "role": "block",
                "method": "ag_general_qe:symbolic-staged-projection",
                "display": "Enabled · Includes 65103:10",
                "formula": "Config_s_RoutingPolicy_TAG_TO_B__Seq10__Line2__add_community_enable AND (not (= ((_ extract 0 0) Config_s_RoutingPolicy_TAG_TO_B__Seq10__Line2__add_community_65103_10__community) #b0))",
                "peer_subcases": [
                  "d:subcase_2c_on_path",
                  "s:subcase_2b_import_blocked",
                  "x:subcase_2a_link_down"
                ]
              },
              {
                "provenance_id": "provenance-v1-d5204473ceef82ea",
                "verification_device": "b",
                "branch_name": "b-x",
                "role": "block",
                "method": "ag_general_qe:symbolic-staged-projection",
                "display": "Enabled · Includes 65103:10",
                "formula": "Config_s_RoutingPolicy_TAG_TO_B__Seq10__Line2__add_community_enable AND (not (= ((_ extract 0 0) Config_s_RoutingPolicy_TAG_TO_B__Seq10__Line2__add_community_65103_10__community) #b0))",
                "peer_subcases": [
                  "d:subcase_2c_on_path",
                  "s:subcase_2b_import_blocked",
                  "x:subcase_2b_import_blocked"
                ]
              }
            ]
          },
          "audit": {
            "universal_sound": true,
            "z3_result": "unsat"
          }
        }
      }
    },
    "x": {
      "fields": {
        "Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__action": {
          "target": "Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__action",
          "owner": "x",
          "level": "field",
          "configs": [
            "Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__action"
          ],
          "display": "Permit",
          "formula": "Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__action",
          "unrestricted": false,
          "availability": "constrained",
          "relaxed_vs_stage4": false,
          "strictly_relaxed_vs_stage4": false,
          "stage4_display": "Permit",
          "stage4_formula": "Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__action",
          "roles": [
            "protect"
          ],
          "contention_badges": [
            "Protect at D",
            "Protect at B",
            "Protect at A"
          ],
          "contention_points": [
            {
              "role": "protect",
              "kind": "protect_on_path",
              "badge": "Protect at D",
              "config_owner": "x",
              "verification_device": "d",
              "at_router": "d",
              "via_router": "d",
              "good_path": [
                "x",
                "d"
              ],
              "good_path_label": "X → D",
              "rival_hops": [],
              "rival_hops_label": "",
              "good_route_attrs": {},
              "good_route_summary": "",
              "rival_route_attrs": {},
              "rival_route_summary": "",
              "branch_name": "d-x",
              "provenance_id": "provenance-v1-3cdfa181912b14df",
              "subcase": "on_path_stage3",
              "method": "on_path_stage3"
            },
            {
              "role": "protect",
              "kind": "protect_on_path",
              "badge": "Protect at B",
              "config_owner": "x",
              "verification_device": "b",
              "at_router": "b",
              "via_router": "b",
              "good_path": [
                "x",
                "b",
                "d"
              ],
              "good_path_label": "X → B → D",
              "rival_hops": [],
              "rival_hops_label": "",
              "good_route_attrs": {},
              "good_route_summary": "",
              "rival_route_attrs": {},
              "rival_route_summary": "",
              "branch_name": "b-x",
              "provenance_id": "provenance-v1-d5204473ceef82ea",
              "subcase": "on_path_stage3",
              "method": "on_path_stage3"
            },
            {
              "role": "protect",
              "kind": "protect_on_path",
              "badge": "Protect at A",
              "config_owner": "x",
              "verification_device": "a",
              "at_router": "a",
              "via_router": "a",
              "good_path": [
                "x",
                "a",
                "d"
              ],
              "good_path_label": "X → A → D",
              "rival_hops": [],
              "rival_hops_label": "",
              "good_route_attrs": {},
              "good_route_summary": "",
              "rival_route_attrs": {},
              "rival_route_summary": "",
              "branch_name": "a-x",
              "provenance_id": "provenance-v1-06295230fe1abce1",
              "subcase": "on_path_stage3",
              "method": "on_path_stage3"
            }
          ],
          "provenance": {
            "constraint_provenance": [
              {
                "formula": "Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__action",
                "scope": "exact_atom",
                "sources": [
                  {
                    "provenance_id": "provenance-v1-3cdfa181912b14df",
                    "tagged_provenance_id": "provenance-v1-3cdfa181912b14df@path_1_d_x",
                    "verification_device": "d",
                    "branch_name": "d-x",
                    "role": "protect",
                    "method": "on_path_stage3",
                    "path_id": "path_1_d_x"
                  },
                  {
                    "provenance_id": "provenance-v1-d5204473ceef82ea",
                    "tagged_provenance_id": "provenance-v1-d5204473ceef82ea@path_2_d_b_x",
                    "verification_device": "b",
                    "branch_name": "b-x",
                    "role": "protect",
                    "method": "on_path_stage3",
                    "path_id": "path_2_d_b_x"
                  },
                  {
                    "provenance_id": "provenance-v1-06295230fe1abce1",
                    "tagged_provenance_id": "provenance-v1-06295230fe1abce1@path_3_d_a_x",
                    "verification_device": "a",
                    "branch_name": "a-x",
                    "role": "protect",
                    "method": "on_path_stage3",
                    "path_id": "path_3_d_a_x"
                  }
                ]
              }
            ],
            "binding_obligations": [
              {
                "provenance_id": "provenance-v1-3cdfa181912b14df",
                "verification_device": "d",
                "branch_name": "d-x",
                "role": "protect",
                "method": "on_path_stage3",
                "display": "Permit",
                "formula": "Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__action",
                "peer_subcases": []
              },
              {
                "provenance_id": "provenance-v1-d5204473ceef82ea",
                "verification_device": "b",
                "branch_name": "b-x",
                "role": "protect",
                "method": "on_path_stage3",
                "display": "Permit",
                "formula": "Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__action",
                "peer_subcases": []
              },
              {
                "provenance_id": "provenance-v1-06295230fe1abce1",
                "verification_device": "a",
                "branch_name": "a-x",
                "role": "protect",
                "method": "on_path_stage3",
                "display": "Permit",
                "formula": "Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__action",
                "peer_subcases": []
              }
            ]
          },
          "audit": {
            "universal_sound": true,
            "z3_result": "unsat"
          }
        },
        "Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__enable": {
          "target": "Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__enable",
          "owner": "x",
          "level": "field",
          "configs": [
            "Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__enable"
          ],
          "display": "Enabled",
          "formula": "Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__enable",
          "unrestricted": false,
          "availability": "constrained",
          "relaxed_vs_stage4": false,
          "strictly_relaxed_vs_stage4": false,
          "stage4_display": "Enabled",
          "stage4_formula": "Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__enable",
          "roles": [
            "protect"
          ],
          "contention_badges": [
            "Protect at D",
            "Protect at B",
            "Protect at A"
          ],
          "contention_points": [
            {
              "role": "protect",
              "kind": "protect_on_path",
              "badge": "Protect at D",
              "config_owner": "x",
              "verification_device": "d",
              "at_router": "d",
              "via_router": "d",
              "good_path": [
                "x",
                "d"
              ],
              "good_path_label": "X → D",
              "rival_hops": [],
              "rival_hops_label": "",
              "good_route_attrs": {},
              "good_route_summary": "",
              "rival_route_attrs": {},
              "rival_route_summary": "",
              "branch_name": "d-x",
              "provenance_id": "provenance-v1-3cdfa181912b14df",
              "subcase": "on_path_stage3",
              "method": "on_path_stage3"
            },
            {
              "role": "protect",
              "kind": "protect_on_path",
              "badge": "Protect at B",
              "config_owner": "x",
              "verification_device": "b",
              "at_router": "b",
              "via_router": "b",
              "good_path": [
                "x",
                "b",
                "d"
              ],
              "good_path_label": "X → B → D",
              "rival_hops": [],
              "rival_hops_label": "",
              "good_route_attrs": {},
              "good_route_summary": "",
              "rival_route_attrs": {},
              "rival_route_summary": "",
              "branch_name": "b-x",
              "provenance_id": "provenance-v1-d5204473ceef82ea",
              "subcase": "on_path_stage3",
              "method": "on_path_stage3"
            },
            {
              "role": "protect",
              "kind": "protect_on_path",
              "badge": "Protect at A",
              "config_owner": "x",
              "verification_device": "a",
              "at_router": "a",
              "via_router": "a",
              "good_path": [
                "x",
                "a",
                "d"
              ],
              "good_path_label": "X → A → D",
              "rival_hops": [],
              "rival_hops_label": "",
              "good_route_attrs": {},
              "good_route_summary": "",
              "rival_route_attrs": {},
              "rival_route_summary": "",
              "branch_name": "a-x",
              "provenance_id": "provenance-v1-06295230fe1abce1",
              "subcase": "on_path_stage3",
              "method": "on_path_stage3"
            }
          ],
          "provenance": {
            "constraint_provenance": [
              {
                "formula": "Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__enable",
                "scope": "exact_atom",
                "sources": [
                  {
                    "provenance_id": "provenance-v1-3cdfa181912b14df",
                    "tagged_provenance_id": "provenance-v1-3cdfa181912b14df@path_1_d_x",
                    "verification_device": "d",
                    "branch_name": "d-x",
                    "role": "protect",
                    "method": "on_path_stage3",
                    "path_id": "path_1_d_x"
                  },
                  {
                    "provenance_id": "provenance-v1-d5204473ceef82ea",
                    "tagged_provenance_id": "provenance-v1-d5204473ceef82ea@path_2_d_b_x",
                    "verification_device": "b",
                    "branch_name": "b-x",
                    "role": "protect",
                    "method": "on_path_stage3",
                    "path_id": "path_2_d_b_x"
                  },
                  {
                    "provenance_id": "provenance-v1-06295230fe1abce1",
                    "tagged_provenance_id": "provenance-v1-06295230fe1abce1@path_3_d_a_x",
                    "verification_device": "a",
                    "branch_name": "a-x",
                    "role": "protect",
                    "method": "on_path_stage3",
                    "path_id": "path_3_d_a_x"
                  }
                ]
              }
            ],
            "binding_obligations": [
              {
                "provenance_id": "provenance-v1-3cdfa181912b14df",
                "verification_device": "d",
                "branch_name": "d-x",
                "role": "protect",
                "method": "on_path_stage3",
                "display": "Enabled",
                "formula": "Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__enable",
                "peer_subcases": []
              },
              {
                "provenance_id": "provenance-v1-d5204473ceef82ea",
                "verification_device": "b",
                "branch_name": "b-x",
                "role": "protect",
                "method": "on_path_stage3",
                "display": "Enabled",
                "formula": "Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__enable",
                "peer_subcases": []
              },
              {
                "provenance_id": "provenance-v1-06295230fe1abce1",
                "verification_device": "a",
                "branch_name": "a-x",
                "role": "protect",
                "method": "on_path_stage3",
                "display": "Enabled",
                "formula": "Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__enable",
                "peer_subcases": []
              }
            ]
          },
          "audit": {
            "universal_sound": true,
            "z3_result": "unsat"
          }
        },
        "Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__ip": {
          "target": "Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__ip",
          "owner": "x",
          "level": "field",
          "configs": [
            "Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__ip",
            "Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask"
          ],
          "display": "(= (concat #b00000 ((_ extract 26 26) Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 24 24) Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 18 18) Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 16 16) Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 10 10) Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 8 8) Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 2 2) Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 0 0) Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) (bvnot (bvor (bvnot Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__ip) (bvnot Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask))))",
          "formula": "(= (concat #b00000 ((_ extract 26 26) Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 24 24) Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 18 18) Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 16 16) Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 10 10) Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 8 8) Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 2 2) Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 0 0) Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) (bvnot (bvor (bvnot Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__ip) (bvnot Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask))))",
          "unrestricted": false,
          "availability": "constrained",
          "relaxed_vs_stage4": false,
          "strictly_relaxed_vs_stage4": false,
          "stage4_display": "(= (concat #b00000 ((_ extract 26 26) Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 24 24) Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 18 18) Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 16 16) Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 10 10) Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 8 8) Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 2 2) Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 0 0) Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) (bvnot (bvor (bvnot Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__ip) (bvnot Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask))))",
          "stage4_formula": "(= (concat #b00000 ((_ extract 26 26) Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 24 24) Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 18 18) Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 16 16) Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 10 10) Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 8 8) Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 2 2) Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 0 0) Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) (bvnot (bvor (bvnot Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__ip) (bvnot Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask))))",
          "roles": [
            "protect"
          ],
          "contention_badges": [
            "Protect at D",
            "Protect at B",
            "Protect at A"
          ],
          "contention_points": [
            {
              "role": "protect",
              "kind": "protect_on_path",
              "badge": "Protect at D",
              "config_owner": "x",
              "verification_device": "d",
              "at_router": "d",
              "via_router": "d",
              "good_path": [
                "x",
                "d"
              ],
              "good_path_label": "X → D",
              "rival_hops": [],
              "rival_hops_label": "",
              "good_route_attrs": {},
              "good_route_summary": "",
              "rival_route_attrs": {},
              "rival_route_summary": "",
              "branch_name": "d-x",
              "provenance_id": "provenance-v1-3cdfa181912b14df",
              "subcase": "on_path_stage3",
              "method": "on_path_stage3"
            },
            {
              "role": "protect",
              "kind": "protect_on_path",
              "badge": "Protect at B",
              "config_owner": "x",
              "verification_device": "b",
              "at_router": "b",
              "via_router": "b",
              "good_path": [
                "x",
                "b",
                "d"
              ],
              "good_path_label": "X → B → D",
              "rival_hops": [],
              "rival_hops_label": "",
              "good_route_attrs": {},
              "good_route_summary": "",
              "rival_route_attrs": {},
              "rival_route_summary": "",
              "branch_name": "b-x",
              "provenance_id": "provenance-v1-d5204473ceef82ea",
              "subcase": "on_path_stage3",
              "method": "on_path_stage3"
            },
            {
              "role": "protect",
              "kind": "protect_on_path",
              "badge": "Protect at A",
              "config_owner": "x",
              "verification_device": "a",
              "at_router": "a",
              "via_router": "a",
              "good_path": [
                "x",
                "a",
                "d"
              ],
              "good_path_label": "X → A → D",
              "rival_hops": [],
              "rival_hops_label": "",
              "good_route_attrs": {},
              "good_route_summary": "",
              "rival_route_attrs": {},
              "rival_route_summary": "",
              "branch_name": "a-x",
              "provenance_id": "provenance-v1-06295230fe1abce1",
              "subcase": "on_path_stage3",
              "method": "on_path_stage3"
            }
          ],
          "provenance": {
            "constraint_provenance": [
              {
                "formula": "(= (concat #b00000 ((_ extract 26 26) Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 24 24) Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 18 18) Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 16 16) Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 10 10) Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 8 8) Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 2 2) Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 0 0) Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) (bvnot (bvor (bvnot Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__ip) (bvnot Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask))))",
                "scope": "exact_atom",
                "sources": [
                  {
                    "provenance_id": "provenance-v1-3cdfa181912b14df",
                    "tagged_provenance_id": "provenance-v1-3cdfa181912b14df@path_1_d_x",
                    "verification_device": "d",
                    "branch_name": "d-x",
                    "role": "protect",
                    "method": "on_path_stage3",
                    "path_id": "path_1_d_x"
                  },
                  {
                    "provenance_id": "provenance-v1-d5204473ceef82ea",
                    "tagged_provenance_id": "provenance-v1-d5204473ceef82ea@path_2_d_b_x",
                    "verification_device": "b",
                    "branch_name": "b-x",
                    "role": "protect",
                    "method": "on_path_stage3",
                    "path_id": "path_2_d_b_x"
                  },
                  {
                    "provenance_id": "provenance-v1-06295230fe1abce1",
                    "tagged_provenance_id": "provenance-v1-06295230fe1abce1@path_3_d_a_x",
                    "verification_device": "a",
                    "branch_name": "a-x",
                    "role": "protect",
                    "method": "on_path_stage3",
                    "path_id": "path_3_d_a_x"
                  }
                ]
              }
            ],
            "binding_obligations": [
              {
                "provenance_id": "provenance-v1-3cdfa181912b14df",
                "verification_device": "d",
                "branch_name": "d-x",
                "role": "protect",
                "method": "on_path_stage3",
                "display": "(= (concat #b00000 ((_ extract 26 26) Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 24 24) Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 18 18) Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 16 16) Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 10 10) Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 8 8) Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 2 2) Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 0 0) Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) (bvand Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__ip Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask))",
                "formula": "(= (concat #b00000 ((_ extract 26 26) Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 24 24) Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 18 18) Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 16 16) Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 10 10) Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 8 8) Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 2 2) Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 0 0) Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) (bvand Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__ip Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask))",
                "peer_subcases": []
              },
              {
                "provenance_id": "provenance-v1-d5204473ceef82ea",
                "verification_device": "b",
                "branch_name": "b-x",
                "role": "protect",
                "method": "on_path_stage3",
                "display": "(= (concat #b00000 ((_ extract 26 26) Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 24 24) Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 18 18) Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 16 16) Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 10 10) Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 8 8) Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 2 2) Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 0 0) Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) (bvand Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__ip Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask))",
                "formula": "(= (concat #b00000 ((_ extract 26 26) Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 24 24) Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 18 18) Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 16 16) Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 10 10) Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 8 8) Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 2 2) Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 0 0) Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) (bvand Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__ip Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask))",
                "peer_subcases": []
              },
              {
                "provenance_id": "provenance-v1-06295230fe1abce1",
                "verification_device": "a",
                "branch_name": "a-x",
                "role": "protect",
                "method": "on_path_stage3",
                "display": "(= (concat #b00000 ((_ extract 26 26) Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 24 24) Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 18 18) Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 16 16) Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 10 10) Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 8 8) Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 2 2) Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 0 0) Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) (bvand Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__ip Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask))",
                "formula": "(= (concat #b00000 ((_ extract 26 26) Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 24 24) Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 18 18) Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 16 16) Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 10 10) Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 8 8) Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 2 2) Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 0 0) Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) (bvand Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__ip Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask))",
                "peer_subcases": []
              }
            ]
          },
          "audit": {
            "universal_sound": true,
            "z3_result": "unsat"
          }
        },
        "Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__length": {
          "target": "Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__length",
          "owner": "x",
          "level": "field",
          "configs": [
            "Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__length"
          ],
          "display": "0 – 32",
          "formula": "(>= Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__length 0) AND (<= Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__length 32)",
          "unrestricted": false,
          "availability": "constrained",
          "relaxed_vs_stage4": false,
          "strictly_relaxed_vs_stage4": false,
          "stage4_display": "0 – 32",
          "stage4_formula": "(>= Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__length 0) AND (<= Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__length 32)",
          "roles": [],
          "contention_badges": [],
          "contention_points": [],
          "provenance": {
            "constraint_provenance": [],
            "binding_obligations": []
          },
          "audit": {
            "universal_sound": true,
            "z3_result": "unsat"
          }
        },
        "Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end": {
          "target": "Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end",
          "owner": "x",
          "level": "field",
          "configs": [
            "Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end"
          ],
          "display": "= 32",
          "formula": "(= Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end 32)",
          "unrestricted": false,
          "availability": "constrained",
          "relaxed_vs_stage4": false,
          "strictly_relaxed_vs_stage4": false,
          "stage4_display": "= 32",
          "stage4_formula": "(= Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end 32)",
          "roles": [],
          "contention_badges": [],
          "contention_points": [],
          "provenance": {
            "constraint_provenance": [],
            "binding_obligations": []
          },
          "audit": {
            "universal_sound": true,
            "z3_result": "unsat"
          }
        },
        "Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_start": {
          "target": "Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_start",
          "owner": "x",
          "level": "field",
          "configs": [
            "Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_start"
          ],
          "display": "= 32",
          "formula": "(= Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_start 32)",
          "unrestricted": false,
          "availability": "constrained",
          "relaxed_vs_stage4": false,
          "strictly_relaxed_vs_stage4": false,
          "stage4_display": "= 32",
          "stage4_formula": "(= Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_start 32)",
          "roles": [],
          "contention_badges": [],
          "contention_points": [],
          "provenance": {
            "constraint_provenance": [],
            "binding_obligations": []
          },
          "audit": {
            "universal_sound": true,
            "z3_result": "unsat"
          }
        },
        "Config_x_RoutingPolicy_BLOCK_REIMPORT__Seq10__Line1__match_prefixlist_enable": {
          "target": "Config_x_RoutingPolicy_BLOCK_REIMPORT__Seq10__Line1__match_prefixlist_enable",
          "owner": "x",
          "level": "field",
          "configs": [
            "Config_x_RoutingPolicy_BLOCK_REIMPORT__Seq10__Line1__match_prefixlist_enable"
          ],
          "display": "Unrestricted",
          "formula": "true",
          "unrestricted": true,
          "availability": "unrestricted",
          "relaxed_vs_stage4": false,
          "strictly_relaxed_vs_stage4": false,
          "stage4_display": "Unrestricted",
          "stage4_formula": "true",
          "roles": [],
          "contention_badges": [],
          "contention_points": [],
          "provenance": {
            "constraint_provenance": [],
            "binding_obligations": []
          },
          "audit": {
            "universal_sound": true,
            "z3_result": "unsat"
          }
        },
        "Config_x_RoutingPolicy_ORIGINATE__Seq10__Line1__match_prefixlist_enable": {
          "target": "Config_x_RoutingPolicy_ORIGINATE__Seq10__Line1__match_prefixlist_enable",
          "owner": "x",
          "level": "field",
          "configs": [
            "Config_x_RoutingPolicy_ORIGINATE__Seq10__Line1__match_prefixlist_enable"
          ],
          "display": "Enabled",
          "formula": "Config_x_RoutingPolicy_ORIGINATE__Seq10__Line1__match_prefixlist_enable",
          "unrestricted": false,
          "availability": "constrained",
          "relaxed_vs_stage4": false,
          "strictly_relaxed_vs_stage4": false,
          "stage4_display": "Enabled",
          "stage4_formula": "Config_x_RoutingPolicy_ORIGINATE__Seq10__Line1__match_prefixlist_enable",
          "roles": [
            "protect"
          ],
          "contention_badges": [
            "Protect at D",
            "Protect at B",
            "Protect at A"
          ],
          "contention_points": [
            {
              "role": "protect",
              "kind": "protect_on_path",
              "badge": "Protect at D",
              "config_owner": "x",
              "verification_device": "d",
              "at_router": "d",
              "via_router": "d",
              "good_path": [
                "x",
                "d"
              ],
              "good_path_label": "X → D",
              "rival_hops": [],
              "rival_hops_label": "",
              "good_route_attrs": {},
              "good_route_summary": "",
              "rival_route_attrs": {},
              "rival_route_summary": "",
              "branch_name": "d-x",
              "provenance_id": "provenance-v1-3cdfa181912b14df",
              "subcase": "on_path_stage3",
              "method": "on_path_stage3"
            },
            {
              "role": "protect",
              "kind": "protect_on_path",
              "badge": "Protect at B",
              "config_owner": "x",
              "verification_device": "b",
              "at_router": "b",
              "via_router": "b",
              "good_path": [
                "x",
                "b",
                "d"
              ],
              "good_path_label": "X → B → D",
              "rival_hops": [],
              "rival_hops_label": "",
              "good_route_attrs": {},
              "good_route_summary": "",
              "rival_route_attrs": {},
              "rival_route_summary": "",
              "branch_name": "b-x",
              "provenance_id": "provenance-v1-d5204473ceef82ea",
              "subcase": "on_path_stage3",
              "method": "on_path_stage3"
            },
            {
              "role": "protect",
              "kind": "protect_on_path",
              "badge": "Protect at A",
              "config_owner": "x",
              "verification_device": "a",
              "at_router": "a",
              "via_router": "a",
              "good_path": [
                "x",
                "a",
                "d"
              ],
              "good_path_label": "X → A → D",
              "rival_hops": [],
              "rival_hops_label": "",
              "good_route_attrs": {},
              "good_route_summary": "",
              "rival_route_attrs": {},
              "rival_route_summary": "",
              "branch_name": "a-x",
              "provenance_id": "provenance-v1-06295230fe1abce1",
              "subcase": "on_path_stage3",
              "method": "on_path_stage3"
            }
          ],
          "provenance": {
            "constraint_provenance": [
              {
                "formula": "Config_x_RoutingPolicy_ORIGINATE__Seq10__Line1__match_prefixlist_enable",
                "scope": "exact_atom",
                "sources": [
                  {
                    "provenance_id": "provenance-v1-3cdfa181912b14df",
                    "tagged_provenance_id": "provenance-v1-3cdfa181912b14df@path_1_d_x",
                    "verification_device": "d",
                    "branch_name": "d-x",
                    "role": "protect",
                    "method": "on_path_stage3",
                    "path_id": "path_1_d_x"
                  },
                  {
                    "provenance_id": "provenance-v1-d5204473ceef82ea",
                    "tagged_provenance_id": "provenance-v1-d5204473ceef82ea@path_2_d_b_x",
                    "verification_device": "b",
                    "branch_name": "b-x",
                    "role": "protect",
                    "method": "on_path_stage3",
                    "path_id": "path_2_d_b_x"
                  },
                  {
                    "provenance_id": "provenance-v1-06295230fe1abce1",
                    "tagged_provenance_id": "provenance-v1-06295230fe1abce1@path_3_d_a_x",
                    "verification_device": "a",
                    "branch_name": "a-x",
                    "role": "protect",
                    "method": "on_path_stage3",
                    "path_id": "path_3_d_a_x"
                  }
                ]
              }
            ],
            "binding_obligations": [
              {
                "provenance_id": "provenance-v1-3cdfa181912b14df",
                "verification_device": "d",
                "branch_name": "d-x",
                "role": "protect",
                "method": "on_path_stage3",
                "display": "Enabled",
                "formula": "Config_x_RoutingPolicy_ORIGINATE__Seq10__Line1__match_prefixlist_enable",
                "peer_subcases": []
              },
              {
                "provenance_id": "provenance-v1-d5204473ceef82ea",
                "verification_device": "b",
                "branch_name": "b-x",
                "role": "protect",
                "method": "on_path_stage3",
                "display": "Enabled",
                "formula": "Config_x_RoutingPolicy_ORIGINATE__Seq10__Line1__match_prefixlist_enable",
                "peer_subcases": []
              },
              {
                "provenance_id": "provenance-v1-06295230fe1abce1",
                "verification_device": "a",
                "branch_name": "a-x",
                "role": "protect",
                "method": "on_path_stage3",
                "display": "Enabled",
                "formula": "Config_x_RoutingPolicy_ORIGINATE__Seq10__Line1__match_prefixlist_enable",
                "peer_subcases": []
              }
            ]
          },
          "audit": {
            "universal_sound": true,
            "z3_result": "unsat"
          }
        }
      },
      "lines": {
        "Config_x_RouteFilterList_TARGET__Line1": {
          "target": "Config_x_RouteFilterList_TARGET__Line1",
          "owner": "x",
          "level": "line",
          "configs": [
            "Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__action",
            "Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__enable",
            "Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__ip",
            "Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__length",
            "Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask",
            "Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end",
            "Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_start"
          ],
          "display": "Permit · Enabled · = 32 · (>= Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_start Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__length) · (= (concat #b00000 ((_ extract 26 26) Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 24 24) Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 18 18) Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 16 16) Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 10 10) Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 8 8) Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 2 2) Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 0 0) Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) (bvnot (bvor (bvnot Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__ip) (bvnot Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask))))",
          "formula": "(>= Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__length 0) AND (<= Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_start 32) AND (>= Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_start Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__length) AND (= (concat #b00000 ((_ extract 26 26) Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 24 24) Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 18 18) Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 16 16) Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 10 10) Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 8 8) Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 2 2) Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 0 0) Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) (bvnot (bvor (bvnot Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__ip) (bvnot Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask)))) AND Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__action AND Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__enable AND (= Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end 32)",
          "unrestricted": false,
          "availability": "constrained",
          "relaxed_vs_stage4": false,
          "strictly_relaxed_vs_stage4": false,
          "stage4_display": "Permit · Enabled · = 32 · (>= Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_start Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__length) · (= (concat #b00000 ((_ extract 26 26) Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 24 24) Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 18 18) Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 16 16) Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 10 10) Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 8 8) Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 2 2) Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 0 0) Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) (bvnot (bvor (bvnot Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__ip) (bvnot Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask))))",
          "stage4_formula": "(>= Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__length 0) AND (<= Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_start 32) AND (>= Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_start Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__length) AND (= (concat #b00000 ((_ extract 26 26) Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 24 24) Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 18 18) Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 16 16) Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 10 10) Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 8 8) Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 2 2) Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 0 0) Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) (bvnot (bvor (bvnot Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__ip) (bvnot Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask)))) AND Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__action AND Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__enable AND (= Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end 32)",
          "roles": [
            "protect"
          ],
          "contention_badges": [
            "Protect at D",
            "Protect at B",
            "Protect at A"
          ],
          "contention_points": [
            {
              "role": "protect",
              "kind": "protect_on_path",
              "badge": "Protect at D",
              "config_owner": "x",
              "verification_device": "d",
              "at_router": "d",
              "via_router": "d",
              "good_path": [
                "x",
                "d"
              ],
              "good_path_label": "X → D",
              "rival_hops": [],
              "rival_hops_label": "",
              "good_route_attrs": {},
              "good_route_summary": "",
              "rival_route_attrs": {},
              "rival_route_summary": "",
              "branch_name": "d-x",
              "provenance_id": "provenance-v1-3cdfa181912b14df",
              "subcase": "on_path_stage3",
              "method": "on_path_stage3"
            },
            {
              "role": "protect",
              "kind": "protect_on_path",
              "badge": "Protect at B",
              "config_owner": "x",
              "verification_device": "b",
              "at_router": "b",
              "via_router": "b",
              "good_path": [
                "x",
                "b",
                "d"
              ],
              "good_path_label": "X → B → D",
              "rival_hops": [],
              "rival_hops_label": "",
              "good_route_attrs": {},
              "good_route_summary": "",
              "rival_route_attrs": {},
              "rival_route_summary": "",
              "branch_name": "b-x",
              "provenance_id": "provenance-v1-d5204473ceef82ea",
              "subcase": "on_path_stage3",
              "method": "on_path_stage3"
            },
            {
              "role": "protect",
              "kind": "protect_on_path",
              "badge": "Protect at A",
              "config_owner": "x",
              "verification_device": "a",
              "at_router": "a",
              "via_router": "a",
              "good_path": [
                "x",
                "a",
                "d"
              ],
              "good_path_label": "X → A → D",
              "rival_hops": [],
              "rival_hops_label": "",
              "good_route_attrs": {},
              "good_route_summary": "",
              "rival_route_attrs": {},
              "rival_route_summary": "",
              "branch_name": "a-x",
              "provenance_id": "provenance-v1-06295230fe1abce1",
              "subcase": "on_path_stage3",
              "method": "on_path_stage3"
            }
          ],
          "provenance": {
            "constraint_provenance": [
              {
                "formula": "(>= Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__length 0)",
                "scope": "exact_atom",
                "sources": [
                  {
                    "provenance_id": "provenance-v1-3cdfa181912b14df",
                    "tagged_provenance_id": "provenance-v1-3cdfa181912b14df@path_1_d_x",
                    "verification_device": "d",
                    "branch_name": "d-x",
                    "role": "protect",
                    "method": "on_path_stage3",
                    "path_id": "path_1_d_x"
                  },
                  {
                    "provenance_id": "provenance-v1-d5204473ceef82ea",
                    "tagged_provenance_id": "provenance-v1-d5204473ceef82ea@path_2_d_b_x",
                    "verification_device": "b",
                    "branch_name": "b-x",
                    "role": "protect",
                    "method": "on_path_stage3",
                    "path_id": "path_2_d_b_x"
                  },
                  {
                    "provenance_id": "provenance-v1-06295230fe1abce1",
                    "tagged_provenance_id": "provenance-v1-06295230fe1abce1@path_3_d_a_x",
                    "verification_device": "a",
                    "branch_name": "a-x",
                    "role": "protect",
                    "method": "on_path_stage3",
                    "path_id": "path_3_d_a_x"
                  }
                ]
              },
              {
                "formula": "(<= Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_start 32)",
                "scope": "exact_atom",
                "sources": [
                  {
                    "provenance_id": "provenance-v1-3cdfa181912b14df",
                    "tagged_provenance_id": "provenance-v1-3cdfa181912b14df@path_1_d_x",
                    "verification_device": "d",
                    "branch_name": "d-x",
                    "role": "protect",
                    "method": "on_path_stage3",
                    "path_id": "path_1_d_x"
                  },
                  {
                    "provenance_id": "provenance-v1-d5204473ceef82ea",
                    "tagged_provenance_id": "provenance-v1-d5204473ceef82ea@path_2_d_b_x",
                    "verification_device": "b",
                    "branch_name": "b-x",
                    "role": "protect",
                    "method": "on_path_stage3",
                    "path_id": "path_2_d_b_x"
                  },
                  {
                    "provenance_id": "provenance-v1-06295230fe1abce1",
                    "tagged_provenance_id": "provenance-v1-06295230fe1abce1@path_3_d_a_x",
                    "verification_device": "a",
                    "branch_name": "a-x",
                    "role": "protect",
                    "method": "on_path_stage3",
                    "path_id": "path_3_d_a_x"
                  }
                ]
              },
              {
                "formula": "(>= Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_start Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__length)",
                "scope": "exact_atom",
                "sources": [
                  {
                    "provenance_id": "provenance-v1-3cdfa181912b14df",
                    "tagged_provenance_id": "provenance-v1-3cdfa181912b14df@path_1_d_x",
                    "verification_device": "d",
                    "branch_name": "d-x",
                    "role": "protect",
                    "method": "on_path_stage3",
                    "path_id": "path_1_d_x"
                  },
                  {
                    "provenance_id": "provenance-v1-d5204473ceef82ea",
                    "tagged_provenance_id": "provenance-v1-d5204473ceef82ea@path_2_d_b_x",
                    "verification_device": "b",
                    "branch_name": "b-x",
                    "role": "protect",
                    "method": "on_path_stage3",
                    "path_id": "path_2_d_b_x"
                  },
                  {
                    "provenance_id": "provenance-v1-06295230fe1abce1",
                    "tagged_provenance_id": "provenance-v1-06295230fe1abce1@path_3_d_a_x",
                    "verification_device": "a",
                    "branch_name": "a-x",
                    "role": "protect",
                    "method": "on_path_stage3",
                    "path_id": "path_3_d_a_x"
                  }
                ]
              },
              {
                "formula": "(= (concat #b00000 ((_ extract 26 26) Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 24 24) Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 18 18) Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 16 16) Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 10 10) Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 8 8) Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 2 2) Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 0 0) Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) (bvnot (bvor (bvnot Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__ip) (bvnot Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask))))",
                "scope": "exact_atom",
                "sources": [
                  {
                    "provenance_id": "provenance-v1-3cdfa181912b14df",
                    "tagged_provenance_id": "provenance-v1-3cdfa181912b14df@path_1_d_x",
                    "verification_device": "d",
                    "branch_name": "d-x",
                    "role": "protect",
                    "method": "on_path_stage3",
                    "path_id": "path_1_d_x"
                  },
                  {
                    "provenance_id": "provenance-v1-d5204473ceef82ea",
                    "tagged_provenance_id": "provenance-v1-d5204473ceef82ea@path_2_d_b_x",
                    "verification_device": "b",
                    "branch_name": "b-x",
                    "role": "protect",
                    "method": "on_path_stage3",
                    "path_id": "path_2_d_b_x"
                  },
                  {
                    "provenance_id": "provenance-v1-06295230fe1abce1",
                    "tagged_provenance_id": "provenance-v1-06295230fe1abce1@path_3_d_a_x",
                    "verification_device": "a",
                    "branch_name": "a-x",
                    "role": "protect",
                    "method": "on_path_stage3",
                    "path_id": "path_3_d_a_x"
                  }
                ]
              },
              {
                "formula": "Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__action",
                "scope": "exact_atom",
                "sources": [
                  {
                    "provenance_id": "provenance-v1-3cdfa181912b14df",
                    "tagged_provenance_id": "provenance-v1-3cdfa181912b14df@path_1_d_x",
                    "verification_device": "d",
                    "branch_name": "d-x",
                    "role": "protect",
                    "method": "on_path_stage3",
                    "path_id": "path_1_d_x"
                  },
                  {
                    "provenance_id": "provenance-v1-d5204473ceef82ea",
                    "tagged_provenance_id": "provenance-v1-d5204473ceef82ea@path_2_d_b_x",
                    "verification_device": "b",
                    "branch_name": "b-x",
                    "role": "protect",
                    "method": "on_path_stage3",
                    "path_id": "path_2_d_b_x"
                  },
                  {
                    "provenance_id": "provenance-v1-06295230fe1abce1",
                    "tagged_provenance_id": "provenance-v1-06295230fe1abce1@path_3_d_a_x",
                    "verification_device": "a",
                    "branch_name": "a-x",
                    "role": "protect",
                    "method": "on_path_stage3",
                    "path_id": "path_3_d_a_x"
                  }
                ]
              },
              {
                "formula": "Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__enable",
                "scope": "exact_atom",
                "sources": [
                  {
                    "provenance_id": "provenance-v1-3cdfa181912b14df",
                    "tagged_provenance_id": "provenance-v1-3cdfa181912b14df@path_1_d_x",
                    "verification_device": "d",
                    "branch_name": "d-x",
                    "role": "protect",
                    "method": "on_path_stage3",
                    "path_id": "path_1_d_x"
                  },
                  {
                    "provenance_id": "provenance-v1-d5204473ceef82ea",
                    "tagged_provenance_id": "provenance-v1-d5204473ceef82ea@path_2_d_b_x",
                    "verification_device": "b",
                    "branch_name": "b-x",
                    "role": "protect",
                    "method": "on_path_stage3",
                    "path_id": "path_2_d_b_x"
                  },
                  {
                    "provenance_id": "provenance-v1-06295230fe1abce1",
                    "tagged_provenance_id": "provenance-v1-06295230fe1abce1@path_3_d_a_x",
                    "verification_device": "a",
                    "branch_name": "a-x",
                    "role": "protect",
                    "method": "on_path_stage3",
                    "path_id": "path_3_d_a_x"
                  }
                ]
              },
              {
                "formula": "(= Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end 32)",
                "scope": "exact_atom",
                "sources": [
                  {
                    "provenance_id": "provenance-v1-3cdfa181912b14df",
                    "tagged_provenance_id": "provenance-v1-3cdfa181912b14df@path_1_d_x",
                    "verification_device": "d",
                    "branch_name": "d-x",
                    "role": "protect",
                    "method": "on_path_stage3",
                    "path_id": "path_1_d_x"
                  },
                  {
                    "provenance_id": "provenance-v1-d5204473ceef82ea",
                    "tagged_provenance_id": "provenance-v1-d5204473ceef82ea@path_2_d_b_x",
                    "verification_device": "b",
                    "branch_name": "b-x",
                    "role": "protect",
                    "method": "on_path_stage3",
                    "path_id": "path_2_d_b_x"
                  },
                  {
                    "provenance_id": "provenance-v1-06295230fe1abce1",
                    "tagged_provenance_id": "provenance-v1-06295230fe1abce1@path_3_d_a_x",
                    "verification_device": "a",
                    "branch_name": "a-x",
                    "role": "protect",
                    "method": "on_path_stage3",
                    "path_id": "path_3_d_a_x"
                  }
                ]
              }
            ],
            "binding_obligations": [
              {
                "provenance_id": "provenance-v1-3cdfa181912b14df",
                "verification_device": "d",
                "branch_name": "d-x",
                "role": "protect",
                "method": "on_path_stage3",
                "display": "Permit · Enabled · = 32 · (>= Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_start Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__length) · (= (concat #b00000 ((_ extract 26 26) Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 24 24) Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 18 18) Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 16 16) Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 10 10) Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 8 8) Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 2 2) Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 0 0) Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) (bvand Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__ip Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask))",
                "formula": "(>= Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__length 0) AND (<= Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_start 32) AND (>= Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_start Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__length) AND (= (concat #b00000 ((_ extract 26 26) Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 24 24) Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 18 18) Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 16 16) Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 10 10) Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 8 8) Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 2 2) Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 0 0) Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) (bvand Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__ip Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) AND (= Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__action true) AND (= Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__enable true) AND (= Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end 32)",
                "peer_subcases": []
              },
              {
                "provenance_id": "provenance-v1-d5204473ceef82ea",
                "verification_device": "b",
                "branch_name": "b-x",
                "role": "protect",
                "method": "on_path_stage3",
                "display": "Permit · Enabled · = 32 · (>= Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_start Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__length) · (= (concat #b00000 ((_ extract 26 26) Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 24 24) Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 18 18) Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 16 16) Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 10 10) Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 8 8) Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 2 2) Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 0 0) Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) (bvand Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__ip Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask))",
                "formula": "(>= Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__length 0) AND (<= Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_start 32) AND (>= Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_start Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__length) AND (= (concat #b00000 ((_ extract 26 26) Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 24 24) Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 18 18) Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 16 16) Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 10 10) Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 8 8) Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 2 2) Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 0 0) Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) (bvand Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__ip Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) AND (= Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__action true) AND (= Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__enable true) AND (= Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end 32)",
                "peer_subcases": []
              },
              {
                "provenance_id": "provenance-v1-06295230fe1abce1",
                "verification_device": "a",
                "branch_name": "a-x",
                "role": "protect",
                "method": "on_path_stage3",
                "display": "Permit · Enabled · = 32 · (>= Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_start Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__length) · (= (concat #b00000 ((_ extract 26 26) Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 24 24) Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 18 18) Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 16 16) Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 10 10) Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 8 8) Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 2 2) Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 0 0) Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) (bvand Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__ip Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask))",
                "formula": "(>= Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__length 0) AND (<= Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_start 32) AND (>= Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_start Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__length) AND (= (concat #b00000 ((_ extract 26 26) Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 24 24) Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 18 18) Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 16 16) Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 10 10) Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 8 8) Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 2 2) Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 0 0) Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) (bvand Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__ip Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) AND (= Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__action true) AND (= Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__enable true) AND (= Config_x_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end 32)",
                "peer_subcases": []
              }
            ]
          },
          "audit": {
            "universal_sound": true,
            "z3_result": "unsat"
          }
        },
        "Config_x_RoutingPolicy_BLOCK_REIMPORT__Seq10__Line1": {
          "target": "Config_x_RoutingPolicy_BLOCK_REIMPORT__Seq10__Line1",
          "owner": "x",
          "level": "line",
          "configs": [
            "Config_x_RoutingPolicy_BLOCK_REIMPORT__Seq10__Line1__match_prefixlist_enable"
          ],
          "display": "Unrestricted",
          "formula": "true",
          "unrestricted": true,
          "availability": "unrestricted",
          "relaxed_vs_stage4": false,
          "strictly_relaxed_vs_stage4": false,
          "stage4_display": "Unrestricted",
          "stage4_formula": "true",
          "roles": [],
          "contention_badges": [],
          "contention_points": [],
          "provenance": {
            "constraint_provenance": [],
            "binding_obligations": []
          },
          "audit": {
            "universal_sound": true,
            "z3_result": "unsat"
          }
        },
        "Config_x_RoutingPolicy_ORIGINATE__Seq10__Line1": {
          "target": "Config_x_RoutingPolicy_ORIGINATE__Seq10__Line1",
          "owner": "x",
          "level": "line",
          "configs": [
            "Config_x_RoutingPolicy_ORIGINATE__Seq10__Line1__match_prefixlist_enable"
          ],
          "display": "Enabled",
          "formula": "Config_x_RoutingPolicy_ORIGINATE__Seq10__Line1__match_prefixlist_enable",
          "unrestricted": false,
          "availability": "constrained",
          "relaxed_vs_stage4": false,
          "strictly_relaxed_vs_stage4": false,
          "stage4_display": "Enabled",
          "stage4_formula": "Config_x_RoutingPolicy_ORIGINATE__Seq10__Line1__match_prefixlist_enable",
          "roles": [
            "protect"
          ],
          "contention_badges": [
            "Protect at D",
            "Protect at B",
            "Protect at A"
          ],
          "contention_points": [
            {
              "role": "protect",
              "kind": "protect_on_path",
              "badge": "Protect at D",
              "config_owner": "x",
              "verification_device": "d",
              "at_router": "d",
              "via_router": "d",
              "good_path": [
                "x",
                "d"
              ],
              "good_path_label": "X → D",
              "rival_hops": [],
              "rival_hops_label": "",
              "good_route_attrs": {},
              "good_route_summary": "",
              "rival_route_attrs": {},
              "rival_route_summary": "",
              "branch_name": "d-x",
              "provenance_id": "provenance-v1-3cdfa181912b14df",
              "subcase": "on_path_stage3",
              "method": "on_path_stage3"
            },
            {
              "role": "protect",
              "kind": "protect_on_path",
              "badge": "Protect at B",
              "config_owner": "x",
              "verification_device": "b",
              "at_router": "b",
              "via_router": "b",
              "good_path": [
                "x",
                "b",
                "d"
              ],
              "good_path_label": "X → B → D",
              "rival_hops": [],
              "rival_hops_label": "",
              "good_route_attrs": {},
              "good_route_summary": "",
              "rival_route_attrs": {},
              "rival_route_summary": "",
              "branch_name": "b-x",
              "provenance_id": "provenance-v1-d5204473ceef82ea",
              "subcase": "on_path_stage3",
              "method": "on_path_stage3"
            },
            {
              "role": "protect",
              "kind": "protect_on_path",
              "badge": "Protect at A",
              "config_owner": "x",
              "verification_device": "a",
              "at_router": "a",
              "via_router": "a",
              "good_path": [
                "x",
                "a",
                "d"
              ],
              "good_path_label": "X → A → D",
              "rival_hops": [],
              "rival_hops_label": "",
              "good_route_attrs": {},
              "good_route_summary": "",
              "rival_route_attrs": {},
              "rival_route_summary": "",
              "branch_name": "a-x",
              "provenance_id": "provenance-v1-06295230fe1abce1",
              "subcase": "on_path_stage3",
              "method": "on_path_stage3"
            }
          ],
          "provenance": {
            "constraint_provenance": [
              {
                "formula": "Config_x_RoutingPolicy_ORIGINATE__Seq10__Line1__match_prefixlist_enable",
                "scope": "exact_atom",
                "sources": [
                  {
                    "provenance_id": "provenance-v1-3cdfa181912b14df",
                    "tagged_provenance_id": "provenance-v1-3cdfa181912b14df@path_1_d_x",
                    "verification_device": "d",
                    "branch_name": "d-x",
                    "role": "protect",
                    "method": "on_path_stage3",
                    "path_id": "path_1_d_x"
                  },
                  {
                    "provenance_id": "provenance-v1-d5204473ceef82ea",
                    "tagged_provenance_id": "provenance-v1-d5204473ceef82ea@path_2_d_b_x",
                    "verification_device": "b",
                    "branch_name": "b-x",
                    "role": "protect",
                    "method": "on_path_stage3",
                    "path_id": "path_2_d_b_x"
                  },
                  {
                    "provenance_id": "provenance-v1-06295230fe1abce1",
                    "tagged_provenance_id": "provenance-v1-06295230fe1abce1@path_3_d_a_x",
                    "verification_device": "a",
                    "branch_name": "a-x",
                    "role": "protect",
                    "method": "on_path_stage3",
                    "path_id": "path_3_d_a_x"
                  }
                ]
              }
            ],
            "binding_obligations": [
              {
                "provenance_id": "provenance-v1-3cdfa181912b14df",
                "verification_device": "d",
                "branch_name": "d-x",
                "role": "protect",
                "method": "on_path_stage3",
                "display": "Enabled",
                "formula": "Config_x_RoutingPolicy_ORIGINATE__Seq10__Line1__match_prefixlist_enable",
                "peer_subcases": []
              },
              {
                "provenance_id": "provenance-v1-d5204473ceef82ea",
                "verification_device": "b",
                "branch_name": "b-x",
                "role": "protect",
                "method": "on_path_stage3",
                "display": "Enabled",
                "formula": "Config_x_RoutingPolicy_ORIGINATE__Seq10__Line1__match_prefixlist_enable",
                "peer_subcases": []
              },
              {
                "provenance_id": "provenance-v1-06295230fe1abce1",
                "verification_device": "a",
                "branch_name": "a-x",
                "role": "protect",
                "method": "on_path_stage3",
                "display": "Enabled",
                "formula": "Config_x_RoutingPolicy_ORIGINATE__Seq10__Line1__match_prefixlist_enable",
                "peer_subcases": []
              }
            ]
          },
          "audit": {
            "universal_sound": true,
            "z3_result": "unsat"
          }
        }
      }
    }
  },
  "relaxed_highlights": [
    {
      "target": "Config_a_RoutingPolicy_FROM_S__Seq0__Line1__set_localpreference_150",
      "owner": "a",
      "level": "field",
      "stage4_display": "100 – 200",
      "display": "0 – 200",
      "roles": [
        "protect"
      ],
      "contention_badges": [
        "Protect at A"
      ],
      "contention_points": [
        {
          "role": "protect",
          "kind": "protect_on_path",
          "badge": "Protect at A",
          "config_owner": "a",
          "verification_device": "a",
          "at_router": "a",
          "via_router": null,
          "good_path": [
            "x",
            "a",
            "d"
          ],
          "good_path_label": "X → A → D",
          "rival_hops": [],
          "rival_hops_label": "",
          "good_route_attrs": {},
          "good_route_summary": "",
          "rival_route_attrs": {},
          "rival_route_summary": "",
          "branch_name": "a-x",
          "provenance_id": "provenance-v1-06295230fe1abce1",
          "subcase": "on_path_stage3",
          "method": "on_path_stage3"
        }
      ],
      "audit": {
        "universal_sound": true,
        "z3_result": "unsat"
      }
    },
    {
      "target": "Config_a_RoutingPolicy_FROM_S__Seq0__Line2__prepend_aspath_cost",
      "owner": "a",
      "level": "field",
      "stage4_display": "count = 1",
      "display": "count ≥ 1",
      "roles": [
        "block"
      ],
      "contention_badges": [
        "Block at D"
      ],
      "contention_points": [
        {
          "role": "block",
          "kind": "block_on_path_peer",
          "badge": "Block at D",
          "config_owner": "a",
          "verification_device": "a",
          "at_router": "d",
          "via_router": null,
          "good_path": [
            "x",
            "b",
            "d"
          ],
          "good_path_label": "X → B → D",
          "rival_hops": [
            "s",
            "a",
            "d"
          ],
          "rival_hops_label": "S → A → D",
          "good_route_attrs": {
            "prefixLength": "32",
            "localPref": "100",
            "metric": "2",
            "originType": "0",
            "med": "0"
          },
          "good_route_summary": "LP 100 · len 2 · INCOMPLETE",
          "rival_route_attrs": {
            "prefixLength": "32",
            "localPref": "150",
            "metric": "2",
            "originType": "2",
            "med": "0"
          },
          "rival_route_summary": "LP 150 · len 2 · IGP",
          "branch_name": "a-s",
          "provenance_id": "provenance-v1-79d8e47aae918b30",
          "subcase": "subcase_2c_on_path",
          "method": "ag_general_qe:symbolic-staged-projection"
        }
      ],
      "audit": {
        "universal_sound": true,
        "z3_result": "unsat"
      }
    },
    {
      "target": "Config_b_RoutingPolicy_FROM_S__Seq10__Line2__prepend_aspath_cost",
      "owner": "b",
      "level": "field",
      "stage4_display": "count = 1",
      "display": "count ≥ 1",
      "roles": [
        "protect",
        "block"
      ],
      "contention_badges": [
        "Protect at B",
        "Block at D"
      ],
      "contention_points": [
        {
          "role": "protect",
          "kind": "protect_on_path",
          "badge": "Protect at B",
          "config_owner": "b",
          "verification_device": "b",
          "at_router": "b",
          "via_router": null,
          "good_path": [
            "x",
            "b",
            "d"
          ],
          "good_path_label": "X → B → D",
          "rival_hops": [],
          "rival_hops_label": "",
          "good_route_attrs": {},
          "good_route_summary": "",
          "rival_route_attrs": {},
          "rival_route_summary": "",
          "branch_name": "b-x",
          "provenance_id": "provenance-v1-d5204473ceef82ea",
          "subcase": "on_path_stage3",
          "method": "on_path_stage3"
        },
        {
          "role": "block",
          "kind": "block_on_path_peer",
          "badge": "Block at D",
          "config_owner": "b",
          "verification_device": "b",
          "at_router": "d",
          "via_router": null,
          "good_path": [
            "x",
            "a",
            "d"
          ],
          "good_path_label": "X → A → D",
          "rival_hops": [
            "s",
            "b",
            "d"
          ],
          "rival_hops_label": "S → B → D",
          "good_route_attrs": {
            "prefixLength": "32",
            "localPref": "100",
            "metric": "2",
            "originType": "0",
            "med": "0"
          },
          "good_route_summary": "LP 100 · len 2 · INCOMPLETE",
          "rival_route_attrs": {
            "prefixLength": "32",
            "localPref": "100",
            "metric": "2",
            "originType": "2",
            "med": "0"
          },
          "rival_route_summary": "LP 100 · len 2 · IGP",
          "branch_name": "b-s",
          "provenance_id": "provenance-v1-7031bc90dc6e870f",
          "subcase": "subcase_2c_on_path",
          "method": "ag_general_qe:symbolic-staged-projection"
        },
        {
          "role": "block",
          "kind": "block_on_path_peer",
          "badge": "Block at D",
          "config_owner": "b",
          "verification_device": "b",
          "at_router": "d",
          "via_router": null,
          "good_path": [
            "x",
            "a",
            "d"
          ],
          "good_path_label": "X → A → D",
          "rival_hops": [
            "x",
            "b",
            "d"
          ],
          "rival_hops_label": "X → B → D",
          "good_route_attrs": {
            "prefixLength": "32",
            "localPref": "100",
            "metric": "2",
            "originType": "0",
            "med": "0"
          },
          "good_route_summary": "LP 100 · len 2 · INCOMPLETE",
          "rival_route_attrs": {
            "prefixLength": "32",
            "localPref": "100",
            "metric": "1",
            "originType": "0",
            "med": "0"
          },
          "rival_route_summary": "LP 100 · len 1 · INCOMPLETE",
          "branch_name": "b-x",
          "provenance_id": "provenance-v1-d5204473ceef82ea",
          "subcase": "subcase_2c_on_path",
          "method": "ag_general_qe:symbolic-staged-projection"
        }
      ],
      "audit": {
        "universal_sound": true,
        "z3_result": "unsat"
      }
    },
    {
      "target": "Config_s_RoutingPolicy_TAG_TO_B__Seq10__Line2__add_community_65103_10__community",
      "owner": "s",
      "level": "field",
      "stage4_display": "Exact 65103:10",
      "display": "Includes 65103:10",
      "roles": [
        "protect"
      ],
      "contention_badges": [
        "Protect at B"
      ],
      "contention_points": [
        {
          "role": "protect",
          "kind": "protect_on_path",
          "badge": "Protect at B",
          "config_owner": "s",
          "verification_device": "b",
          "at_router": "b",
          "via_router": "b",
          "good_path": [
            "x",
            "b",
            "d"
          ],
          "good_path_label": "X → B → D",
          "rival_hops": [],
          "rival_hops_label": "",
          "good_route_attrs": {},
          "good_route_summary": "",
          "rival_route_attrs": {},
          "rival_route_summary": "",
          "branch_name": "b-x",
          "provenance_id": "provenance-v1-d5204473ceef82ea",
          "subcase": "on_path_stage3",
          "method": "on_path_stage3"
        }
      ],
      "audit": {
        "universal_sound": true,
        "z3_result": "unsat"
      }
    },
    {
      "target": "Config_a_RoutingPolicy_FROM_S__Seq0__Line1",
      "owner": "a",
      "level": "line",
      "stage4_display": "100 – 200",
      "display": "0 – 200",
      "roles": [
        "protect"
      ],
      "contention_badges": [
        "Protect at A"
      ],
      "contention_points": [
        {
          "role": "protect",
          "kind": "protect_on_path",
          "badge": "Protect at A",
          "config_owner": "a",
          "verification_device": "a",
          "at_router": "a",
          "via_router": null,
          "good_path": [
            "x",
            "a",
            "d"
          ],
          "good_path_label": "X → A → D",
          "rival_hops": [],
          "rival_hops_label": "",
          "good_route_attrs": {},
          "good_route_summary": "",
          "rival_route_attrs": {},
          "rival_route_summary": "",
          "branch_name": "a-x",
          "provenance_id": "provenance-v1-06295230fe1abce1",
          "subcase": "on_path_stage3",
          "method": "on_path_stage3"
        }
      ],
      "audit": {
        "universal_sound": true,
        "z3_result": "unsat"
      }
    },
    {
      "target": "Config_a_RoutingPolicy_FROM_S__Seq0__Line2",
      "owner": "a",
      "level": "line",
      "stage4_display": "Enabled · count = 1",
      "display": "Enabled · count ≥ 1",
      "roles": [
        "block"
      ],
      "contention_badges": [
        "Block at D"
      ],
      "contention_points": [
        {
          "role": "block",
          "kind": "block_on_path_peer",
          "badge": "Block at D",
          "config_owner": "a",
          "verification_device": "a",
          "at_router": "d",
          "via_router": null,
          "good_path": [
            "x",
            "b",
            "d"
          ],
          "good_path_label": "X → B → D",
          "rival_hops": [
            "s",
            "a",
            "d"
          ],
          "rival_hops_label": "S → A → D",
          "good_route_attrs": {
            "prefixLength": "32",
            "localPref": "100",
            "metric": "2",
            "originType": "0",
            "med": "0"
          },
          "good_route_summary": "LP 100 · len 2 · INCOMPLETE",
          "rival_route_attrs": {
            "prefixLength": "32",
            "localPref": "150",
            "metric": "2",
            "originType": "2",
            "med": "0"
          },
          "rival_route_summary": "LP 150 · len 2 · IGP",
          "branch_name": "a-s",
          "provenance_id": "provenance-v1-79d8e47aae918b30",
          "subcase": "subcase_2c_on_path",
          "method": "ag_general_qe:symbolic-staged-projection"
        }
      ],
      "audit": {
        "universal_sound": true,
        "z3_result": "unsat"
      }
    },
    {
      "target": "Config_b_RoutingPolicy_FROM_S__Seq10__Line2",
      "owner": "b",
      "level": "line",
      "stage4_display": "Enabled · count = 1",
      "display": "Enabled · count ≥ 1",
      "roles": [
        "protect",
        "block"
      ],
      "contention_badges": [
        "Protect at B",
        "Block at D"
      ],
      "contention_points": [
        {
          "role": "protect",
          "kind": "protect_on_path",
          "badge": "Protect at B",
          "config_owner": "b",
          "verification_device": "b",
          "at_router": "b",
          "via_router": null,
          "good_path": [
            "x",
            "b",
            "d"
          ],
          "good_path_label": "X → B → D",
          "rival_hops": [],
          "rival_hops_label": "",
          "good_route_attrs": {},
          "good_route_summary": "",
          "rival_route_attrs": {},
          "rival_route_summary": "",
          "branch_name": "b-x",
          "provenance_id": "provenance-v1-d5204473ceef82ea",
          "subcase": "on_path_stage3",
          "method": "on_path_stage3"
        },
        {
          "role": "block",
          "kind": "block_on_path_peer",
          "badge": "Block at D",
          "config_owner": "b",
          "verification_device": "b",
          "at_router": "d",
          "via_router": null,
          "good_path": [
            "x",
            "a",
            "d"
          ],
          "good_path_label": "X → A → D",
          "rival_hops": [
            "s",
            "b",
            "d"
          ],
          "rival_hops_label": "S → B → D",
          "good_route_attrs": {
            "prefixLength": "32",
            "localPref": "100",
            "metric": "2",
            "originType": "0",
            "med": "0"
          },
          "good_route_summary": "LP 100 · len 2 · INCOMPLETE",
          "rival_route_attrs": {
            "prefixLength": "32",
            "localPref": "100",
            "metric": "2",
            "originType": "2",
            "med": "0"
          },
          "rival_route_summary": "LP 100 · len 2 · IGP",
          "branch_name": "b-s",
          "provenance_id": "provenance-v1-7031bc90dc6e870f",
          "subcase": "subcase_2c_on_path",
          "method": "ag_general_qe:symbolic-staged-projection"
        },
        {
          "role": "block",
          "kind": "block_on_path_peer",
          "badge": "Block at D",
          "config_owner": "b",
          "verification_device": "b",
          "at_router": "d",
          "via_router": null,
          "good_path": [
            "x",
            "a",
            "d"
          ],
          "good_path_label": "X → A → D",
          "rival_hops": [
            "x",
            "b",
            "d"
          ],
          "rival_hops_label": "X → B → D",
          "good_route_attrs": {
            "prefixLength": "32",
            "localPref": "100",
            "metric": "2",
            "originType": "0",
            "med": "0"
          },
          "good_route_summary": "LP 100 · len 2 · INCOMPLETE",
          "rival_route_attrs": {
            "prefixLength": "32",
            "localPref": "100",
            "metric": "1",
            "originType": "0",
            "med": "0"
          },
          "rival_route_summary": "LP 100 · len 1 · INCOMPLETE",
          "branch_name": "b-x",
          "provenance_id": "provenance-v1-d5204473ceef82ea",
          "subcase": "subcase_2c_on_path",
          "method": "ag_general_qe:symbolic-staged-projection"
        }
      ],
      "audit": {
        "universal_sound": true,
        "z3_result": "unsat"
      }
    },
    {
      "target": "Config_s_RoutingPolicy_TAG_TO_B__Seq10__Line2",
      "owner": "s",
      "level": "line",
      "stage4_display": "Enabled · Exact 65103:10",
      "display": "Enabled · Includes 65103:10",
      "roles": [
        "protect",
        "block"
      ],
      "contention_badges": [
        "Protect at B",
        "Block at D (via B)"
      ],
      "contention_points": [
        {
          "role": "protect",
          "kind": "protect_on_path",
          "badge": "Protect at B",
          "config_owner": "s",
          "verification_device": "b",
          "at_router": "b",
          "via_router": "b",
          "good_path": [
            "x",
            "b",
            "d"
          ],
          "good_path_label": "X → B → D",
          "rival_hops": [],
          "rival_hops_label": "",
          "good_route_attrs": {},
          "good_route_summary": "",
          "rival_route_attrs": {},
          "rival_route_summary": "",
          "branch_name": "b-x",
          "provenance_id": "provenance-v1-d5204473ceef82ea",
          "subcase": "on_path_stage3",
          "method": "on_path_stage3"
        },
        {
          "role": "block",
          "kind": "block_on_path_peer",
          "badge": "Block at D (via B)",
          "config_owner": "s",
          "verification_device": "b",
          "at_router": "d",
          "via_router": "b",
          "good_path": [
            "x",
            "a",
            "d"
          ],
          "good_path_label": "X → A → D",
          "rival_hops": [
            "s",
            "b",
            "d"
          ],
          "rival_hops_label": "S → B → D",
          "good_route_attrs": {
            "prefixLength": "32",
            "localPref": "100",
            "metric": "2",
            "originType": "0",
            "med": "0"
          },
          "good_route_summary": "LP 100 · len 2 · INCOMPLETE",
          "rival_route_attrs": {
            "prefixLength": "32",
            "localPref": "100",
            "metric": "2",
            "originType": "2",
            "med": "0"
          },
          "rival_route_summary": "LP 100 · len 2 · IGP",
          "branch_name": "b-s",
          "provenance_id": "provenance-v1-7031bc90dc6e870f",
          "subcase": "subcase_2c_on_path",
          "method": "ag_general_qe:symbolic-staged-projection"
        },
        {
          "role": "block",
          "kind": "block_on_path_peer",
          "badge": "Block at D (via B)",
          "config_owner": "s",
          "verification_device": "b",
          "at_router": "d",
          "via_router": "b",
          "good_path": [
            "x",
            "a",
            "d"
          ],
          "good_path_label": "X → A → D",
          "rival_hops": [
            "x",
            "b",
            "d"
          ],
          "rival_hops_label": "X → B → D",
          "good_route_attrs": {
            "prefixLength": "32",
            "localPref": "100",
            "metric": "2",
            "originType": "0",
            "med": "0"
          },
          "good_route_summary": "LP 100 · len 2 · INCOMPLETE",
          "rival_route_attrs": {
            "prefixLength": "32",
            "localPref": "100",
            "metric": "1",
            "originType": "0",
            "med": "0"
          },
          "rival_route_summary": "LP 100 · len 1 · INCOMPLETE",
          "branch_name": "b-x",
          "provenance_id": "provenance-v1-d5204473ceef82ea",
          "subcase": "subcase_2c_on_path",
          "method": "ag_general_qe:symbolic-staged-projection"
        }
      ],
      "audit": {
        "universal_sound": true,
        "z3_result": "unsat"
      }
    }
  ],
  "peer_audit_summary": {
    "total_peer_checks": 36,
    "by_subcase": {
      "subcase_2a_link_down": 9,
      "subcase_2b_import_blocked": 12,
      "subcase_2c_on_path": 11,
      "subcase_2d_off_path_mono": 4
    }
  }
}
;
