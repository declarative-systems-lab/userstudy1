window.NEW12_DATA = {
  "id": "new2",
  "k": 2,
  "title": "New 2 · DC1 Route Protection (k ≤ 2)",
  "device_order": [
    "r1",
    "r2",
    "dc1",
    "dc2"
  ],
  "links": [
    {
      "id": "r0_dc1",
      "endpoints": [
        "r0",
        "dc1"
      ]
    },
    {
      "id": "r0_r1",
      "endpoints": [
        "r0",
        "r1"
      ]
    },
    {
      "id": "r0_r2",
      "endpoints": [
        "r0",
        "r2"
      ]
    },
    {
      "id": "r1_dc1",
      "endpoints": [
        "r1",
        "dc1"
      ]
    },
    {
      "id": "r1_dc2",
      "endpoints": [
        "r1",
        "dc2"
      ]
    },
    {
      "id": "r2_dc1",
      "endpoints": [
        "r2",
        "dc1"
      ]
    },
    {
      "id": "r2_dc2",
      "endpoints": [
        "r2",
        "dc2"
      ]
    }
  ],
  "configs": {
    "r1": [
      {
        "number": 1,
        "text": "hostname R1",
        "annotated": "hostname R1",
        "key": null,
        "fields": []
      },
      {
        "number": 2,
        "text": "!",
        "annotated": "!",
        "key": null,
        "fields": []
      },
      {
        "number": 3,
        "text": "interface GigabitEthernet0/0",
        "annotated": "interface GigabitEthernet0/0",
        "key": null,
        "fields": []
      },
      {
        "number": 4,
        "text": " description to-R0",
        "annotated": " description to-R0",
        "key": null,
        "fields": []
      },
      {
        "number": 5,
        "text": " ip address 10.1.3.2 255.255.255.252",
        "annotated": " ip address 10.1.3.2 255.255.255.252",
        "key": null,
        "fields": []
      },
      {
        "number": 6,
        "text": "!",
        "annotated": "!",
        "key": null,
        "fields": []
      },
      {
        "number": 7,
        "text": "interface GigabitEthernet0/1",
        "annotated": "interface GigabitEthernet0/1",
        "key": null,
        "fields": []
      },
      {
        "number": 8,
        "text": " description to-DC1",
        "annotated": " description to-DC1",
        "key": null,
        "fields": []
      },
      {
        "number": 9,
        "text": " ip address 10.1.4.1 255.255.255.252",
        "annotated": " ip address 10.1.4.1 255.255.255.252",
        "key": null,
        "fields": []
      },
      {
        "number": 10,
        "text": "!",
        "annotated": "!",
        "key": null,
        "fields": []
      },
      {
        "number": 11,
        "text": "interface GigabitEthernet0/2",
        "annotated": "interface GigabitEthernet0/2",
        "key": null,
        "fields": []
      },
      {
        "number": 12,
        "text": " description to-DC2",
        "annotated": " description to-DC2",
        "key": null,
        "fields": []
      },
      {
        "number": 13,
        "text": " ip address 10.1.8.1 255.255.255.252",
        "annotated": " ip address 10.1.8.1 255.255.255.252",
        "key": null,
        "fields": []
      },
      {
        "number": 14,
        "text": "!",
        "annotated": "!",
        "key": null,
        "fields": []
      },
      {
        "number": 15,
        "text": "router bgp 65102",
        "annotated": "router bgp 65102",
        "key": null,
        "fields": []
      },
      {
        "number": 16,
        "text": " bgp router-id 192.0.2.3",
        "annotated": " bgp router-id 192.0.2.3",
        "key": null,
        "fields": []
      },
      {
        "number": 17,
        "text": " neighbor 10.1.3.1 remote-as 65100",
        "annotated": " neighbor 10.1.3.1 remote-as 65100",
        "key": null,
        "fields": []
      },
      {
        "number": 18,
        "text": " neighbor 10.1.3.1 send-community",
        "annotated": " neighbor 10.1.3.1 send-community",
        "key": null,
        "fields": []
      },
      {
        "number": 19,
        "text": " neighbor 10.1.4.2 remote-as 65104",
        "annotated": " neighbor 10.1.4.2 remote-as 65104",
        "key": null,
        "fields": []
      },
      {
        "number": 20,
        "text": " neighbor 10.1.4.2 route-map R1_IN_FROM_DC1 in",
        "annotated": " neighbor 10.1.4.2 route-map R1_IN_FROM_DC1 in",
        "key": null,
        "fields": []
      },
      {
        "number": 21,
        "text": " neighbor 10.1.4.2 send-community",
        "annotated": " neighbor 10.1.4.2 send-community",
        "key": null,
        "fields": []
      },
      {
        "number": 22,
        "text": " neighbor 10.1.8.2 remote-as 65105",
        "annotated": " neighbor 10.1.8.2 remote-as 65105",
        "key": null,
        "fields": []
      },
      {
        "number": 23,
        "text": " neighbor 10.1.8.2 route-map R1_IN_FROM_DC2 in",
        "annotated": " neighbor 10.1.8.2 route-map R1_IN_FROM_DC2 in",
        "key": null,
        "fields": []
      },
      {
        "number": 24,
        "text": " neighbor 10.1.8.2 send-community",
        "annotated": " neighbor 10.1.8.2 send-community",
        "key": null,
        "fields": []
      },
      {
        "number": 25,
        "text": "!",
        "annotated": "!",
        "key": null,
        "fields": []
      },
      {
        "number": 26,
        "text": "route-map R1_IN_FROM_DC1 permit 10",
        "annotated": "route-map R1_IN_FROM_DC1 permit 10",
        "key": null,
        "fields": []
      },
      {
        "number": 27,
        "text": " set local-preference 200",
        "annotated": " [set local-preference](Config_r1_RoutingPolicy_R1_IN_FROM_DC1__Seq10__Line1) [200](Config_r1_RoutingPolicy_R1_IN_FROM_DC1__Seq10__Line1__set_localpreference_200)",
        "key": "Config_r1_RoutingPolicy_R1_IN_FROM_DC1__Seq10__Line1",
        "fields": [
          "Config_r1_RoutingPolicy_R1_IN_FROM_DC1__Seq10__Line1__set_localpreference_200"
        ]
      },
      {
        "number": 28,
        "text": "!",
        "annotated": "!",
        "key": null,
        "fields": []
      },
      {
        "number": 29,
        "text": "route-map R1_IN_FROM_DC2 permit 10",
        "annotated": "route-map R1_IN_FROM_DC2 permit 10",
        "key": null,
        "fields": []
      },
      {
        "number": 30,
        "text": " set local-preference 150",
        "annotated": " [set local-preference](Config_r1_RoutingPolicy_R1_IN_FROM_DC2__Seq10__Line1) [150](Config_r1_RoutingPolicy_R1_IN_FROM_DC2__Seq10__Line1__set_localpreference_150)",
        "key": "Config_r1_RoutingPolicy_R1_IN_FROM_DC2__Seq10__Line1",
        "fields": [
          "Config_r1_RoutingPolicy_R1_IN_FROM_DC2__Seq10__Line1__set_localpreference_150"
        ]
      },
      {
        "number": 31,
        "text": " set as-path prepend 65105",
        "annotated": " [set as-path prepend](Config_r1_RoutingPolicy_R1_IN_FROM_DC2__Seq10__Line2) [65105](Config_r1_RoutingPolicy_R1_IN_FROM_DC2__Seq10__Line2__prepend_aspath_cost)",
        "key": "Config_r1_RoutingPolicy_R1_IN_FROM_DC2__Seq10__Line2",
        "fields": [
          "Config_r1_RoutingPolicy_R1_IN_FROM_DC2__Seq10__Line2__prepend_aspath_cost",
          "Config_r1_RoutingPolicy_R1_IN_FROM_DC2__Seq10__Line2__prepend_aspath_enable"
        ]
      },
      {
        "number": 32,
        "text": "!",
        "annotated": "!",
        "key": null,
        "fields": []
      }
    ],
    "r2": [
      {
        "number": 1,
        "text": "hostname R2",
        "annotated": "hostname R2",
        "key": null,
        "fields": []
      },
      {
        "number": 2,
        "text": "!",
        "annotated": "!",
        "key": null,
        "fields": []
      },
      {
        "number": 3,
        "text": "interface GigabitEthernet0/0",
        "annotated": "interface GigabitEthernet0/0",
        "key": null,
        "fields": []
      },
      {
        "number": 4,
        "text": " description to-R0",
        "annotated": " description to-R0",
        "key": null,
        "fields": []
      },
      {
        "number": 5,
        "text": " ip address 10.1.5.2 255.255.255.252",
        "annotated": " ip address 10.1.5.2 255.255.255.252",
        "key": null,
        "fields": []
      },
      {
        "number": 6,
        "text": "!",
        "annotated": "!",
        "key": null,
        "fields": []
      },
      {
        "number": 7,
        "text": "interface GigabitEthernet0/1",
        "annotated": "interface GigabitEthernet0/1",
        "key": null,
        "fields": []
      },
      {
        "number": 8,
        "text": " description to-DC1",
        "annotated": " description to-DC1",
        "key": null,
        "fields": []
      },
      {
        "number": 9,
        "text": " ip address 10.1.6.1 255.255.255.252",
        "annotated": " ip address 10.1.6.1 255.255.255.252",
        "key": null,
        "fields": []
      },
      {
        "number": 10,
        "text": "!",
        "annotated": "!",
        "key": null,
        "fields": []
      },
      {
        "number": 11,
        "text": "interface GigabitEthernet0/2",
        "annotated": "interface GigabitEthernet0/2",
        "key": null,
        "fields": []
      },
      {
        "number": 12,
        "text": " description to-DC2",
        "annotated": " description to-DC2",
        "key": null,
        "fields": []
      },
      {
        "number": 13,
        "text": " ip address 10.1.7.1 255.255.255.252",
        "annotated": " ip address 10.1.7.1 255.255.255.252",
        "key": null,
        "fields": []
      },
      {
        "number": 14,
        "text": "!",
        "annotated": "!",
        "key": null,
        "fields": []
      },
      {
        "number": 15,
        "text": "router bgp 65103",
        "annotated": "router bgp 65103",
        "key": null,
        "fields": []
      },
      {
        "number": 16,
        "text": " bgp router-id 192.0.2.4",
        "annotated": " bgp router-id 192.0.2.4",
        "key": null,
        "fields": []
      },
      {
        "number": 17,
        "text": " neighbor 10.1.5.1 remote-as 65100",
        "annotated": " neighbor 10.1.5.1 remote-as 65100",
        "key": null,
        "fields": []
      },
      {
        "number": 18,
        "text": " neighbor 10.1.5.1 send-community",
        "annotated": " neighbor 10.1.5.1 send-community",
        "key": null,
        "fields": []
      },
      {
        "number": 19,
        "text": " neighbor 10.1.6.2 remote-as 65104",
        "annotated": " neighbor 10.1.6.2 remote-as 65104",
        "key": null,
        "fields": []
      },
      {
        "number": 20,
        "text": " neighbor 10.1.6.2 send-community",
        "annotated": " neighbor 10.1.6.2 send-community",
        "key": null,
        "fields": []
      },
      {
        "number": 21,
        "text": " neighbor 10.1.7.2 remote-as 65105",
        "annotated": " neighbor 10.1.7.2 remote-as 65105",
        "key": null,
        "fields": []
      },
      {
        "number": 22,
        "text": " neighbor 10.1.7.2 route-map R2_IN_FROM_DC2 in",
        "annotated": " neighbor 10.1.7.2 route-map R2_IN_FROM_DC2 in",
        "key": null,
        "fields": []
      },
      {
        "number": 23,
        "text": " neighbor 10.1.7.2 send-community",
        "annotated": " neighbor 10.1.7.2 send-community",
        "key": null,
        "fields": []
      },
      {
        "number": 24,
        "text": "!",
        "annotated": "!",
        "key": null,
        "fields": []
      },
      {
        "number": 25,
        "text": "ip community-list standard PREPEND_DC2 permit 65103:10",
        "annotated": "[ip community-list](Config_r2_CommunityList_PREPEND_DC2__Line1) standard PREPEND_DC2 [permit](Config_r2_CommunityList_PREPEND_DC2__Line1__action) [65103:10](Config_r2_CommunityList_PREPEND_DC2__Line1__65103_10__community)",
        "key": "Config_r2_CommunityList_PREPEND_DC2__Line1",
        "fields": [
          "Config_r2_CommunityList_PREPEND_DC2__Line1__65103_10__community",
          "Config_r2_CommunityList_PREPEND_DC2__Line1__action",
          "Config_r2_CommunityList_PREPEND_DC2__Line1__enable"
        ]
      },
      {
        "number": 26,
        "text": "!",
        "annotated": "!",
        "key": null,
        "fields": []
      },
      {
        "number": 27,
        "text": "route-map R2_IN_FROM_DC2 permit 10",
        "annotated": "route-map R2_IN_FROM_DC2 permit 10",
        "key": null,
        "fields": []
      },
      {
        "number": 28,
        "text": " match community PREPEND_DC2",
        "annotated": " [match](Config_r2_RoutingPolicy_R2_IN_FROM_DC2__Seq10__Line1) community PREPEND_DC2",
        "key": "Config_r2_RoutingPolicy_R2_IN_FROM_DC2__Seq10__Line1",
        "fields": [
          "Config_r2_RoutingPolicy_R2_IN_FROM_DC2__Seq10__Line1__match_community_list_enable"
        ]
      },
      {
        "number": 29,
        "text": " set as-path prepend 65105",
        "annotated": " [set as-path prepend](Config_r2_RoutingPolicy_R2_IN_FROM_DC2__Seq10__Line2) [65105](Config_r2_RoutingPolicy_R2_IN_FROM_DC2__Seq10__Line2__prepend_aspath_cost)",
        "key": "Config_r2_RoutingPolicy_R2_IN_FROM_DC2__Seq10__Line2",
        "fields": [
          "Config_r2_RoutingPolicy_R2_IN_FROM_DC2__Seq10__Line2__prepend_aspath_cost",
          "Config_r2_RoutingPolicy_R2_IN_FROM_DC2__Seq10__Line2__prepend_aspath_enable"
        ]
      },
      {
        "number": 30,
        "text": "!",
        "annotated": "!",
        "key": null,
        "fields": []
      },
      {
        "number": 31,
        "text": "route-map R2_IN_FROM_DC2 permit 20",
        "annotated": "route-map R2_IN_FROM_DC2 permit 20",
        "key": null,
        "fields": []
      },
      {
        "number": 32,
        "text": "!",
        "annotated": "!",
        "key": null,
        "fields": []
      }
    ],
    "dc1": [
      {
        "number": 1,
        "text": "hostname DC1",
        "annotated": "hostname DC1",
        "key": null,
        "fields": []
      },
      {
        "number": 2,
        "text": "!",
        "annotated": "!",
        "key": null,
        "fields": []
      },
      {
        "number": 3,
        "text": "interface Loopback0",
        "annotated": "interface Loopback0",
        "key": null,
        "fields": []
      },
      {
        "number": 4,
        "text": " ip address 5.5.5.5 255.255.255.255",
        "annotated": " ip address 5.5.5.5 255.255.255.255",
        "key": null,
        "fields": []
      },
      {
        "number": 5,
        "text": "!",
        "annotated": "!",
        "key": null,
        "fields": []
      },
      {
        "number": 6,
        "text": "interface GigabitEthernet0/0",
        "annotated": "interface GigabitEthernet0/0",
        "key": null,
        "fields": []
      },
      {
        "number": 7,
        "text": " description to-R0",
        "annotated": " description to-R0",
        "key": null,
        "fields": []
      },
      {
        "number": 8,
        "text": " ip address 10.1.1.2 255.255.255.252",
        "annotated": " ip address 10.1.1.2 255.255.255.252",
        "key": null,
        "fields": []
      },
      {
        "number": 9,
        "text": "!",
        "annotated": "!",
        "key": null,
        "fields": []
      },
      {
        "number": 10,
        "text": "interface GigabitEthernet0/1",
        "annotated": "interface GigabitEthernet0/1",
        "key": null,
        "fields": []
      },
      {
        "number": 11,
        "text": " description to-R1",
        "annotated": " description to-R1",
        "key": null,
        "fields": []
      },
      {
        "number": 12,
        "text": " ip address 10.1.4.2 255.255.255.252",
        "annotated": " ip address 10.1.4.2 255.255.255.252",
        "key": null,
        "fields": []
      },
      {
        "number": 13,
        "text": "!",
        "annotated": "!",
        "key": null,
        "fields": []
      },
      {
        "number": 14,
        "text": "interface GigabitEthernet0/2",
        "annotated": "interface GigabitEthernet0/2",
        "key": null,
        "fields": []
      },
      {
        "number": 15,
        "text": " description to-R2",
        "annotated": " description to-R2",
        "key": null,
        "fields": []
      },
      {
        "number": 16,
        "text": " ip address 10.1.6.2 255.255.255.252",
        "annotated": " ip address 10.1.6.2 255.255.255.252",
        "key": null,
        "fields": []
      },
      {
        "number": 17,
        "text": "!",
        "annotated": "!",
        "key": null,
        "fields": []
      },
      {
        "number": 18,
        "text": "router bgp 65104",
        "annotated": "router bgp 65104",
        "key": null,
        "fields": []
      },
      {
        "number": 19,
        "text": " bgp router-id 192.0.2.5",
        "annotated": " bgp router-id 192.0.2.5",
        "key": null,
        "fields": []
      },
      {
        "number": 20,
        "text": " redistribute connected route-map ORIGINATE",
        "annotated": " redistribute connected route-map ORIGINATE",
        "key": null,
        "fields": []
      },
      {
        "number": 21,
        "text": " neighbor 10.1.1.1 remote-as 65100",
        "annotated": " neighbor 10.1.1.1 remote-as 65100",
        "key": null,
        "fields": []
      },
      {
        "number": 22,
        "text": " neighbor 10.1.1.1 route-map BLOCK_REIMPORT in",
        "annotated": " neighbor 10.1.1.1 route-map BLOCK_REIMPORT in",
        "key": null,
        "fields": []
      },
      {
        "number": 23,
        "text": " neighbor 10.1.1.1 send-community",
        "annotated": " neighbor 10.1.1.1 send-community",
        "key": null,
        "fields": []
      },
      {
        "number": 24,
        "text": " neighbor 10.1.4.1 remote-as 65102",
        "annotated": " neighbor 10.1.4.1 remote-as 65102",
        "key": null,
        "fields": []
      },
      {
        "number": 25,
        "text": " neighbor 10.1.4.1 route-map BLOCK_REIMPORT in",
        "annotated": " neighbor 10.1.4.1 route-map BLOCK_REIMPORT in",
        "key": null,
        "fields": []
      },
      {
        "number": 26,
        "text": " neighbor 10.1.4.1 send-community",
        "annotated": " neighbor 10.1.4.1 send-community",
        "key": null,
        "fields": []
      },
      {
        "number": 27,
        "text": " neighbor 10.1.6.1 remote-as 65103",
        "annotated": " neighbor 10.1.6.1 remote-as 65103",
        "key": null,
        "fields": []
      },
      {
        "number": 28,
        "text": " neighbor 10.1.6.1 route-map BLOCK_REIMPORT in",
        "annotated": " neighbor 10.1.6.1 route-map BLOCK_REIMPORT in",
        "key": null,
        "fields": []
      },
      {
        "number": 29,
        "text": " neighbor 10.1.6.1 send-community",
        "annotated": " neighbor 10.1.6.1 send-community",
        "key": null,
        "fields": []
      },
      {
        "number": 30,
        "text": "!",
        "annotated": "!",
        "key": null,
        "fields": []
      },
      {
        "number": 31,
        "text": "ip prefix-list TARGET seq 5 permit 5.5.5.5/32",
        "annotated": "[ip prefix-list](Config_dc1_RouteFilterList_TARGET__Line1) TARGET seq 5 [permit](Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__action) [5.5.5.5/32](Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__ip)",
        "key": "Config_dc1_RouteFilterList_TARGET__Line1",
        "fields": [
          "Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__action",
          "Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__enable",
          "Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__ip",
          "Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__length",
          "Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end",
          "Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_start"
        ]
      },
      {
        "number": 32,
        "text": "!",
        "annotated": "!",
        "key": null,
        "fields": []
      },
      {
        "number": 33,
        "text": "route-map ORIGINATE permit 10",
        "annotated": "route-map ORIGINATE permit 10",
        "key": null,
        "fields": []
      },
      {
        "number": 34,
        "text": " match ip address prefix-list TARGET",
        "annotated": " [match](Config_dc1_RoutingPolicy_ORIGINATE__Seq10__Line1) ip address prefix-list TARGET",
        "key": "Config_dc1_RoutingPolicy_ORIGINATE__Seq10__Line1",
        "fields": [
          "Config_dc1_RoutingPolicy_ORIGINATE__Seq10__Line1__match_prefixlist_enable"
        ]
      },
      {
        "number": 35,
        "text": "!",
        "annotated": "!",
        "key": null,
        "fields": []
      },
      {
        "number": 36,
        "text": "route-map BLOCK_REIMPORT deny 10",
        "annotated": "route-map BLOCK_REIMPORT deny 10",
        "key": null,
        "fields": []
      },
      {
        "number": 37,
        "text": " match ip address prefix-list TARGET",
        "annotated": " [match](Config_dc1_RoutingPolicy_BLOCK_REIMPORT__Seq10__Line1) ip address prefix-list TARGET",
        "key": "Config_dc1_RoutingPolicy_BLOCK_REIMPORT__Seq10__Line1",
        "fields": [
          "Config_dc1_RoutingPolicy_BLOCK_REIMPORT__Seq10__Line1__match_prefixlist_enable"
        ]
      },
      {
        "number": 38,
        "text": "!",
        "annotated": "!",
        "key": null,
        "fields": []
      },
      {
        "number": 39,
        "text": "route-map BLOCK_REIMPORT permit 20",
        "annotated": "route-map BLOCK_REIMPORT permit 20",
        "key": null,
        "fields": []
      },
      {
        "number": 40,
        "text": "!",
        "annotated": "!",
        "key": null,
        "fields": []
      }
    ],
    "dc2": [
      {
        "number": 1,
        "text": "hostname DC2",
        "annotated": "hostname DC2",
        "key": null,
        "fields": []
      },
      {
        "number": 2,
        "text": "!",
        "annotated": "!",
        "key": null,
        "fields": []
      },
      {
        "number": 3,
        "text": "interface Loopback0",
        "annotated": "interface Loopback0",
        "key": null,
        "fields": []
      },
      {
        "number": 4,
        "text": " ip address 5.5.5.5 255.255.255.255",
        "annotated": " ip address 5.5.5.5 255.255.255.255",
        "key": null,
        "fields": []
      },
      {
        "number": 5,
        "text": "!",
        "annotated": "!",
        "key": null,
        "fields": []
      },
      {
        "number": 6,
        "text": "interface GigabitEthernet0/0",
        "annotated": "interface GigabitEthernet0/0",
        "key": null,
        "fields": []
      },
      {
        "number": 7,
        "text": " description to-R2",
        "annotated": " description to-R2",
        "key": null,
        "fields": []
      },
      {
        "number": 8,
        "text": " ip address 10.1.7.2 255.255.255.252",
        "annotated": " ip address 10.1.7.2 255.255.255.252",
        "key": null,
        "fields": []
      },
      {
        "number": 9,
        "text": "!",
        "annotated": "!",
        "key": null,
        "fields": []
      },
      {
        "number": 10,
        "text": "interface GigabitEthernet0/1",
        "annotated": "interface GigabitEthernet0/1",
        "key": null,
        "fields": []
      },
      {
        "number": 11,
        "text": " description to-R1",
        "annotated": " description to-R1",
        "key": null,
        "fields": []
      },
      {
        "number": 12,
        "text": " ip address 10.1.8.2 255.255.255.252",
        "annotated": " ip address 10.1.8.2 255.255.255.252",
        "key": null,
        "fields": []
      },
      {
        "number": 13,
        "text": "!",
        "annotated": "!",
        "key": null,
        "fields": []
      },
      {
        "number": 14,
        "text": "router bgp 65105",
        "annotated": "router bgp 65105",
        "key": null,
        "fields": []
      },
      {
        "number": 15,
        "text": " bgp router-id 192.0.2.1",
        "annotated": " bgp router-id 192.0.2.1",
        "key": null,
        "fields": []
      },
      {
        "number": 16,
        "text": " network 5.5.5.5 mask 255.255.255.255",
        "annotated": " network 5.5.5.5 mask 255.255.255.255",
        "key": null,
        "fields": []
      },
      {
        "number": 17,
        "text": " neighbor 10.1.7.1 remote-as 65103",
        "annotated": " neighbor 10.1.7.1 remote-as 65103",
        "key": null,
        "fields": []
      },
      {
        "number": 18,
        "text": " neighbor 10.1.7.1 route-map BLOCK_REIMPORT in",
        "annotated": " neighbor 10.1.7.1 route-map BLOCK_REIMPORT in",
        "key": null,
        "fields": []
      },
      {
        "number": 19,
        "text": " neighbor 10.1.7.1 route-map DC2_OUT_TO_R2 out",
        "annotated": " neighbor 10.1.7.1 route-map DC2_OUT_TO_R2 out",
        "key": null,
        "fields": []
      },
      {
        "number": 20,
        "text": " neighbor 10.1.7.1 send-community",
        "annotated": " neighbor 10.1.7.1 send-community",
        "key": null,
        "fields": []
      },
      {
        "number": 21,
        "text": " neighbor 10.1.8.1 remote-as 65102",
        "annotated": " neighbor 10.1.8.1 remote-as 65102",
        "key": null,
        "fields": []
      },
      {
        "number": 22,
        "text": " neighbor 10.1.8.1 route-map BLOCK_REIMPORT in",
        "annotated": " neighbor 10.1.8.1 route-map BLOCK_REIMPORT in",
        "key": null,
        "fields": []
      },
      {
        "number": 23,
        "text": " neighbor 10.1.8.1 send-community",
        "annotated": " neighbor 10.1.8.1 send-community",
        "key": null,
        "fields": []
      },
      {
        "number": 24,
        "text": "!",
        "annotated": "!",
        "key": null,
        "fields": []
      },
      {
        "number": 25,
        "text": "ip prefix-list TARGET seq 5 permit 5.5.5.5/32",
        "annotated": "[ip prefix-list](Config_dc2_RouteFilterList_TARGET__Line1) TARGET seq 5 [permit](Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__action) [5.5.5.5/32](Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__ip)",
        "key": "Config_dc2_RouteFilterList_TARGET__Line1",
        "fields": [
          "Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__action",
          "Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__enable",
          "Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__ip",
          "Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__length",
          "Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end",
          "Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_start"
        ]
      },
      {
        "number": 26,
        "text": "!",
        "annotated": "!",
        "key": null,
        "fields": []
      },
      {
        "number": 27,
        "text": "route-map BLOCK_REIMPORT deny 10",
        "annotated": "route-map BLOCK_REIMPORT deny 10",
        "key": null,
        "fields": []
      },
      {
        "number": 28,
        "text": " match ip address prefix-list TARGET",
        "annotated": " [match](Config_dc2_RoutingPolicy_BLOCK_REIMPORT__Seq10__Line1) ip address prefix-list TARGET",
        "key": "Config_dc2_RoutingPolicy_BLOCK_REIMPORT__Seq10__Line1",
        "fields": [
          "Config_dc2_RoutingPolicy_BLOCK_REIMPORT__Seq10__Line1__match_prefixlist_enable"
        ]
      },
      {
        "number": 29,
        "text": "!",
        "annotated": "!",
        "key": null,
        "fields": []
      },
      {
        "number": 30,
        "text": "route-map BLOCK_REIMPORT permit 20",
        "annotated": "route-map BLOCK_REIMPORT permit 20",
        "key": null,
        "fields": []
      },
      {
        "number": 31,
        "text": "!",
        "annotated": "!",
        "key": null,
        "fields": []
      },
      {
        "number": 32,
        "text": "route-map DC2_OUT_TO_R2 permit 10",
        "annotated": "route-map DC2_OUT_TO_R2 permit 10",
        "key": null,
        "fields": []
      },
      {
        "number": 33,
        "text": " match ip address prefix-list TARGET",
        "annotated": " [match](Config_dc2_RoutingPolicy_DC2_OUT_TO_R2__Seq10__Line1) ip address prefix-list TARGET",
        "key": "Config_dc2_RoutingPolicy_DC2_OUT_TO_R2__Seq10__Line1",
        "fields": [
          "Config_dc2_RoutingPolicy_DC2_OUT_TO_R2__Seq10__Line1__match_prefixlist_enable"
        ]
      },
      {
        "number": 34,
        "text": " set community 65103:10 additive",
        "annotated": " [set community](Config_dc2_RoutingPolicy_DC2_OUT_TO_R2__Seq10__Line2) [65103:10](Config_dc2_RoutingPolicy_DC2_OUT_TO_R2__Seq10__Line2__add_community_65103_10__community) additive",
        "key": "Config_dc2_RoutingPolicy_DC2_OUT_TO_R2__Seq10__Line2",
        "fields": [
          "Config_dc2_RoutingPolicy_DC2_OUT_TO_R2__Seq10__Line2__add_community_65103_10__community",
          "Config_dc2_RoutingPolicy_DC2_OUT_TO_R2__Seq10__Line2__add_community_enable"
        ]
      },
      {
        "number": 35,
        "text": "!",
        "annotated": "!",
        "key": null,
        "fields": []
      },
      {
        "number": 36,
        "text": "route-map DC2_OUT_TO_R2 permit 20",
        "annotated": "route-map DC2_OUT_TO_R2 permit 20",
        "key": null,
        "fields": []
      },
      {
        "number": 37,
        "text": "!",
        "annotated": "!",
        "key": null,
        "fields": []
      }
    ]
  },
  "configs_summary": {
    "r1": [
      {
        "number": 1,
        "text": "!!! Summary of BGP policies on R1 (AS 65102, Router-ID 192.0.2.3) !!!",
        "annotated": "!!! Summary of BGP policies on R1 (AS 65102, Router-ID 192.0.2.3) !!!",
        "key": null,
        "fields": []
      },
      {
        "number": 2,
        "text": "! Import policies: R1_IN_FROM_DC1 (R1 <- DC1), R1_IN_FROM_DC2 (R1 <- DC2)",
        "annotated": "! Import policies: R1_IN_FROM_DC1 (R1 <- DC1), R1_IN_FROM_DC2 (R1 <- DC2)",
        "key": null,
        "fields": []
      },
      {
        "number": 3,
        "text": "! Export policies: (none)",
        "annotated": "! Export policies: (none)",
        "key": null,
        "fields": []
      },
      {
        "number": 4,
        "text": "!",
        "annotated": "!",
        "key": null,
        "fields": []
      },
      {
        "number": 5,
        "text": "!!! BGP import policy on R1 from DC1 (R1 <- DC1) !!!",
        "annotated": "!!! BGP import policy on R1 from DC1 (R1 <- DC1) !!!",
        "key": null,
        "fields": []
      },
      {
        "number": 6,
        "text": "route-map R1_IN_FROM_DC1 permit 10",
        "annotated": "route-map R1_IN_FROM_DC1 permit 10",
        "key": null,
        "fields": []
      },
      {
        "number": 7,
        "text": " set local-preference 200",
        "annotated": " [set local-preference](Config_r1_RoutingPolicy_R1_IN_FROM_DC1__Seq10__Line1) [200](Config_r1_RoutingPolicy_R1_IN_FROM_DC1__Seq10__Line1__set_localpreference_200)",
        "key": "Config_r1_RoutingPolicy_R1_IN_FROM_DC1__Seq10__Line1",
        "fields": [
          "Config_r1_RoutingPolicy_R1_IN_FROM_DC1__Seq10__Line1__set_localpreference_200"
        ]
      },
      {
        "number": 8,
        "text": "!",
        "annotated": "!",
        "key": null,
        "fields": []
      },
      {
        "number": 9,
        "text": "!!! BGP import policy on R1 from DC2 (R1 <- DC2) !!!",
        "annotated": "!!! BGP import policy on R1 from DC2 (R1 <- DC2) !!!",
        "key": null,
        "fields": []
      },
      {
        "number": 10,
        "text": "route-map R1_IN_FROM_DC2 permit 10",
        "annotated": "route-map R1_IN_FROM_DC2 permit 10",
        "key": null,
        "fields": []
      },
      {
        "number": 11,
        "text": " set local-preference 150",
        "annotated": " [set local-preference](Config_r1_RoutingPolicy_R1_IN_FROM_DC2__Seq10__Line1) [150](Config_r1_RoutingPolicy_R1_IN_FROM_DC2__Seq10__Line1__set_localpreference_150)",
        "key": "Config_r1_RoutingPolicy_R1_IN_FROM_DC2__Seq10__Line1",
        "fields": [
          "Config_r1_RoutingPolicy_R1_IN_FROM_DC2__Seq10__Line1__set_localpreference_150"
        ]
      },
      {
        "number": 12,
        "text": " set as-path prepend 65105",
        "annotated": " [set as-path prepend](Config_r1_RoutingPolicy_R1_IN_FROM_DC2__Seq10__Line2) [65105](Config_r1_RoutingPolicy_R1_IN_FROM_DC2__Seq10__Line2__prepend_aspath_cost)",
        "key": "Config_r1_RoutingPolicy_R1_IN_FROM_DC2__Seq10__Line2",
        "fields": [
          "Config_r1_RoutingPolicy_R1_IN_FROM_DC2__Seq10__Line2__prepend_aspath_cost",
          "Config_r1_RoutingPolicy_R1_IN_FROM_DC2__Seq10__Line2__prepend_aspath_enable"
        ]
      },
      {
        "number": 13,
        "text": "!",
        "annotated": "!",
        "key": null,
        "fields": []
      }
    ],
    "r2": [
      {
        "number": 1,
        "text": "!!! Summary of BGP policies on R2 (AS 65103, Router-ID 192.0.2.4) !!!",
        "annotated": "!!! Summary of BGP policies on R2 (AS 65103, Router-ID 192.0.2.4) !!!",
        "key": null,
        "fields": []
      },
      {
        "number": 2,
        "text": "! Import policies: R2_IN_FROM_DC2 (R2 <- DC2)",
        "annotated": "! Import policies: R2_IN_FROM_DC2 (R2 <- DC2)",
        "key": null,
        "fields": []
      },
      {
        "number": 3,
        "text": "! Export policies: (none)",
        "annotated": "! Export policies: (none)",
        "key": null,
        "fields": []
      },
      {
        "number": 4,
        "text": "!",
        "annotated": "!",
        "key": null,
        "fields": []
      },
      {
        "number": 5,
        "text": "!!! Community-list definitions on R2 !!!",
        "annotated": "!!! Community-list definitions on R2 !!!",
        "key": null,
        "fields": []
      },
      {
        "number": 6,
        "text": "ip community-list standard PREPEND_DC2 permit 65103:10",
        "annotated": "[ip community-list](Config_r2_CommunityList_PREPEND_DC2__Line1) standard PREPEND_DC2 [permit](Config_r2_CommunityList_PREPEND_DC2__Line1__action) [65103:10](Config_r2_CommunityList_PREPEND_DC2__Line1__65103_10__community)",
        "key": "Config_r2_CommunityList_PREPEND_DC2__Line1",
        "fields": [
          "Config_r2_CommunityList_PREPEND_DC2__Line1__65103_10__community",
          "Config_r2_CommunityList_PREPEND_DC2__Line1__action",
          "Config_r2_CommunityList_PREPEND_DC2__Line1__enable"
        ]
      },
      {
        "number": 7,
        "text": "!",
        "annotated": "!",
        "key": null,
        "fields": []
      },
      {
        "number": 8,
        "text": "!!! BGP import policy on R2 from DC2 (R2 <- DC2) !!!",
        "annotated": "!!! BGP import policy on R2 from DC2 (R2 <- DC2) !!!",
        "key": null,
        "fields": []
      },
      {
        "number": 9,
        "text": "route-map R2_IN_FROM_DC2 permit 10",
        "annotated": "route-map R2_IN_FROM_DC2 permit 10",
        "key": null,
        "fields": []
      },
      {
        "number": 10,
        "text": " match community PREPEND_DC2",
        "annotated": " [match](Config_r2_RoutingPolicy_R2_IN_FROM_DC2__Seq10__Line1) community PREPEND_DC2",
        "key": "Config_r2_RoutingPolicy_R2_IN_FROM_DC2__Seq10__Line1",
        "fields": [
          "Config_r2_RoutingPolicy_R2_IN_FROM_DC2__Seq10__Line1__match_community_list_enable"
        ]
      },
      {
        "number": 11,
        "text": " set as-path prepend 65105",
        "annotated": " [set as-path prepend](Config_r2_RoutingPolicy_R2_IN_FROM_DC2__Seq10__Line2) [65105](Config_r2_RoutingPolicy_R2_IN_FROM_DC2__Seq10__Line2__prepend_aspath_cost)",
        "key": "Config_r2_RoutingPolicy_R2_IN_FROM_DC2__Seq10__Line2",
        "fields": [
          "Config_r2_RoutingPolicy_R2_IN_FROM_DC2__Seq10__Line2__prepend_aspath_cost",
          "Config_r2_RoutingPolicy_R2_IN_FROM_DC2__Seq10__Line2__prepend_aspath_enable"
        ]
      },
      {
        "number": 12,
        "text": "!",
        "annotated": "!",
        "key": null,
        "fields": []
      },
      {
        "number": 13,
        "text": "route-map R2_IN_FROM_DC2 permit 20",
        "annotated": "route-map R2_IN_FROM_DC2 permit 20",
        "key": null,
        "fields": []
      },
      {
        "number": 14,
        "text": "!",
        "annotated": "!",
        "key": null,
        "fields": []
      }
    ],
    "dc1": [
      {
        "number": 1,
        "text": "!!! Summary of BGP policies on DC1 (AS 65104, Router-ID 192.0.2.5) !!!",
        "annotated": "!!! Summary of BGP policies on DC1 (AS 65104, Router-ID 192.0.2.5) !!!",
        "key": null,
        "fields": []
      },
      {
        "number": 2,
        "text": "! Originate 5.5.5.5/32: redistribute connected route-map ORIGINATE (Origin: Incomplete)",
        "annotated": "! Originate 5.5.5.5/32: redistribute connected route-map ORIGINATE (Origin: Incomplete)",
        "key": null,
        "fields": []
      },
      {
        "number": 3,
        "text": "! Import policies: BLOCK_REIMPORT (DC1 <- R0, R1, R2)",
        "annotated": "! Import policies: BLOCK_REIMPORT (DC1 <- R0, R1, R2)",
        "key": null,
        "fields": []
      },
      {
        "number": 4,
        "text": "! Export policies: (none)",
        "annotated": "! Export policies: (none)",
        "key": null,
        "fields": []
      },
      {
        "number": 5,
        "text": "!",
        "annotated": "!",
        "key": null,
        "fields": []
      },
      {
        "number": 6,
        "text": "!!! Prefix-list definitions on DC1 !!!",
        "annotated": "!!! Prefix-list definitions on DC1 !!!",
        "key": null,
        "fields": []
      },
      {
        "number": 7,
        "text": "ip prefix-list TARGET seq 5 permit 5.5.5.5/32",
        "annotated": "[ip prefix-list](Config_dc1_RouteFilterList_TARGET__Line1) TARGET seq 5 [permit](Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__action) [5.5.5.5/32](Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__ip)",
        "key": "Config_dc1_RouteFilterList_TARGET__Line1",
        "fields": [
          "Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__action",
          "Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__enable",
          "Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__ip",
          "Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__length",
          "Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end",
          "Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_start"
        ]
      },
      {
        "number": 8,
        "text": "!",
        "annotated": "!",
        "key": null,
        "fields": []
      },
      {
        "number": 9,
        "text": "!!! BGP route origination policy on DC1 !!!",
        "annotated": "!!! BGP route origination policy on DC1 !!!",
        "key": null,
        "fields": []
      },
      {
        "number": 10,
        "text": "route-map ORIGINATE permit 10",
        "annotated": "route-map ORIGINATE permit 10",
        "key": null,
        "fields": []
      },
      {
        "number": 11,
        "text": " match ip address prefix-list TARGET",
        "annotated": " [match](Config_dc1_RoutingPolicy_ORIGINATE__Seq10__Line1) ip address prefix-list TARGET",
        "key": "Config_dc1_RoutingPolicy_ORIGINATE__Seq10__Line1",
        "fields": [
          "Config_dc1_RoutingPolicy_ORIGINATE__Seq10__Line1__match_prefixlist_enable"
        ]
      },
      {
        "number": 12,
        "text": "!",
        "annotated": "!",
        "key": null,
        "fields": []
      },
      {
        "number": 13,
        "text": "!!! BGP import policy on DC1 from R0, R1, R2 (DC1 <- R0, R1, R2) !!!",
        "annotated": "!!! BGP import policy on DC1 from R0, R1, R2 (DC1 <- R0, R1, R2) !!!",
        "key": null,
        "fields": []
      },
      {
        "number": 14,
        "text": "route-map BLOCK_REIMPORT deny 10",
        "annotated": "route-map BLOCK_REIMPORT deny 10",
        "key": null,
        "fields": []
      },
      {
        "number": 15,
        "text": " match ip address prefix-list TARGET",
        "annotated": " [match](Config_dc1_RoutingPolicy_BLOCK_REIMPORT__Seq10__Line1) ip address prefix-list TARGET",
        "key": "Config_dc1_RoutingPolicy_BLOCK_REIMPORT__Seq10__Line1",
        "fields": [
          "Config_dc1_RoutingPolicy_BLOCK_REIMPORT__Seq10__Line1__match_prefixlist_enable"
        ]
      },
      {
        "number": 16,
        "text": "!",
        "annotated": "!",
        "key": null,
        "fields": []
      },
      {
        "number": 17,
        "text": "route-map BLOCK_REIMPORT permit 20",
        "annotated": "route-map BLOCK_REIMPORT permit 20",
        "key": null,
        "fields": []
      },
      {
        "number": 18,
        "text": "!",
        "annotated": "!",
        "key": null,
        "fields": []
      }
    ],
    "dc2": [
      {
        "number": 1,
        "text": "!!! Summary of BGP policies on DC2 (AS 65105, Router-ID 192.0.2.1) !!!",
        "annotated": "!!! Summary of BGP policies on DC2 (AS 65105, Router-ID 192.0.2.1) !!!",
        "key": null,
        "fields": []
      },
      {
        "number": 2,
        "text": "! Originate 5.5.5.5/32: network 5.5.5.5/32 (Origin: IGP)",
        "annotated": "! Originate 5.5.5.5/32: network 5.5.5.5/32 (Origin: IGP)",
        "key": null,
        "fields": []
      },
      {
        "number": 3,
        "text": "! Import policies: BLOCK_REIMPORT (DC2 <- R2, R1)",
        "annotated": "! Import policies: BLOCK_REIMPORT (DC2 <- R2, R1)",
        "key": null,
        "fields": []
      },
      {
        "number": 4,
        "text": "! Export policies: DC2_OUT_TO_R2 (DC2 -> R2)",
        "annotated": "! Export policies: DC2_OUT_TO_R2 (DC2 -> R2)",
        "key": null,
        "fields": []
      },
      {
        "number": 5,
        "text": "!",
        "annotated": "!",
        "key": null,
        "fields": []
      },
      {
        "number": 6,
        "text": "!!! Prefix-list definitions on DC2 !!!",
        "annotated": "!!! Prefix-list definitions on DC2 !!!",
        "key": null,
        "fields": []
      },
      {
        "number": 7,
        "text": "ip prefix-list TARGET seq 5 permit 5.5.5.5/32",
        "annotated": "[ip prefix-list](Config_dc2_RouteFilterList_TARGET__Line1) TARGET seq 5 [permit](Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__action) [5.5.5.5/32](Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__ip)",
        "key": "Config_dc2_RouteFilterList_TARGET__Line1",
        "fields": [
          "Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__action",
          "Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__enable",
          "Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__ip",
          "Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__length",
          "Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end",
          "Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_start"
        ]
      },
      {
        "number": 8,
        "text": "!",
        "annotated": "!",
        "key": null,
        "fields": []
      },
      {
        "number": 9,
        "text": "!!! BGP import policy on DC2 from R2, R1 (DC2 <- R2, R1) !!!",
        "annotated": "!!! BGP import policy on DC2 from R2, R1 (DC2 <- R2, R1) !!!",
        "key": null,
        "fields": []
      },
      {
        "number": 10,
        "text": "route-map BLOCK_REIMPORT deny 10",
        "annotated": "route-map BLOCK_REIMPORT deny 10",
        "key": null,
        "fields": []
      },
      {
        "number": 11,
        "text": " match ip address prefix-list TARGET",
        "annotated": " [match](Config_dc2_RoutingPolicy_BLOCK_REIMPORT__Seq10__Line1) ip address prefix-list TARGET",
        "key": "Config_dc2_RoutingPolicy_BLOCK_REIMPORT__Seq10__Line1",
        "fields": [
          "Config_dc2_RoutingPolicy_BLOCK_REIMPORT__Seq10__Line1__match_prefixlist_enable"
        ]
      },
      {
        "number": 12,
        "text": "!",
        "annotated": "!",
        "key": null,
        "fields": []
      },
      {
        "number": 13,
        "text": "route-map BLOCK_REIMPORT permit 20",
        "annotated": "route-map BLOCK_REIMPORT permit 20",
        "key": null,
        "fields": []
      },
      {
        "number": 14,
        "text": "!",
        "annotated": "!",
        "key": null,
        "fields": []
      },
      {
        "number": 15,
        "text": "!!! BGP export policy on DC2 to R2 (DC2 -> R2) !!!",
        "annotated": "!!! BGP export policy on DC2 to R2 (DC2 -> R2) !!!",
        "key": null,
        "fields": []
      },
      {
        "number": 16,
        "text": "route-map DC2_OUT_TO_R2 permit 10",
        "annotated": "route-map DC2_OUT_TO_R2 permit 10",
        "key": null,
        "fields": []
      },
      {
        "number": 17,
        "text": " match ip address prefix-list TARGET",
        "annotated": " [match](Config_dc2_RoutingPolicy_DC2_OUT_TO_R2__Seq10__Line1) ip address prefix-list TARGET",
        "key": "Config_dc2_RoutingPolicy_DC2_OUT_TO_R2__Seq10__Line1",
        "fields": [
          "Config_dc2_RoutingPolicy_DC2_OUT_TO_R2__Seq10__Line1__match_prefixlist_enable"
        ]
      },
      {
        "number": 18,
        "text": " set community 65103:10 additive",
        "annotated": " [set community](Config_dc2_RoutingPolicy_DC2_OUT_TO_R2__Seq10__Line2) [65103:10](Config_dc2_RoutingPolicy_DC2_OUT_TO_R2__Seq10__Line2__add_community_65103_10__community) additive",
        "key": "Config_dc2_RoutingPolicy_DC2_OUT_TO_R2__Seq10__Line2",
        "fields": [
          "Config_dc2_RoutingPolicy_DC2_OUT_TO_R2__Seq10__Line2__add_community_65103_10__community",
          "Config_dc2_RoutingPolicy_DC2_OUT_TO_R2__Seq10__Line2__add_community_enable"
        ]
      },
      {
        "number": 19,
        "text": "!",
        "annotated": "!",
        "key": null,
        "fields": []
      },
      {
        "number": 20,
        "text": "route-map DC2_OUT_TO_R2 permit 20",
        "annotated": "route-map DC2_OUT_TO_R2 permit 20",
        "key": null,
        "fields": []
      },
      {
        "number": 21,
        "text": "!",
        "annotated": "!",
        "key": null,
        "fields": []
      }
    ]
  },
  "display": {
    "devices": {
      "r1": {
        "fields": {
          "Config_r1_RoutingPolicy_R1_IN_FROM_DC1__Seq10__Line1__set_localpreference_200": {
            "target": "Config_r1_RoutingPolicy_R1_IN_FROM_DC1__Seq10__Line1__set_localpreference_200",
            "owner": "r1",
            "level": "field",
            "configs": [
              "Config_r1_RoutingPolicy_R1_IN_FROM_DC1__Seq10__Line1__set_localpreference_200"
            ],
            "display": "150 – 4294967295",
            "formula": "(>= Config_r1_RoutingPolicy_R1_IN_FROM_DC1__Seq10__Line1__set_localpreference_200 150) AND (<= Config_r1_RoutingPolicy_R1_IN_FROM_DC1__Seq10__Line1__set_localpreference_200 4294967295)",
            "unrestricted": false,
            "availability": "constrained",
            "relaxed_vs_stage4": false,
            "strictly_relaxed_vs_stage4": false,
            "stage4_display": null,
            "stage4_formula": null,
            "roles": [
              "protect"
            ],
            "contention_badges": [
              "Protect at R1"
            ],
            "contention_points": [
              {
                "role": "protect",
                "kind": "protect_on_path",
                "badge": "Protect at R1",
                "config_owner": "r1",
                "verification_device": "r1",
                "at_router": "r1",
                "via_router": null,
                "good_path": [
                  "dc1",
                  "r1",
                  "r0"
                ],
                "good_path_label": "DC1 → R1 → R0",
                "rival_hops": [],
                "rival_hops_label": "",
                "good_route_attrs": {},
                "good_route_summary": "",
                "rival_route_attrs": {},
                "rival_route_summary": "",
                "branch_name": "r1-dc1",
                "provenance_id": "provenance-v1-dacfa32d78994d2a",
                "subcase": "on_path_stage3",
                "method": "on_path_stage3"
              }
            ],
            "provenance": {
              "constraint_provenance": [
                {
                  "formula": "(>= Config_r1_RoutingPolicy_R1_IN_FROM_DC1__Seq10__Line1__set_localpreference_200 150)",
                  "scope": "exact_atom",
                  "sources": [
                    {
                      "provenance_id": "provenance-v1-dacfa32d78994d2a",
                      "tagged_provenance_id": "provenance-v1-dacfa32d78994d2a@r0_r1_dc1",
                      "verification_device": "r1",
                      "branch_name": "r1-dc1",
                      "role": "protect",
                      "method": "on_path_stage3",
                      "path_id": "r0_r1_dc1"
                    }
                  ]
                },
                {
                  "formula": "(<= Config_r1_RoutingPolicy_R1_IN_FROM_DC1__Seq10__Line1__set_localpreference_200 4294967295)",
                  "scope": "exact_atom",
                  "sources": [
                    {
                      "provenance_id": "provenance-v1-dacfa32d78994d2a",
                      "tagged_provenance_id": "provenance-v1-dacfa32d78994d2a@r0_r1_dc1",
                      "verification_device": "r1",
                      "branch_name": "r1-dc1",
                      "role": "protect",
                      "method": "on_path_stage3",
                      "path_id": "r0_r1_dc1"
                    }
                  ]
                }
              ],
              "binding_obligations": [
                {
                  "provenance_id": "provenance-v1-dacfa32d78994d2a",
                  "verification_device": "r1",
                  "branch_name": "r1-dc1",
                  "role": "protect",
                  "method": "on_path_stage3",
                  "display": "150 – 4294967295",
                  "formula": "(>= Config_r1_RoutingPolicy_R1_IN_FROM_DC1__Seq10__Line1__set_localpreference_200 150) AND (<= Config_r1_RoutingPolicy_R1_IN_FROM_DC1__Seq10__Line1__set_localpreference_200 4294967295)",
                  "peer_subcases": []
                }
              ]
            },
            "audit": null
          },
          "Config_r1_RoutingPolicy_R1_IN_FROM_DC2__Seq10__Line1__set_localpreference_150": {
            "target": "Config_r1_RoutingPolicy_R1_IN_FROM_DC2__Seq10__Line1__set_localpreference_150",
            "owner": "r1",
            "level": "field",
            "configs": [
              "Config_r1_RoutingPolicy_R1_IN_FROM_DC2__Seq10__Line1__set_localpreference_150"
            ],
            "display": "0 – 200",
            "formula": "(>= Config_r1_RoutingPolicy_R1_IN_FROM_DC2__Seq10__Line1__set_localpreference_150 0) AND (<= Config_r1_RoutingPolicy_R1_IN_FROM_DC2__Seq10__Line1__set_localpreference_150 200)",
            "unrestricted": false,
            "availability": "constrained",
            "relaxed_vs_stage4": false,
            "strictly_relaxed_vs_stage4": false,
            "stage4_display": null,
            "stage4_formula": null,
            "roles": [
              "protect"
            ],
            "contention_badges": [
              "Protect at R1"
            ],
            "contention_points": [
              {
                "role": "protect",
                "kind": "protect_on_path",
                "badge": "Protect at R1",
                "config_owner": "r1",
                "verification_device": "r1",
                "at_router": "r1",
                "via_router": null,
                "good_path": [
                  "dc1",
                  "r1",
                  "r0"
                ],
                "good_path_label": "DC1 → R1 → R0",
                "rival_hops": [],
                "rival_hops_label": "",
                "good_route_attrs": {},
                "good_route_summary": "",
                "rival_route_attrs": {},
                "rival_route_summary": "",
                "branch_name": "r1-dc1",
                "provenance_id": "provenance-v1-dacfa32d78994d2a",
                "subcase": "on_path_stage3",
                "method": "on_path_stage3"
              }
            ],
            "provenance": {
              "constraint_provenance": [
                {
                  "formula": "(>= Config_r1_RoutingPolicy_R1_IN_FROM_DC2__Seq10__Line1__set_localpreference_150 0)",
                  "scope": "exact_atom",
                  "sources": [
                    {
                      "provenance_id": "provenance-v1-dacfa32d78994d2a",
                      "tagged_provenance_id": "provenance-v1-dacfa32d78994d2a@r0_r1_dc1",
                      "verification_device": "r1",
                      "branch_name": "r1-dc1",
                      "role": "protect",
                      "method": "on_path_stage3",
                      "path_id": "r0_r1_dc1"
                    }
                  ]
                },
                {
                  "formula": "(<= Config_r1_RoutingPolicy_R1_IN_FROM_DC2__Seq10__Line1__set_localpreference_150 200)",
                  "scope": "exact_atom",
                  "sources": [
                    {
                      "provenance_id": "provenance-v1-dacfa32d78994d2a",
                      "tagged_provenance_id": "provenance-v1-dacfa32d78994d2a@r0_r1_dc1",
                      "verification_device": "r1",
                      "branch_name": "r1-dc1",
                      "role": "protect",
                      "method": "on_path_stage3",
                      "path_id": "r0_r1_dc1"
                    }
                  ]
                }
              ],
              "binding_obligations": [
                {
                  "provenance_id": "provenance-v1-dacfa32d78994d2a",
                  "verification_device": "r1",
                  "branch_name": "r1-dc1",
                  "role": "protect",
                  "method": "on_path_stage3",
                  "display": "0 – 200",
                  "formula": "(>= Config_r1_RoutingPolicy_R1_IN_FROM_DC2__Seq10__Line1__set_localpreference_150 0) AND (<= Config_r1_RoutingPolicy_R1_IN_FROM_DC2__Seq10__Line1__set_localpreference_150 200)",
                  "peer_subcases": []
                }
              ]
            },
            "audit": null
          },
          "Config_r1_RoutingPolicy_R1_IN_FROM_DC2__Seq10__Line2__prepend_aspath_cost": {
            "target": "Config_r1_RoutingPolicy_R1_IN_FROM_DC2__Seq10__Line2__prepend_aspath_cost",
            "owner": "r1",
            "level": "field",
            "configs": [
              "Config_r1_RoutingPolicy_R1_IN_FROM_DC2__Seq10__Line2__prepend_aspath_cost"
            ],
            "display": "count ≥ 1",
            "formula": "(>= Config_r1_RoutingPolicy_R1_IN_FROM_DC2__Seq10__Line2__prepend_aspath_cost 1)",
            "unrestricted": false,
            "availability": "constrained",
            "relaxed_vs_stage4": false,
            "strictly_relaxed_vs_stage4": false,
            "stage4_display": null,
            "stage4_formula": null,
            "roles": [
              "block"
            ],
            "contention_badges": [
              "Block at R0"
            ],
            "contention_points": [
              {
                "role": "block",
                "kind": "block_on_path_peer",
                "badge": "Block at R0",
                "config_owner": "r1",
                "verification_device": "r1",
                "at_router": "r0",
                "via_router": null,
                "good_path": [
                  "dc1",
                  "r2",
                  "r0"
                ],
                "good_path_label": "DC1 → R2 → R0",
                "rival_hops": [
                  "dc2",
                  "r1",
                  "r0"
                ],
                "rival_hops_label": "DC2 → R1 → R0",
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
                "branch_name": "r1-dc2",
                "provenance_id": "provenance-v1-5e78017a78c93247",
                "subcase": "subcase_2c_on_path",
                "method": "ag_general_qe:symbolic-line-specialization"
              }
            ],
            "provenance": {
              "constraint_provenance": [
                {
                  "formula": "(>= Config_r1_RoutingPolicy_R1_IN_FROM_DC2__Seq10__Line2__prepend_aspath_cost 1)",
                  "scope": "exact_atom",
                  "sources": [
                    {
                      "provenance_id": "provenance-v1-5e78017a78c93247",
                      "tagged_provenance_id": "provenance-v1-5e78017a78c93247@r0_r2_dc1",
                      "verification_device": "r1",
                      "branch_name": "r1-dc2",
                      "role": "block",
                      "method": "ag_general_qe:symbolic-line-specialization",
                      "path_id": "r0_r2_dc1"
                    }
                  ]
                }
              ],
              "binding_obligations": [
                {
                  "provenance_id": "provenance-v1-5e78017a78c93247",
                  "verification_device": "r1",
                  "branch_name": "r1-dc2",
                  "role": "block",
                  "method": "ag_general_qe:symbolic-line-specialization",
                  "display": "count ≥ 1",
                  "formula": "(>= Config_r1_RoutingPolicy_R1_IN_FROM_DC2__Seq10__Line2__prepend_aspath_cost 1)",
                  "peer_subcases": [
                    "dc1:subcase_2a_link_down",
                    "dc2:subcase_2b_import_blocked",
                    "r0:subcase_2c_on_path"
                  ]
                }
              ]
            },
            "audit": null
          },
          "Config_r1_RoutingPolicy_R1_IN_FROM_DC2__Seq10__Line2__prepend_aspath_enable": {
            "target": "Config_r1_RoutingPolicy_R1_IN_FROM_DC2__Seq10__Line2__prepend_aspath_enable",
            "owner": "r1",
            "level": "field",
            "configs": [
              "Config_r1_RoutingPolicy_R1_IN_FROM_DC2__Seq10__Line2__prepend_aspath_enable"
            ],
            "display": "Enabled",
            "formula": "Config_r1_RoutingPolicy_R1_IN_FROM_DC2__Seq10__Line2__prepend_aspath_enable",
            "unrestricted": false,
            "availability": "constrained",
            "relaxed_vs_stage4": false,
            "strictly_relaxed_vs_stage4": false,
            "stage4_display": null,
            "stage4_formula": null,
            "roles": [
              "block"
            ],
            "contention_badges": [
              "Block at R0"
            ],
            "contention_points": [
              {
                "role": "block",
                "kind": "block_on_path_peer",
                "badge": "Block at R0",
                "config_owner": "r1",
                "verification_device": "r1",
                "at_router": "r0",
                "via_router": null,
                "good_path": [
                  "dc1",
                  "r2",
                  "r0"
                ],
                "good_path_label": "DC1 → R2 → R0",
                "rival_hops": [
                  "dc2",
                  "r1",
                  "r0"
                ],
                "rival_hops_label": "DC2 → R1 → R0",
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
                "branch_name": "r1-dc2",
                "provenance_id": "provenance-v1-5e78017a78c93247",
                "subcase": "subcase_2c_on_path",
                "method": "ag_general_qe:symbolic-line-specialization"
              }
            ],
            "provenance": {
              "constraint_provenance": [
                {
                  "formula": "Config_r1_RoutingPolicy_R1_IN_FROM_DC2__Seq10__Line2__prepend_aspath_enable",
                  "scope": "exact_atom",
                  "sources": [
                    {
                      "provenance_id": "provenance-v1-5e78017a78c93247",
                      "tagged_provenance_id": "provenance-v1-5e78017a78c93247@r0_r2_dc1",
                      "verification_device": "r1",
                      "branch_name": "r1-dc2",
                      "role": "block",
                      "method": "ag_general_qe:symbolic-line-specialization",
                      "path_id": "r0_r2_dc1"
                    }
                  ]
                }
              ],
              "binding_obligations": [
                {
                  "provenance_id": "provenance-v1-5e78017a78c93247",
                  "verification_device": "r1",
                  "branch_name": "r1-dc2",
                  "role": "block",
                  "method": "ag_general_qe:symbolic-line-specialization",
                  "display": "Enabled",
                  "formula": "Config_r1_RoutingPolicy_R1_IN_FROM_DC2__Seq10__Line2__prepend_aspath_enable",
                  "peer_subcases": [
                    "dc1:subcase_2a_link_down",
                    "dc2:subcase_2b_import_blocked",
                    "r0:subcase_2c_on_path"
                  ]
                }
              ]
            },
            "audit": null
          }
        },
        "lines": {
          "Config_r1_RoutingPolicy_R1_IN_FROM_DC1__Seq10__Line1": {
            "target": "Config_r1_RoutingPolicy_R1_IN_FROM_DC1__Seq10__Line1",
            "owner": "r1",
            "level": "line",
            "configs": [
              "Config_r1_RoutingPolicy_R1_IN_FROM_DC1__Seq10__Line1__set_localpreference_200"
            ],
            "display": "150 – 4294967295",
            "formula": "(>= Config_r1_RoutingPolicy_R1_IN_FROM_DC1__Seq10__Line1__set_localpreference_200 150) AND (<= Config_r1_RoutingPolicy_R1_IN_FROM_DC1__Seq10__Line1__set_localpreference_200 4294967295)",
            "unrestricted": false,
            "availability": "constrained",
            "relaxed_vs_stage4": false,
            "strictly_relaxed_vs_stage4": false,
            "stage4_display": null,
            "stage4_formula": null,
            "roles": [
              "protect"
            ],
            "contention_badges": [
              "Protect at R1"
            ],
            "contention_points": [
              {
                "role": "protect",
                "kind": "protect_on_path",
                "badge": "Protect at R1",
                "config_owner": "r1",
                "verification_device": "r1",
                "at_router": "r1",
                "via_router": null,
                "good_path": [
                  "dc1",
                  "r1",
                  "r0"
                ],
                "good_path_label": "DC1 → R1 → R0",
                "rival_hops": [],
                "rival_hops_label": "",
                "good_route_attrs": {},
                "good_route_summary": "",
                "rival_route_attrs": {},
                "rival_route_summary": "",
                "branch_name": "r1-dc1",
                "provenance_id": "provenance-v1-dacfa32d78994d2a",
                "subcase": "on_path_stage3",
                "method": "on_path_stage3"
              }
            ],
            "provenance": {
              "constraint_provenance": [
                {
                  "formula": "(>= Config_r1_RoutingPolicy_R1_IN_FROM_DC1__Seq10__Line1__set_localpreference_200 150)",
                  "scope": "exact_atom",
                  "sources": [
                    {
                      "provenance_id": "provenance-v1-dacfa32d78994d2a",
                      "tagged_provenance_id": "provenance-v1-dacfa32d78994d2a@r0_r1_dc1",
                      "verification_device": "r1",
                      "branch_name": "r1-dc1",
                      "role": "protect",
                      "method": "on_path_stage3",
                      "path_id": "r0_r1_dc1"
                    }
                  ]
                },
                {
                  "formula": "(<= Config_r1_RoutingPolicy_R1_IN_FROM_DC1__Seq10__Line1__set_localpreference_200 4294967295)",
                  "scope": "exact_atom",
                  "sources": [
                    {
                      "provenance_id": "provenance-v1-dacfa32d78994d2a",
                      "tagged_provenance_id": "provenance-v1-dacfa32d78994d2a@r0_r1_dc1",
                      "verification_device": "r1",
                      "branch_name": "r1-dc1",
                      "role": "protect",
                      "method": "on_path_stage3",
                      "path_id": "r0_r1_dc1"
                    }
                  ]
                }
              ],
              "binding_obligations": [
                {
                  "provenance_id": "provenance-v1-dacfa32d78994d2a",
                  "verification_device": "r1",
                  "branch_name": "r1-dc1",
                  "role": "protect",
                  "method": "on_path_stage3",
                  "display": "150 – 4294967295",
                  "formula": "(>= Config_r1_RoutingPolicy_R1_IN_FROM_DC1__Seq10__Line1__set_localpreference_200 150) AND (<= Config_r1_RoutingPolicy_R1_IN_FROM_DC1__Seq10__Line1__set_localpreference_200 4294967295)",
                  "peer_subcases": []
                }
              ]
            },
            "audit": null
          },
          "Config_r1_RoutingPolicy_R1_IN_FROM_DC2__Seq10__Line1": {
            "target": "Config_r1_RoutingPolicy_R1_IN_FROM_DC2__Seq10__Line1",
            "owner": "r1",
            "level": "line",
            "configs": [
              "Config_r1_RoutingPolicy_R1_IN_FROM_DC2__Seq10__Line1__set_localpreference_150"
            ],
            "display": "0 – 200",
            "formula": "(>= Config_r1_RoutingPolicy_R1_IN_FROM_DC2__Seq10__Line1__set_localpreference_150 0) AND (<= Config_r1_RoutingPolicy_R1_IN_FROM_DC2__Seq10__Line1__set_localpreference_150 200)",
            "unrestricted": false,
            "availability": "constrained",
            "relaxed_vs_stage4": false,
            "strictly_relaxed_vs_stage4": false,
            "stage4_display": null,
            "stage4_formula": null,
            "roles": [
              "protect"
            ],
            "contention_badges": [
              "Protect at R1"
            ],
            "contention_points": [
              {
                "role": "protect",
                "kind": "protect_on_path",
                "badge": "Protect at R1",
                "config_owner": "r1",
                "verification_device": "r1",
                "at_router": "r1",
                "via_router": null,
                "good_path": [
                  "dc1",
                  "r1",
                  "r0"
                ],
                "good_path_label": "DC1 → R1 → R0",
                "rival_hops": [],
                "rival_hops_label": "",
                "good_route_attrs": {},
                "good_route_summary": "",
                "rival_route_attrs": {},
                "rival_route_summary": "",
                "branch_name": "r1-dc1",
                "provenance_id": "provenance-v1-dacfa32d78994d2a",
                "subcase": "on_path_stage3",
                "method": "on_path_stage3"
              }
            ],
            "provenance": {
              "constraint_provenance": [
                {
                  "formula": "(>= Config_r1_RoutingPolicy_R1_IN_FROM_DC2__Seq10__Line1__set_localpreference_150 0)",
                  "scope": "exact_atom",
                  "sources": [
                    {
                      "provenance_id": "provenance-v1-dacfa32d78994d2a",
                      "tagged_provenance_id": "provenance-v1-dacfa32d78994d2a@r0_r1_dc1",
                      "verification_device": "r1",
                      "branch_name": "r1-dc1",
                      "role": "protect",
                      "method": "on_path_stage3",
                      "path_id": "r0_r1_dc1"
                    }
                  ]
                },
                {
                  "formula": "(<= Config_r1_RoutingPolicy_R1_IN_FROM_DC2__Seq10__Line1__set_localpreference_150 200)",
                  "scope": "exact_atom",
                  "sources": [
                    {
                      "provenance_id": "provenance-v1-dacfa32d78994d2a",
                      "tagged_provenance_id": "provenance-v1-dacfa32d78994d2a@r0_r1_dc1",
                      "verification_device": "r1",
                      "branch_name": "r1-dc1",
                      "role": "protect",
                      "method": "on_path_stage3",
                      "path_id": "r0_r1_dc1"
                    }
                  ]
                }
              ],
              "binding_obligations": [
                {
                  "provenance_id": "provenance-v1-dacfa32d78994d2a",
                  "verification_device": "r1",
                  "branch_name": "r1-dc1",
                  "role": "protect",
                  "method": "on_path_stage3",
                  "display": "0 – 200",
                  "formula": "(>= Config_r1_RoutingPolicy_R1_IN_FROM_DC2__Seq10__Line1__set_localpreference_150 0) AND (<= Config_r1_RoutingPolicy_R1_IN_FROM_DC2__Seq10__Line1__set_localpreference_150 200)",
                  "peer_subcases": []
                }
              ]
            },
            "audit": null
          },
          "Config_r1_RoutingPolicy_R1_IN_FROM_DC2__Seq10__Line2": {
            "target": "Config_r1_RoutingPolicy_R1_IN_FROM_DC2__Seq10__Line2",
            "owner": "r1",
            "level": "line",
            "configs": [
              "Config_r1_RoutingPolicy_R1_IN_FROM_DC2__Seq10__Line2__prepend_aspath_cost",
              "Config_r1_RoutingPolicy_R1_IN_FROM_DC2__Seq10__Line2__prepend_aspath_enable"
            ],
            "display": "Enabled · count ≥ 1",
            "formula": "(>= Config_r1_RoutingPolicy_R1_IN_FROM_DC2__Seq10__Line2__prepend_aspath_cost 1) AND Config_r1_RoutingPolicy_R1_IN_FROM_DC2__Seq10__Line2__prepend_aspath_enable",
            "unrestricted": false,
            "availability": "constrained",
            "relaxed_vs_stage4": false,
            "strictly_relaxed_vs_stage4": false,
            "stage4_display": null,
            "stage4_formula": null,
            "roles": [
              "block"
            ],
            "contention_badges": [
              "Block at R0"
            ],
            "contention_points": [
              {
                "role": "block",
                "kind": "block_on_path_peer",
                "badge": "Block at R0",
                "config_owner": "r1",
                "verification_device": "r1",
                "at_router": "r0",
                "via_router": null,
                "good_path": [
                  "dc1",
                  "r2",
                  "r0"
                ],
                "good_path_label": "DC1 → R2 → R0",
                "rival_hops": [
                  "dc2",
                  "r1",
                  "r0"
                ],
                "rival_hops_label": "DC2 → R1 → R0",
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
                "branch_name": "r1-dc2",
                "provenance_id": "provenance-v1-5e78017a78c93247",
                "subcase": "subcase_2c_on_path",
                "method": "ag_general_qe:symbolic-staged-projection"
              }
            ],
            "provenance": {
              "constraint_provenance": [
                {
                  "formula": "(>= Config_r1_RoutingPolicy_R1_IN_FROM_DC2__Seq10__Line2__prepend_aspath_cost 1)",
                  "scope": "exact_atom",
                  "sources": [
                    {
                      "provenance_id": "provenance-v1-5e78017a78c93247",
                      "tagged_provenance_id": "provenance-v1-5e78017a78c93247@r0_r2_dc1",
                      "verification_device": "r1",
                      "branch_name": "r1-dc2",
                      "role": "block",
                      "method": "ag_general_qe:symbolic-staged-projection",
                      "path_id": "r0_r2_dc1"
                    }
                  ]
                },
                {
                  "formula": "Config_r1_RoutingPolicy_R1_IN_FROM_DC2__Seq10__Line2__prepend_aspath_enable",
                  "scope": "exact_atom",
                  "sources": [
                    {
                      "provenance_id": "provenance-v1-5e78017a78c93247",
                      "tagged_provenance_id": "provenance-v1-5e78017a78c93247@r0_r2_dc1",
                      "verification_device": "r1",
                      "branch_name": "r1-dc2",
                      "role": "block",
                      "method": "ag_general_qe:symbolic-staged-projection",
                      "path_id": "r0_r2_dc1"
                    }
                  ]
                }
              ],
              "binding_obligations": [
                {
                  "provenance_id": "provenance-v1-5e78017a78c93247",
                  "verification_device": "r1",
                  "branch_name": "r1-dc2",
                  "role": "block",
                  "method": "ag_general_qe:symbolic-staged-projection",
                  "display": "Enabled · count ≥ 1",
                  "formula": "(>= Config_r1_RoutingPolicy_R1_IN_FROM_DC2__Seq10__Line2__prepend_aspath_cost 1) AND Config_r1_RoutingPolicy_R1_IN_FROM_DC2__Seq10__Line2__prepend_aspath_enable",
                  "peer_subcases": [
                    "dc1:subcase_2a_link_down",
                    "dc2:subcase_2b_import_blocked",
                    "r0:subcase_2c_on_path"
                  ]
                }
              ]
            },
            "audit": null
          }
        }
      },
      "r2": {
        "fields": {
          "Config_r2_CommunityList_PREPEND_DC2__Line1__65103_10__community": {
            "target": "Config_r2_CommunityList_PREPEND_DC2__Line1__65103_10__community",
            "owner": "r2",
            "level": "field",
            "configs": [
              "Config_r2_CommunityList_PREPEND_DC2__Line1__65103_10__community"
            ],
            "display": "Includes 65103:10",
            "formula": "(not (= ((_ extract 0 0) Config_r2_CommunityList_PREPEND_DC2__Line1__65103_10__community) #b0))",
            "unrestricted": false,
            "availability": "constrained",
            "relaxed_vs_stage4": false,
            "strictly_relaxed_vs_stage4": false,
            "stage4_display": null,
            "stage4_formula": null,
            "roles": [
              "protect",
              "block"
            ],
            "contention_badges": [
              "Block at R0",
              "Protect at R2"
            ],
            "contention_points": [
              {
                "role": "block",
                "kind": "block_on_path_peer",
                "badge": "Block at R0",
                "config_owner": "r2",
                "verification_device": "r2",
                "at_router": "r0",
                "via_router": null,
                "good_path": [
                  "dc1",
                  "r1",
                  "r0"
                ],
                "good_path_label": "DC1 → R1 → R0",
                "rival_hops": [
                  "dc1",
                  "r2",
                  "r0"
                ],
                "rival_hops_label": "DC1 → R2 → R0",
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
                "branch_name": "r2-dc1",
                "provenance_id": "provenance-v1-6db03ed2e77c3129",
                "subcase": "subcase_2c_on_path",
                "method": "ag_general_qe:symbolic-line-specialization"
              },
              {
                "role": "block",
                "kind": "block_on_path_peer",
                "badge": "Block at R0",
                "config_owner": "r2",
                "verification_device": "r2",
                "at_router": "r0",
                "via_router": null,
                "good_path": [
                  "dc1",
                  "r1",
                  "r0"
                ],
                "good_path_label": "DC1 → R1 → R0",
                "rival_hops": [
                  "dc2",
                  "r2",
                  "r0"
                ],
                "rival_hops_label": "DC2 → R2 → R0",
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
                "branch_name": "r2-dc2",
                "provenance_id": "provenance-v1-ea4cc8ea62b6a8e5",
                "subcase": "subcase_2c_on_path",
                "method": "ag_general_qe:symbolic-line-specialization"
              },
              {
                "role": "protect",
                "kind": "protect_on_path",
                "badge": "Protect at R2",
                "config_owner": "r2",
                "verification_device": "r2",
                "at_router": "r2",
                "via_router": null,
                "good_path": [
                  "dc1",
                  "r2",
                  "r0"
                ],
                "good_path_label": "DC1 → R2 → R0",
                "rival_hops": [],
                "rival_hops_label": "",
                "good_route_attrs": {},
                "good_route_summary": "",
                "rival_route_attrs": {},
                "rival_route_summary": "",
                "branch_name": "r2-dc1",
                "provenance_id": "provenance-v1-6db03ed2e77c3129",
                "subcase": "on_path_stage3",
                "method": "on_path_stage3"
              }
            ],
            "provenance": {
              "constraint_provenance": [
                {
                  "formula": "(not (= ((_ extract 0 0) Config_r2_CommunityList_PREPEND_DC2__Line1__65103_10__community) #b0))",
                  "scope": "exact_atom",
                  "sources": [
                    {
                      "provenance_id": "provenance-v1-6db03ed2e77c3129",
                      "tagged_provenance_id": "provenance-v1-6db03ed2e77c3129@r0_r1_dc1",
                      "verification_device": "r2",
                      "branch_name": "r2-dc1",
                      "role": "block",
                      "method": "ag_general_qe:symbolic-line-specialization",
                      "path_id": "r0_r1_dc1"
                    },
                    {
                      "provenance_id": "provenance-v1-ea4cc8ea62b6a8e5",
                      "tagged_provenance_id": "provenance-v1-ea4cc8ea62b6a8e5@r0_r1_dc1",
                      "verification_device": "r2",
                      "branch_name": "r2-dc2",
                      "role": "block",
                      "method": "ag_general_qe:symbolic-line-specialization",
                      "path_id": "r0_r1_dc1"
                    },
                    {
                      "provenance_id": "provenance-v1-6db03ed2e77c3129",
                      "tagged_provenance_id": "provenance-v1-6db03ed2e77c3129@r0_r2_dc1",
                      "verification_device": "r2",
                      "branch_name": "r2-dc1",
                      "role": "protect",
                      "method": "on_path_stage3",
                      "path_id": "r0_r2_dc1"
                    }
                  ]
                }
              ],
              "binding_obligations": [
                {
                  "provenance_id": "provenance-v1-6db03ed2e77c3129",
                  "verification_device": "r2",
                  "branch_name": "r2-dc1",
                  "role": "block",
                  "method": "ag_general_qe:symbolic-line-specialization",
                  "display": "Includes 65103:10",
                  "formula": "(not (= ((_ extract 0 0) Config_r2_CommunityList_PREPEND_DC2__Line1__65103_10__community) #b0))",
                  "peer_subcases": [
                    "dc1:subcase_2b_import_blocked",
                    "dc2:subcase_2b_import_blocked",
                    "r0:subcase_2c_on_path"
                  ]
                },
                {
                  "provenance_id": "provenance-v1-ea4cc8ea62b6a8e5",
                  "verification_device": "r2",
                  "branch_name": "r2-dc2",
                  "role": "block",
                  "method": "ag_general_qe:symbolic-line-specialization",
                  "display": "Includes 65103:10",
                  "formula": "(not (= ((_ extract 0 0) Config_r2_CommunityList_PREPEND_DC2__Line1__65103_10__community) #b0))",
                  "peer_subcases": [
                    "dc1:subcase_2a_link_down",
                    "dc2:subcase_2b_import_blocked",
                    "r0:subcase_2c_on_path"
                  ]
                },
                {
                  "provenance_id": "provenance-v1-6db03ed2e77c3129",
                  "verification_device": "r2",
                  "branch_name": "r2-dc1",
                  "role": "protect",
                  "method": "on_path_stage3",
                  "display": "Includes 65103:10",
                  "formula": "(not (= ((_ extract 0 0) Config_r2_CommunityList_PREPEND_DC2__Line1__65103_10__community) #b0))",
                  "peer_subcases": []
                }
              ]
            },
            "audit": null
          },
          "Config_r2_CommunityList_PREPEND_DC2__Line1__action": {
            "target": "Config_r2_CommunityList_PREPEND_DC2__Line1__action",
            "owner": "r2",
            "level": "field",
            "configs": [
              "Config_r2_CommunityList_PREPEND_DC2__Line1__action"
            ],
            "display": "Permit",
            "formula": "Config_r2_CommunityList_PREPEND_DC2__Line1__action",
            "unrestricted": false,
            "availability": "constrained",
            "relaxed_vs_stage4": false,
            "strictly_relaxed_vs_stage4": false,
            "stage4_display": null,
            "stage4_formula": null,
            "roles": [
              "protect",
              "block"
            ],
            "contention_badges": [
              "Block at R0",
              "Protect at R2"
            ],
            "contention_points": [
              {
                "role": "block",
                "kind": "block_on_path_peer",
                "badge": "Block at R0",
                "config_owner": "r2",
                "verification_device": "r2",
                "at_router": "r0",
                "via_router": null,
                "good_path": [
                  "dc1",
                  "r1",
                  "r0"
                ],
                "good_path_label": "DC1 → R1 → R0",
                "rival_hops": [
                  "dc1",
                  "r2",
                  "r0"
                ],
                "rival_hops_label": "DC1 → R2 → R0",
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
                "branch_name": "r2-dc1",
                "provenance_id": "provenance-v1-6db03ed2e77c3129",
                "subcase": "subcase_2c_on_path",
                "method": "ag_general_qe:symbolic-line-specialization"
              },
              {
                "role": "block",
                "kind": "block_on_path_peer",
                "badge": "Block at R0",
                "config_owner": "r2",
                "verification_device": "r2",
                "at_router": "r0",
                "via_router": null,
                "good_path": [
                  "dc1",
                  "r1",
                  "r0"
                ],
                "good_path_label": "DC1 → R1 → R0",
                "rival_hops": [
                  "dc2",
                  "r2",
                  "r0"
                ],
                "rival_hops_label": "DC2 → R2 → R0",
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
                "branch_name": "r2-dc2",
                "provenance_id": "provenance-v1-ea4cc8ea62b6a8e5",
                "subcase": "subcase_2c_on_path",
                "method": "ag_general_qe:symbolic-line-specialization"
              },
              {
                "role": "protect",
                "kind": "protect_on_path",
                "badge": "Protect at R2",
                "config_owner": "r2",
                "verification_device": "r2",
                "at_router": "r2",
                "via_router": null,
                "good_path": [
                  "dc1",
                  "r2",
                  "r0"
                ],
                "good_path_label": "DC1 → R2 → R0",
                "rival_hops": [],
                "rival_hops_label": "",
                "good_route_attrs": {},
                "good_route_summary": "",
                "rival_route_attrs": {},
                "rival_route_summary": "",
                "branch_name": "r2-dc1",
                "provenance_id": "provenance-v1-6db03ed2e77c3129",
                "subcase": "on_path_stage3",
                "method": "on_path_stage3"
              }
            ],
            "provenance": {
              "constraint_provenance": [
                {
                  "formula": "Config_r2_CommunityList_PREPEND_DC2__Line1__action",
                  "scope": "exact_atom",
                  "sources": [
                    {
                      "provenance_id": "provenance-v1-6db03ed2e77c3129",
                      "tagged_provenance_id": "provenance-v1-6db03ed2e77c3129@r0_r1_dc1",
                      "verification_device": "r2",
                      "branch_name": "r2-dc1",
                      "role": "block",
                      "method": "ag_general_qe:symbolic-line-specialization",
                      "path_id": "r0_r1_dc1"
                    },
                    {
                      "provenance_id": "provenance-v1-ea4cc8ea62b6a8e5",
                      "tagged_provenance_id": "provenance-v1-ea4cc8ea62b6a8e5@r0_r1_dc1",
                      "verification_device": "r2",
                      "branch_name": "r2-dc2",
                      "role": "block",
                      "method": "ag_general_qe:symbolic-line-specialization",
                      "path_id": "r0_r1_dc1"
                    },
                    {
                      "provenance_id": "provenance-v1-6db03ed2e77c3129",
                      "tagged_provenance_id": "provenance-v1-6db03ed2e77c3129@r0_r2_dc1",
                      "verification_device": "r2",
                      "branch_name": "r2-dc1",
                      "role": "protect",
                      "method": "on_path_stage3",
                      "path_id": "r0_r2_dc1"
                    }
                  ]
                }
              ],
              "binding_obligations": [
                {
                  "provenance_id": "provenance-v1-6db03ed2e77c3129",
                  "verification_device": "r2",
                  "branch_name": "r2-dc1",
                  "role": "block",
                  "method": "ag_general_qe:symbolic-line-specialization",
                  "display": "Permit",
                  "formula": "Config_r2_CommunityList_PREPEND_DC2__Line1__action",
                  "peer_subcases": [
                    "dc1:subcase_2b_import_blocked",
                    "dc2:subcase_2b_import_blocked",
                    "r0:subcase_2c_on_path"
                  ]
                },
                {
                  "provenance_id": "provenance-v1-ea4cc8ea62b6a8e5",
                  "verification_device": "r2",
                  "branch_name": "r2-dc2",
                  "role": "block",
                  "method": "ag_general_qe:symbolic-line-specialization",
                  "display": "Permit",
                  "formula": "Config_r2_CommunityList_PREPEND_DC2__Line1__action",
                  "peer_subcases": [
                    "dc1:subcase_2a_link_down",
                    "dc2:subcase_2b_import_blocked",
                    "r0:subcase_2c_on_path"
                  ]
                },
                {
                  "provenance_id": "provenance-v1-6db03ed2e77c3129",
                  "verification_device": "r2",
                  "branch_name": "r2-dc1",
                  "role": "protect",
                  "method": "on_path_stage3",
                  "display": "Permit",
                  "formula": "Config_r2_CommunityList_PREPEND_DC2__Line1__action",
                  "peer_subcases": []
                }
              ]
            },
            "audit": null
          },
          "Config_r2_CommunityList_PREPEND_DC2__Line1__enable": {
            "target": "Config_r2_CommunityList_PREPEND_DC2__Line1__enable",
            "owner": "r2",
            "level": "field",
            "configs": [
              "Config_r2_CommunityList_PREPEND_DC2__Line1__enable"
            ],
            "display": "Enabled",
            "formula": "Config_r2_CommunityList_PREPEND_DC2__Line1__enable",
            "unrestricted": false,
            "availability": "constrained",
            "relaxed_vs_stage4": false,
            "strictly_relaxed_vs_stage4": false,
            "stage4_display": null,
            "stage4_formula": null,
            "roles": [
              "protect",
              "block"
            ],
            "contention_badges": [
              "Block at R0",
              "Protect at R2"
            ],
            "contention_points": [
              {
                "role": "block",
                "kind": "block_on_path_peer",
                "badge": "Block at R0",
                "config_owner": "r2",
                "verification_device": "r2",
                "at_router": "r0",
                "via_router": null,
                "good_path": [
                  "dc1",
                  "r1",
                  "r0"
                ],
                "good_path_label": "DC1 → R1 → R0",
                "rival_hops": [
                  "dc1",
                  "r2",
                  "r0"
                ],
                "rival_hops_label": "DC1 → R2 → R0",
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
                "branch_name": "r2-dc1",
                "provenance_id": "provenance-v1-6db03ed2e77c3129",
                "subcase": "subcase_2c_on_path",
                "method": "ag_general_qe:symbolic-line-specialization"
              },
              {
                "role": "block",
                "kind": "block_on_path_peer",
                "badge": "Block at R0",
                "config_owner": "r2",
                "verification_device": "r2",
                "at_router": "r0",
                "via_router": null,
                "good_path": [
                  "dc1",
                  "r1",
                  "r0"
                ],
                "good_path_label": "DC1 → R1 → R0",
                "rival_hops": [
                  "dc2",
                  "r2",
                  "r0"
                ],
                "rival_hops_label": "DC2 → R2 → R0",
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
                "branch_name": "r2-dc2",
                "provenance_id": "provenance-v1-ea4cc8ea62b6a8e5",
                "subcase": "subcase_2c_on_path",
                "method": "ag_general_qe:symbolic-line-specialization"
              },
              {
                "role": "protect",
                "kind": "protect_on_path",
                "badge": "Protect at R2",
                "config_owner": "r2",
                "verification_device": "r2",
                "at_router": "r2",
                "via_router": null,
                "good_path": [
                  "dc1",
                  "r2",
                  "r0"
                ],
                "good_path_label": "DC1 → R2 → R0",
                "rival_hops": [],
                "rival_hops_label": "",
                "good_route_attrs": {},
                "good_route_summary": "",
                "rival_route_attrs": {},
                "rival_route_summary": "",
                "branch_name": "r2-dc1",
                "provenance_id": "provenance-v1-6db03ed2e77c3129",
                "subcase": "on_path_stage3",
                "method": "on_path_stage3"
              }
            ],
            "provenance": {
              "constraint_provenance": [
                {
                  "formula": "Config_r2_CommunityList_PREPEND_DC2__Line1__enable",
                  "scope": "exact_atom",
                  "sources": [
                    {
                      "provenance_id": "provenance-v1-6db03ed2e77c3129",
                      "tagged_provenance_id": "provenance-v1-6db03ed2e77c3129@r0_r1_dc1",
                      "verification_device": "r2",
                      "branch_name": "r2-dc1",
                      "role": "block",
                      "method": "ag_general_qe:symbolic-line-specialization",
                      "path_id": "r0_r1_dc1"
                    },
                    {
                      "provenance_id": "provenance-v1-ea4cc8ea62b6a8e5",
                      "tagged_provenance_id": "provenance-v1-ea4cc8ea62b6a8e5@r0_r1_dc1",
                      "verification_device": "r2",
                      "branch_name": "r2-dc2",
                      "role": "block",
                      "method": "ag_general_qe:symbolic-line-specialization",
                      "path_id": "r0_r1_dc1"
                    },
                    {
                      "provenance_id": "provenance-v1-6db03ed2e77c3129",
                      "tagged_provenance_id": "provenance-v1-6db03ed2e77c3129@r0_r2_dc1",
                      "verification_device": "r2",
                      "branch_name": "r2-dc1",
                      "role": "protect",
                      "method": "on_path_stage3",
                      "path_id": "r0_r2_dc1"
                    }
                  ]
                }
              ],
              "binding_obligations": [
                {
                  "provenance_id": "provenance-v1-6db03ed2e77c3129",
                  "verification_device": "r2",
                  "branch_name": "r2-dc1",
                  "role": "block",
                  "method": "ag_general_qe:symbolic-line-specialization",
                  "display": "Enabled",
                  "formula": "Config_r2_CommunityList_PREPEND_DC2__Line1__enable",
                  "peer_subcases": [
                    "dc1:subcase_2b_import_blocked",
                    "dc2:subcase_2b_import_blocked",
                    "r0:subcase_2c_on_path"
                  ]
                },
                {
                  "provenance_id": "provenance-v1-ea4cc8ea62b6a8e5",
                  "verification_device": "r2",
                  "branch_name": "r2-dc2",
                  "role": "block",
                  "method": "ag_general_qe:symbolic-line-specialization",
                  "display": "Enabled",
                  "formula": "Config_r2_CommunityList_PREPEND_DC2__Line1__enable",
                  "peer_subcases": [
                    "dc1:subcase_2a_link_down",
                    "dc2:subcase_2b_import_blocked",
                    "r0:subcase_2c_on_path"
                  ]
                },
                {
                  "provenance_id": "provenance-v1-6db03ed2e77c3129",
                  "verification_device": "r2",
                  "branch_name": "r2-dc1",
                  "role": "protect",
                  "method": "on_path_stage3",
                  "display": "Enabled",
                  "formula": "Config_r2_CommunityList_PREPEND_DC2__Line1__enable",
                  "peer_subcases": []
                }
              ]
            },
            "audit": null
          },
          "Config_r2_RoutingPolicy_R2_IN_FROM_DC2__Seq10__Line1__match_community_list_enable": {
            "target": "Config_r2_RoutingPolicy_R2_IN_FROM_DC2__Seq10__Line1__match_community_list_enable",
            "owner": "r2",
            "level": "field",
            "configs": [
              "Config_r2_RoutingPolicy_R2_IN_FROM_DC2__Seq10__Line1__match_community_list_enable"
            ],
            "display": "Enabled",
            "formula": "Config_r2_RoutingPolicy_R2_IN_FROM_DC2__Seq10__Line1__match_community_list_enable",
            "unrestricted": false,
            "availability": "constrained",
            "relaxed_vs_stage4": false,
            "strictly_relaxed_vs_stage4": false,
            "stage4_display": null,
            "stage4_formula": null,
            "roles": [
              "protect",
              "block"
            ],
            "contention_badges": [
              "Block at R0",
              "Protect at R2"
            ],
            "contention_points": [
              {
                "role": "block",
                "kind": "block_on_path_peer",
                "badge": "Block at R0",
                "config_owner": "r2",
                "verification_device": "r2",
                "at_router": "r0",
                "via_router": null,
                "good_path": [
                  "dc1",
                  "r1",
                  "r0"
                ],
                "good_path_label": "DC1 → R1 → R0",
                "rival_hops": [
                  "dc1",
                  "r2",
                  "r0"
                ],
                "rival_hops_label": "DC1 → R2 → R0",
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
                "branch_name": "r2-dc1",
                "provenance_id": "provenance-v1-6db03ed2e77c3129",
                "subcase": "subcase_2c_on_path",
                "method": "ag_general_qe:symbolic-line-specialization"
              },
              {
                "role": "block",
                "kind": "block_on_path_peer",
                "badge": "Block at R0",
                "config_owner": "r2",
                "verification_device": "r2",
                "at_router": "r0",
                "via_router": null,
                "good_path": [
                  "dc1",
                  "r1",
                  "r0"
                ],
                "good_path_label": "DC1 → R1 → R0",
                "rival_hops": [
                  "dc2",
                  "r2",
                  "r0"
                ],
                "rival_hops_label": "DC2 → R2 → R0",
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
                "branch_name": "r2-dc2",
                "provenance_id": "provenance-v1-ea4cc8ea62b6a8e5",
                "subcase": "subcase_2c_on_path",
                "method": "ag_general_qe:symbolic-line-specialization"
              },
              {
                "role": "protect",
                "kind": "protect_on_path",
                "badge": "Protect at R2",
                "config_owner": "r2",
                "verification_device": "r2",
                "at_router": "r2",
                "via_router": null,
                "good_path": [
                  "dc1",
                  "r2",
                  "r0"
                ],
                "good_path_label": "DC1 → R2 → R0",
                "rival_hops": [],
                "rival_hops_label": "",
                "good_route_attrs": {},
                "good_route_summary": "",
                "rival_route_attrs": {},
                "rival_route_summary": "",
                "branch_name": "r2-dc1",
                "provenance_id": "provenance-v1-6db03ed2e77c3129",
                "subcase": "on_path_stage3",
                "method": "on_path_stage3"
              }
            ],
            "provenance": {
              "constraint_provenance": [
                {
                  "formula": "Config_r2_RoutingPolicy_R2_IN_FROM_DC2__Seq10__Line1__match_community_list_enable",
                  "scope": "exact_atom",
                  "sources": [
                    {
                      "provenance_id": "provenance-v1-6db03ed2e77c3129",
                      "tagged_provenance_id": "provenance-v1-6db03ed2e77c3129@r0_r1_dc1",
                      "verification_device": "r2",
                      "branch_name": "r2-dc1",
                      "role": "block",
                      "method": "ag_general_qe:symbolic-line-specialization",
                      "path_id": "r0_r1_dc1"
                    },
                    {
                      "provenance_id": "provenance-v1-ea4cc8ea62b6a8e5",
                      "tagged_provenance_id": "provenance-v1-ea4cc8ea62b6a8e5@r0_r1_dc1",
                      "verification_device": "r2",
                      "branch_name": "r2-dc2",
                      "role": "block",
                      "method": "ag_general_qe:symbolic-line-specialization",
                      "path_id": "r0_r1_dc1"
                    },
                    {
                      "provenance_id": "provenance-v1-6db03ed2e77c3129",
                      "tagged_provenance_id": "provenance-v1-6db03ed2e77c3129@r0_r2_dc1",
                      "verification_device": "r2",
                      "branch_name": "r2-dc1",
                      "role": "protect",
                      "method": "on_path_stage3",
                      "path_id": "r0_r2_dc1"
                    }
                  ]
                }
              ],
              "binding_obligations": [
                {
                  "provenance_id": "provenance-v1-6db03ed2e77c3129",
                  "verification_device": "r2",
                  "branch_name": "r2-dc1",
                  "role": "block",
                  "method": "ag_general_qe:symbolic-line-specialization",
                  "display": "Enabled",
                  "formula": "Config_r2_RoutingPolicy_R2_IN_FROM_DC2__Seq10__Line1__match_community_list_enable",
                  "peer_subcases": [
                    "dc1:subcase_2b_import_blocked",
                    "dc2:subcase_2b_import_blocked",
                    "r0:subcase_2c_on_path"
                  ]
                },
                {
                  "provenance_id": "provenance-v1-ea4cc8ea62b6a8e5",
                  "verification_device": "r2",
                  "branch_name": "r2-dc2",
                  "role": "block",
                  "method": "ag_general_qe:symbolic-line-specialization",
                  "display": "Enabled",
                  "formula": "Config_r2_RoutingPolicy_R2_IN_FROM_DC2__Seq10__Line1__match_community_list_enable",
                  "peer_subcases": [
                    "dc1:subcase_2a_link_down",
                    "dc2:subcase_2b_import_blocked",
                    "r0:subcase_2c_on_path"
                  ]
                },
                {
                  "provenance_id": "provenance-v1-6db03ed2e77c3129",
                  "verification_device": "r2",
                  "branch_name": "r2-dc1",
                  "role": "protect",
                  "method": "on_path_stage3",
                  "display": "Enabled",
                  "formula": "Config_r2_RoutingPolicy_R2_IN_FROM_DC2__Seq10__Line1__match_community_list_enable",
                  "peer_subcases": []
                }
              ]
            },
            "audit": null
          },
          "Config_r2_RoutingPolicy_R2_IN_FROM_DC2__Seq10__Line2__prepend_aspath_cost": {
            "target": "Config_r2_RoutingPolicy_R2_IN_FROM_DC2__Seq10__Line2__prepend_aspath_cost",
            "owner": "r2",
            "level": "field",
            "configs": [
              "Config_r2_RoutingPolicy_R2_IN_FROM_DC2__Seq10__Line2__prepend_aspath_cost"
            ],
            "display": "count ≥ 1",
            "formula": "(>= Config_r2_RoutingPolicy_R2_IN_FROM_DC2__Seq10__Line2__prepend_aspath_cost 1)",
            "unrestricted": false,
            "availability": "constrained",
            "relaxed_vs_stage4": false,
            "strictly_relaxed_vs_stage4": false,
            "stage4_display": null,
            "stage4_formula": null,
            "roles": [
              "protect",
              "block"
            ],
            "contention_badges": [
              "Block at R0",
              "Protect at R2"
            ],
            "contention_points": [
              {
                "role": "block",
                "kind": "block_on_path_peer",
                "badge": "Block at R0",
                "config_owner": "r2",
                "verification_device": "r2",
                "at_router": "r0",
                "via_router": null,
                "good_path": [
                  "dc1",
                  "r1",
                  "r0"
                ],
                "good_path_label": "DC1 → R1 → R0",
                "rival_hops": [
                  "dc1",
                  "r2",
                  "r0"
                ],
                "rival_hops_label": "DC1 → R2 → R0",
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
                "branch_name": "r2-dc1",
                "provenance_id": "provenance-v1-6db03ed2e77c3129",
                "subcase": "subcase_2c_on_path",
                "method": "ag_general_qe:symbolic-line-specialization"
              },
              {
                "role": "block",
                "kind": "block_on_path_peer",
                "badge": "Block at R0",
                "config_owner": "r2",
                "verification_device": "r2",
                "at_router": "r0",
                "via_router": null,
                "good_path": [
                  "dc1",
                  "r1",
                  "r0"
                ],
                "good_path_label": "DC1 → R1 → R0",
                "rival_hops": [
                  "dc2",
                  "r2",
                  "r0"
                ],
                "rival_hops_label": "DC2 → R2 → R0",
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
                "branch_name": "r2-dc2",
                "provenance_id": "provenance-v1-ea4cc8ea62b6a8e5",
                "subcase": "subcase_2c_on_path",
                "method": "ag_general_qe:symbolic-line-specialization"
              },
              {
                "role": "protect",
                "kind": "protect_on_path",
                "badge": "Protect at R2",
                "config_owner": "r2",
                "verification_device": "r2",
                "at_router": "r2",
                "via_router": null,
                "good_path": [
                  "dc1",
                  "r2",
                  "r0"
                ],
                "good_path_label": "DC1 → R2 → R0",
                "rival_hops": [],
                "rival_hops_label": "",
                "good_route_attrs": {},
                "good_route_summary": "",
                "rival_route_attrs": {},
                "rival_route_summary": "",
                "branch_name": "r2-dc1",
                "provenance_id": "provenance-v1-6db03ed2e77c3129",
                "subcase": "on_path_stage3",
                "method": "on_path_stage3"
              }
            ],
            "provenance": {
              "constraint_provenance": [
                {
                  "formula": "(>= Config_r2_RoutingPolicy_R2_IN_FROM_DC2__Seq10__Line2__prepend_aspath_cost 1)",
                  "scope": "exact_atom",
                  "sources": [
                    {
                      "provenance_id": "provenance-v1-6db03ed2e77c3129",
                      "tagged_provenance_id": "provenance-v1-6db03ed2e77c3129@r0_r1_dc1",
                      "verification_device": "r2",
                      "branch_name": "r2-dc1",
                      "role": "block",
                      "method": "ag_general_qe:symbolic-line-specialization",
                      "path_id": "r0_r1_dc1"
                    },
                    {
                      "provenance_id": "provenance-v1-ea4cc8ea62b6a8e5",
                      "tagged_provenance_id": "provenance-v1-ea4cc8ea62b6a8e5@r0_r1_dc1",
                      "verification_device": "r2",
                      "branch_name": "r2-dc2",
                      "role": "block",
                      "method": "ag_general_qe:symbolic-line-specialization",
                      "path_id": "r0_r1_dc1"
                    },
                    {
                      "provenance_id": "provenance-v1-6db03ed2e77c3129",
                      "tagged_provenance_id": "provenance-v1-6db03ed2e77c3129@r0_r2_dc1",
                      "verification_device": "r2",
                      "branch_name": "r2-dc1",
                      "role": "protect",
                      "method": "on_path_stage3",
                      "path_id": "r0_r2_dc1"
                    }
                  ]
                }
              ],
              "binding_obligations": [
                {
                  "provenance_id": "provenance-v1-6db03ed2e77c3129",
                  "verification_device": "r2",
                  "branch_name": "r2-dc1",
                  "role": "block",
                  "method": "ag_general_qe:symbolic-line-specialization",
                  "display": "count ≥ 1",
                  "formula": "(>= Config_r2_RoutingPolicy_R2_IN_FROM_DC2__Seq10__Line2__prepend_aspath_cost 1)",
                  "peer_subcases": [
                    "dc1:subcase_2b_import_blocked",
                    "dc2:subcase_2b_import_blocked",
                    "r0:subcase_2c_on_path"
                  ]
                },
                {
                  "provenance_id": "provenance-v1-ea4cc8ea62b6a8e5",
                  "verification_device": "r2",
                  "branch_name": "r2-dc2",
                  "role": "block",
                  "method": "ag_general_qe:symbolic-line-specialization",
                  "display": "count ≥ 1",
                  "formula": "(>= Config_r2_RoutingPolicy_R2_IN_FROM_DC2__Seq10__Line2__prepend_aspath_cost 1)",
                  "peer_subcases": [
                    "dc1:subcase_2a_link_down",
                    "dc2:subcase_2b_import_blocked",
                    "r0:subcase_2c_on_path"
                  ]
                },
                {
                  "provenance_id": "provenance-v1-6db03ed2e77c3129",
                  "verification_device": "r2",
                  "branch_name": "r2-dc1",
                  "role": "protect",
                  "method": "on_path_stage3",
                  "display": "count ≥ 1",
                  "formula": "(>= Config_r2_RoutingPolicy_R2_IN_FROM_DC2__Seq10__Line2__prepend_aspath_cost 1)",
                  "peer_subcases": []
                }
              ]
            },
            "audit": null
          },
          "Config_r2_RoutingPolicy_R2_IN_FROM_DC2__Seq10__Line2__prepend_aspath_enable": {
            "target": "Config_r2_RoutingPolicy_R2_IN_FROM_DC2__Seq10__Line2__prepend_aspath_enable",
            "owner": "r2",
            "level": "field",
            "configs": [
              "Config_r2_RoutingPolicy_R2_IN_FROM_DC2__Seq10__Line2__prepend_aspath_enable"
            ],
            "display": "Enabled",
            "formula": "Config_r2_RoutingPolicy_R2_IN_FROM_DC2__Seq10__Line2__prepend_aspath_enable",
            "unrestricted": false,
            "availability": "constrained",
            "relaxed_vs_stage4": false,
            "strictly_relaxed_vs_stage4": false,
            "stage4_display": null,
            "stage4_formula": null,
            "roles": [
              "protect",
              "block"
            ],
            "contention_badges": [
              "Block at R0",
              "Protect at R2"
            ],
            "contention_points": [
              {
                "role": "block",
                "kind": "block_on_path_peer",
                "badge": "Block at R0",
                "config_owner": "r2",
                "verification_device": "r2",
                "at_router": "r0",
                "via_router": null,
                "good_path": [
                  "dc1",
                  "r1",
                  "r0"
                ],
                "good_path_label": "DC1 → R1 → R0",
                "rival_hops": [
                  "dc1",
                  "r2",
                  "r0"
                ],
                "rival_hops_label": "DC1 → R2 → R0",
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
                "branch_name": "r2-dc1",
                "provenance_id": "provenance-v1-6db03ed2e77c3129",
                "subcase": "subcase_2c_on_path",
                "method": "ag_general_qe:symbolic-line-specialization"
              },
              {
                "role": "block",
                "kind": "block_on_path_peer",
                "badge": "Block at R0",
                "config_owner": "r2",
                "verification_device": "r2",
                "at_router": "r0",
                "via_router": null,
                "good_path": [
                  "dc1",
                  "r1",
                  "r0"
                ],
                "good_path_label": "DC1 → R1 → R0",
                "rival_hops": [
                  "dc2",
                  "r2",
                  "r0"
                ],
                "rival_hops_label": "DC2 → R2 → R0",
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
                "branch_name": "r2-dc2",
                "provenance_id": "provenance-v1-ea4cc8ea62b6a8e5",
                "subcase": "subcase_2c_on_path",
                "method": "ag_general_qe:symbolic-line-specialization"
              },
              {
                "role": "protect",
                "kind": "protect_on_path",
                "badge": "Protect at R2",
                "config_owner": "r2",
                "verification_device": "r2",
                "at_router": "r2",
                "via_router": null,
                "good_path": [
                  "dc1",
                  "r2",
                  "r0"
                ],
                "good_path_label": "DC1 → R2 → R0",
                "rival_hops": [],
                "rival_hops_label": "",
                "good_route_attrs": {},
                "good_route_summary": "",
                "rival_route_attrs": {},
                "rival_route_summary": "",
                "branch_name": "r2-dc1",
                "provenance_id": "provenance-v1-6db03ed2e77c3129",
                "subcase": "on_path_stage3",
                "method": "on_path_stage3"
              }
            ],
            "provenance": {
              "constraint_provenance": [
                {
                  "formula": "Config_r2_RoutingPolicy_R2_IN_FROM_DC2__Seq10__Line2__prepend_aspath_enable",
                  "scope": "exact_atom",
                  "sources": [
                    {
                      "provenance_id": "provenance-v1-6db03ed2e77c3129",
                      "tagged_provenance_id": "provenance-v1-6db03ed2e77c3129@r0_r1_dc1",
                      "verification_device": "r2",
                      "branch_name": "r2-dc1",
                      "role": "block",
                      "method": "ag_general_qe:symbolic-line-specialization",
                      "path_id": "r0_r1_dc1"
                    },
                    {
                      "provenance_id": "provenance-v1-ea4cc8ea62b6a8e5",
                      "tagged_provenance_id": "provenance-v1-ea4cc8ea62b6a8e5@r0_r1_dc1",
                      "verification_device": "r2",
                      "branch_name": "r2-dc2",
                      "role": "block",
                      "method": "ag_general_qe:symbolic-line-specialization",
                      "path_id": "r0_r1_dc1"
                    },
                    {
                      "provenance_id": "provenance-v1-6db03ed2e77c3129",
                      "tagged_provenance_id": "provenance-v1-6db03ed2e77c3129@r0_r2_dc1",
                      "verification_device": "r2",
                      "branch_name": "r2-dc1",
                      "role": "protect",
                      "method": "on_path_stage3",
                      "path_id": "r0_r2_dc1"
                    }
                  ]
                }
              ],
              "binding_obligations": [
                {
                  "provenance_id": "provenance-v1-6db03ed2e77c3129",
                  "verification_device": "r2",
                  "branch_name": "r2-dc1",
                  "role": "block",
                  "method": "ag_general_qe:symbolic-line-specialization",
                  "display": "Enabled",
                  "formula": "Config_r2_RoutingPolicy_R2_IN_FROM_DC2__Seq10__Line2__prepend_aspath_enable",
                  "peer_subcases": [
                    "dc1:subcase_2b_import_blocked",
                    "dc2:subcase_2b_import_blocked",
                    "r0:subcase_2c_on_path"
                  ]
                },
                {
                  "provenance_id": "provenance-v1-ea4cc8ea62b6a8e5",
                  "verification_device": "r2",
                  "branch_name": "r2-dc2",
                  "role": "block",
                  "method": "ag_general_qe:symbolic-line-specialization",
                  "display": "Enabled",
                  "formula": "Config_r2_RoutingPolicy_R2_IN_FROM_DC2__Seq10__Line2__prepend_aspath_enable",
                  "peer_subcases": [
                    "dc1:subcase_2a_link_down",
                    "dc2:subcase_2b_import_blocked",
                    "r0:subcase_2c_on_path"
                  ]
                },
                {
                  "provenance_id": "provenance-v1-6db03ed2e77c3129",
                  "verification_device": "r2",
                  "branch_name": "r2-dc1",
                  "role": "protect",
                  "method": "on_path_stage3",
                  "display": "Enabled",
                  "formula": "Config_r2_RoutingPolicy_R2_IN_FROM_DC2__Seq10__Line2__prepend_aspath_enable",
                  "peer_subcases": []
                }
              ]
            },
            "audit": null
          }
        },
        "lines": {
          "Config_r2_CommunityList_PREPEND_DC2__Line1": {
            "target": "Config_r2_CommunityList_PREPEND_DC2__Line1",
            "owner": "r2",
            "level": "line",
            "configs": [
              "Config_r2_CommunityList_PREPEND_DC2__Line1__65103_10__community",
              "Config_r2_CommunityList_PREPEND_DC2__Line1__action",
              "Config_r2_CommunityList_PREPEND_DC2__Line1__enable"
            ],
            "display": "Permit · Enabled · Includes 65103:10",
            "formula": "Config_r2_CommunityList_PREPEND_DC2__Line1__action AND Config_r2_CommunityList_PREPEND_DC2__Line1__enable AND (not (= ((_ extract 0 0) Config_r2_CommunityList_PREPEND_DC2__Line1__65103_10__community) #b0))",
            "unrestricted": false,
            "availability": "constrained",
            "relaxed_vs_stage4": false,
            "strictly_relaxed_vs_stage4": false,
            "stage4_display": null,
            "stage4_formula": null,
            "roles": [
              "protect",
              "block"
            ],
            "contention_badges": [
              "Block at R0",
              "Protect at R2"
            ],
            "contention_points": [
              {
                "role": "block",
                "kind": "block_on_path_peer",
                "badge": "Block at R0",
                "config_owner": "r2",
                "verification_device": "r2",
                "at_router": "r0",
                "via_router": null,
                "good_path": [
                  "dc1",
                  "r1",
                  "r0"
                ],
                "good_path_label": "DC1 → R1 → R0",
                "rival_hops": [
                  "dc1",
                  "r2",
                  "r0"
                ],
                "rival_hops_label": "DC1 → R2 → R0",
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
                "branch_name": "r2-dc1",
                "provenance_id": "provenance-v1-6db03ed2e77c3129",
                "subcase": "subcase_2c_on_path",
                "method": "ag_general_qe:symbolic-staged-projection"
              },
              {
                "role": "block",
                "kind": "block_on_path_peer",
                "badge": "Block at R0",
                "config_owner": "r2",
                "verification_device": "r2",
                "at_router": "r0",
                "via_router": null,
                "good_path": [
                  "dc1",
                  "r1",
                  "r0"
                ],
                "good_path_label": "DC1 → R1 → R0",
                "rival_hops": [
                  "dc2",
                  "r2",
                  "r0"
                ],
                "rival_hops_label": "DC2 → R2 → R0",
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
                "branch_name": "r2-dc2",
                "provenance_id": "provenance-v1-ea4cc8ea62b6a8e5",
                "subcase": "subcase_2c_on_path",
                "method": "ag_general_qe:symbolic-staged-projection"
              },
              {
                "role": "protect",
                "kind": "protect_on_path",
                "badge": "Protect at R2",
                "config_owner": "r2",
                "verification_device": "r2",
                "at_router": "r2",
                "via_router": null,
                "good_path": [
                  "dc1",
                  "r2",
                  "r0"
                ],
                "good_path_label": "DC1 → R2 → R0",
                "rival_hops": [],
                "rival_hops_label": "",
                "good_route_attrs": {},
                "good_route_summary": "",
                "rival_route_attrs": {},
                "rival_route_summary": "",
                "branch_name": "r2-dc1",
                "provenance_id": "provenance-v1-6db03ed2e77c3129",
                "subcase": "on_path_stage3",
                "method": "on_path_stage3"
              }
            ],
            "provenance": {
              "constraint_provenance": [
                {
                  "formula": "Config_r2_CommunityList_PREPEND_DC2__Line1__action",
                  "scope": "exact_atom",
                  "sources": [
                    {
                      "provenance_id": "provenance-v1-6db03ed2e77c3129",
                      "tagged_provenance_id": "provenance-v1-6db03ed2e77c3129@r0_r1_dc1",
                      "verification_device": "r2",
                      "branch_name": "r2-dc1",
                      "role": "block",
                      "method": "ag_general_qe:symbolic-staged-projection",
                      "path_id": "r0_r1_dc1"
                    },
                    {
                      "provenance_id": "provenance-v1-ea4cc8ea62b6a8e5",
                      "tagged_provenance_id": "provenance-v1-ea4cc8ea62b6a8e5@r0_r1_dc1",
                      "verification_device": "r2",
                      "branch_name": "r2-dc2",
                      "role": "block",
                      "method": "ag_general_qe:symbolic-staged-projection",
                      "path_id": "r0_r1_dc1"
                    },
                    {
                      "provenance_id": "provenance-v1-6db03ed2e77c3129",
                      "tagged_provenance_id": "provenance-v1-6db03ed2e77c3129@r0_r2_dc1",
                      "verification_device": "r2",
                      "branch_name": "r2-dc1",
                      "role": "protect",
                      "method": "on_path_stage3",
                      "path_id": "r0_r2_dc1"
                    }
                  ]
                },
                {
                  "formula": "Config_r2_CommunityList_PREPEND_DC2__Line1__enable",
                  "scope": "exact_atom",
                  "sources": [
                    {
                      "provenance_id": "provenance-v1-6db03ed2e77c3129",
                      "tagged_provenance_id": "provenance-v1-6db03ed2e77c3129@r0_r1_dc1",
                      "verification_device": "r2",
                      "branch_name": "r2-dc1",
                      "role": "block",
                      "method": "ag_general_qe:symbolic-staged-projection",
                      "path_id": "r0_r1_dc1"
                    },
                    {
                      "provenance_id": "provenance-v1-ea4cc8ea62b6a8e5",
                      "tagged_provenance_id": "provenance-v1-ea4cc8ea62b6a8e5@r0_r1_dc1",
                      "verification_device": "r2",
                      "branch_name": "r2-dc2",
                      "role": "block",
                      "method": "ag_general_qe:symbolic-staged-projection",
                      "path_id": "r0_r1_dc1"
                    },
                    {
                      "provenance_id": "provenance-v1-6db03ed2e77c3129",
                      "tagged_provenance_id": "provenance-v1-6db03ed2e77c3129@r0_r2_dc1",
                      "verification_device": "r2",
                      "branch_name": "r2-dc1",
                      "role": "protect",
                      "method": "on_path_stage3",
                      "path_id": "r0_r2_dc1"
                    }
                  ]
                },
                {
                  "formula": "(not (= ((_ extract 0 0) Config_r2_CommunityList_PREPEND_DC2__Line1__65103_10__community) #b0))",
                  "scope": "exact_atom",
                  "sources": [
                    {
                      "provenance_id": "provenance-v1-6db03ed2e77c3129",
                      "tagged_provenance_id": "provenance-v1-6db03ed2e77c3129@r0_r1_dc1",
                      "verification_device": "r2",
                      "branch_name": "r2-dc1",
                      "role": "block",
                      "method": "ag_general_qe:symbolic-staged-projection",
                      "path_id": "r0_r1_dc1"
                    },
                    {
                      "provenance_id": "provenance-v1-ea4cc8ea62b6a8e5",
                      "tagged_provenance_id": "provenance-v1-ea4cc8ea62b6a8e5@r0_r1_dc1",
                      "verification_device": "r2",
                      "branch_name": "r2-dc2",
                      "role": "block",
                      "method": "ag_general_qe:symbolic-staged-projection",
                      "path_id": "r0_r1_dc1"
                    },
                    {
                      "provenance_id": "provenance-v1-6db03ed2e77c3129",
                      "tagged_provenance_id": "provenance-v1-6db03ed2e77c3129@r0_r2_dc1",
                      "verification_device": "r2",
                      "branch_name": "r2-dc1",
                      "role": "protect",
                      "method": "on_path_stage3",
                      "path_id": "r0_r2_dc1"
                    }
                  ]
                }
              ],
              "binding_obligations": [
                {
                  "provenance_id": "provenance-v1-6db03ed2e77c3129",
                  "verification_device": "r2",
                  "branch_name": "r2-dc1",
                  "role": "block",
                  "method": "ag_general_qe:symbolic-staged-projection",
                  "display": "Permit · Enabled · Includes 65103:10",
                  "formula": "Config_r2_CommunityList_PREPEND_DC2__Line1__action AND Config_r2_CommunityList_PREPEND_DC2__Line1__enable AND (not (= ((_ extract 0 0) Config_r2_CommunityList_PREPEND_DC2__Line1__65103_10__community) #b0))",
                  "peer_subcases": [
                    "dc1:subcase_2b_import_blocked",
                    "dc2:subcase_2b_import_blocked",
                    "r0:subcase_2c_on_path"
                  ]
                },
                {
                  "provenance_id": "provenance-v1-ea4cc8ea62b6a8e5",
                  "verification_device": "r2",
                  "branch_name": "r2-dc2",
                  "role": "block",
                  "method": "ag_general_qe:symbolic-staged-projection",
                  "display": "Permit · Enabled · Includes 65103:10",
                  "formula": "Config_r2_CommunityList_PREPEND_DC2__Line1__enable AND Config_r2_CommunityList_PREPEND_DC2__Line1__action AND (not (= ((_ extract 0 0) Config_r2_CommunityList_PREPEND_DC2__Line1__65103_10__community) #b0))",
                  "peer_subcases": [
                    "dc1:subcase_2a_link_down",
                    "dc2:subcase_2b_import_blocked",
                    "r0:subcase_2c_on_path"
                  ]
                },
                {
                  "provenance_id": "provenance-v1-6db03ed2e77c3129",
                  "verification_device": "r2",
                  "branch_name": "r2-dc1",
                  "role": "protect",
                  "method": "on_path_stage3",
                  "display": "Permit · Enabled · Includes 65103:10",
                  "formula": "Config_r2_CommunityList_PREPEND_DC2__Line1__action AND Config_r2_CommunityList_PREPEND_DC2__Line1__enable AND (not (= ((_ extract 0 0) Config_r2_CommunityList_PREPEND_DC2__Line1__65103_10__community) #b0))",
                  "peer_subcases": []
                }
              ]
            },
            "audit": null
          },
          "Config_r2_RoutingPolicy_R2_IN_FROM_DC2__Seq10__Line1": {
            "target": "Config_r2_RoutingPolicy_R2_IN_FROM_DC2__Seq10__Line1",
            "owner": "r2",
            "level": "line",
            "configs": [
              "Config_r2_RoutingPolicy_R2_IN_FROM_DC2__Seq10__Line1__match_community_list_enable"
            ],
            "display": "Enabled",
            "formula": "Config_r2_RoutingPolicy_R2_IN_FROM_DC2__Seq10__Line1__match_community_list_enable",
            "unrestricted": false,
            "availability": "constrained",
            "relaxed_vs_stage4": false,
            "strictly_relaxed_vs_stage4": false,
            "stage4_display": null,
            "stage4_formula": null,
            "roles": [
              "protect",
              "block"
            ],
            "contention_badges": [
              "Block at R0",
              "Protect at R2"
            ],
            "contention_points": [
              {
                "role": "block",
                "kind": "block_on_path_peer",
                "badge": "Block at R0",
                "config_owner": "r2",
                "verification_device": "r2",
                "at_router": "r0",
                "via_router": null,
                "good_path": [
                  "dc1",
                  "r1",
                  "r0"
                ],
                "good_path_label": "DC1 → R1 → R0",
                "rival_hops": [
                  "dc1",
                  "r2",
                  "r0"
                ],
                "rival_hops_label": "DC1 → R2 → R0",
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
                "branch_name": "r2-dc1",
                "provenance_id": "provenance-v1-6db03ed2e77c3129",
                "subcase": "subcase_2c_on_path",
                "method": "ag_general_qe:symbolic-staged-projection"
              },
              {
                "role": "block",
                "kind": "block_on_path_peer",
                "badge": "Block at R0",
                "config_owner": "r2",
                "verification_device": "r2",
                "at_router": "r0",
                "via_router": null,
                "good_path": [
                  "dc1",
                  "r1",
                  "r0"
                ],
                "good_path_label": "DC1 → R1 → R0",
                "rival_hops": [
                  "dc2",
                  "r2",
                  "r0"
                ],
                "rival_hops_label": "DC2 → R2 → R0",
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
                "branch_name": "r2-dc2",
                "provenance_id": "provenance-v1-ea4cc8ea62b6a8e5",
                "subcase": "subcase_2c_on_path",
                "method": "ag_general_qe:symbolic-staged-projection"
              },
              {
                "role": "protect",
                "kind": "protect_on_path",
                "badge": "Protect at R2",
                "config_owner": "r2",
                "verification_device": "r2",
                "at_router": "r2",
                "via_router": null,
                "good_path": [
                  "dc1",
                  "r2",
                  "r0"
                ],
                "good_path_label": "DC1 → R2 → R0",
                "rival_hops": [],
                "rival_hops_label": "",
                "good_route_attrs": {},
                "good_route_summary": "",
                "rival_route_attrs": {},
                "rival_route_summary": "",
                "branch_name": "r2-dc1",
                "provenance_id": "provenance-v1-6db03ed2e77c3129",
                "subcase": "on_path_stage3",
                "method": "on_path_stage3"
              }
            ],
            "provenance": {
              "constraint_provenance": [
                {
                  "formula": "Config_r2_RoutingPolicy_R2_IN_FROM_DC2__Seq10__Line1__match_community_list_enable",
                  "scope": "exact_atom",
                  "sources": [
                    {
                      "provenance_id": "provenance-v1-6db03ed2e77c3129",
                      "tagged_provenance_id": "provenance-v1-6db03ed2e77c3129@r0_r1_dc1",
                      "verification_device": "r2",
                      "branch_name": "r2-dc1",
                      "role": "block",
                      "method": "ag_general_qe:symbolic-staged-projection",
                      "path_id": "r0_r1_dc1"
                    },
                    {
                      "provenance_id": "provenance-v1-ea4cc8ea62b6a8e5",
                      "tagged_provenance_id": "provenance-v1-ea4cc8ea62b6a8e5@r0_r1_dc1",
                      "verification_device": "r2",
                      "branch_name": "r2-dc2",
                      "role": "block",
                      "method": "ag_general_qe:symbolic-staged-projection",
                      "path_id": "r0_r1_dc1"
                    },
                    {
                      "provenance_id": "provenance-v1-6db03ed2e77c3129",
                      "tagged_provenance_id": "provenance-v1-6db03ed2e77c3129@r0_r2_dc1",
                      "verification_device": "r2",
                      "branch_name": "r2-dc1",
                      "role": "protect",
                      "method": "on_path_stage3",
                      "path_id": "r0_r2_dc1"
                    }
                  ]
                }
              ],
              "binding_obligations": [
                {
                  "provenance_id": "provenance-v1-6db03ed2e77c3129",
                  "verification_device": "r2",
                  "branch_name": "r2-dc1",
                  "role": "block",
                  "method": "ag_general_qe:symbolic-staged-projection",
                  "display": "Enabled",
                  "formula": "Config_r2_RoutingPolicy_R2_IN_FROM_DC2__Seq10__Line1__match_community_list_enable",
                  "peer_subcases": [
                    "dc1:subcase_2b_import_blocked",
                    "dc2:subcase_2b_import_blocked",
                    "r0:subcase_2c_on_path"
                  ]
                },
                {
                  "provenance_id": "provenance-v1-ea4cc8ea62b6a8e5",
                  "verification_device": "r2",
                  "branch_name": "r2-dc2",
                  "role": "block",
                  "method": "ag_general_qe:symbolic-staged-projection",
                  "display": "Enabled",
                  "formula": "Config_r2_RoutingPolicy_R2_IN_FROM_DC2__Seq10__Line1__match_community_list_enable",
                  "peer_subcases": [
                    "dc1:subcase_2a_link_down",
                    "dc2:subcase_2b_import_blocked",
                    "r0:subcase_2c_on_path"
                  ]
                },
                {
                  "provenance_id": "provenance-v1-6db03ed2e77c3129",
                  "verification_device": "r2",
                  "branch_name": "r2-dc1",
                  "role": "protect",
                  "method": "on_path_stage3",
                  "display": "Enabled",
                  "formula": "Config_r2_RoutingPolicy_R2_IN_FROM_DC2__Seq10__Line1__match_community_list_enable",
                  "peer_subcases": []
                }
              ]
            },
            "audit": null
          },
          "Config_r2_RoutingPolicy_R2_IN_FROM_DC2__Seq10__Line2": {
            "target": "Config_r2_RoutingPolicy_R2_IN_FROM_DC2__Seq10__Line2",
            "owner": "r2",
            "level": "line",
            "configs": [
              "Config_r2_RoutingPolicy_R2_IN_FROM_DC2__Seq10__Line2__prepend_aspath_cost",
              "Config_r2_RoutingPolicy_R2_IN_FROM_DC2__Seq10__Line2__prepend_aspath_enable"
            ],
            "display": "Enabled · count ≥ 1",
            "formula": "Config_r2_RoutingPolicy_R2_IN_FROM_DC2__Seq10__Line2__prepend_aspath_enable AND (>= Config_r2_RoutingPolicy_R2_IN_FROM_DC2__Seq10__Line2__prepend_aspath_cost 1)",
            "unrestricted": false,
            "availability": "constrained",
            "relaxed_vs_stage4": false,
            "strictly_relaxed_vs_stage4": false,
            "stage4_display": null,
            "stage4_formula": null,
            "roles": [
              "protect",
              "block"
            ],
            "contention_badges": [
              "Block at R0",
              "Protect at R2"
            ],
            "contention_points": [
              {
                "role": "block",
                "kind": "block_on_path_peer",
                "badge": "Block at R0",
                "config_owner": "r2",
                "verification_device": "r2",
                "at_router": "r0",
                "via_router": null,
                "good_path": [
                  "dc1",
                  "r1",
                  "r0"
                ],
                "good_path_label": "DC1 → R1 → R0",
                "rival_hops": [
                  "dc1",
                  "r2",
                  "r0"
                ],
                "rival_hops_label": "DC1 → R2 → R0",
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
                "branch_name": "r2-dc1",
                "provenance_id": "provenance-v1-6db03ed2e77c3129",
                "subcase": "subcase_2c_on_path",
                "method": "ag_general_qe:symbolic-staged-projection"
              },
              {
                "role": "block",
                "kind": "block_on_path_peer",
                "badge": "Block at R0",
                "config_owner": "r2",
                "verification_device": "r2",
                "at_router": "r0",
                "via_router": null,
                "good_path": [
                  "dc1",
                  "r1",
                  "r0"
                ],
                "good_path_label": "DC1 → R1 → R0",
                "rival_hops": [
                  "dc2",
                  "r2",
                  "r0"
                ],
                "rival_hops_label": "DC2 → R2 → R0",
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
                "branch_name": "r2-dc2",
                "provenance_id": "provenance-v1-ea4cc8ea62b6a8e5",
                "subcase": "subcase_2c_on_path",
                "method": "ag_general_qe:symbolic-staged-projection"
              },
              {
                "role": "protect",
                "kind": "protect_on_path",
                "badge": "Protect at R2",
                "config_owner": "r2",
                "verification_device": "r2",
                "at_router": "r2",
                "via_router": null,
                "good_path": [
                  "dc1",
                  "r2",
                  "r0"
                ],
                "good_path_label": "DC1 → R2 → R0",
                "rival_hops": [],
                "rival_hops_label": "",
                "good_route_attrs": {},
                "good_route_summary": "",
                "rival_route_attrs": {},
                "rival_route_summary": "",
                "branch_name": "r2-dc1",
                "provenance_id": "provenance-v1-6db03ed2e77c3129",
                "subcase": "on_path_stage3",
                "method": "on_path_stage3"
              }
            ],
            "provenance": {
              "constraint_provenance": [
                {
                  "formula": "Config_r2_RoutingPolicy_R2_IN_FROM_DC2__Seq10__Line2__prepend_aspath_enable",
                  "scope": "exact_atom",
                  "sources": [
                    {
                      "provenance_id": "provenance-v1-6db03ed2e77c3129",
                      "tagged_provenance_id": "provenance-v1-6db03ed2e77c3129@r0_r1_dc1",
                      "verification_device": "r2",
                      "branch_name": "r2-dc1",
                      "role": "block",
                      "method": "ag_general_qe:symbolic-staged-projection",
                      "path_id": "r0_r1_dc1"
                    },
                    {
                      "provenance_id": "provenance-v1-ea4cc8ea62b6a8e5",
                      "tagged_provenance_id": "provenance-v1-ea4cc8ea62b6a8e5@r0_r1_dc1",
                      "verification_device": "r2",
                      "branch_name": "r2-dc2",
                      "role": "block",
                      "method": "ag_general_qe:symbolic-staged-projection",
                      "path_id": "r0_r1_dc1"
                    }
                  ]
                },
                {
                  "formula": "(>= Config_r2_RoutingPolicy_R2_IN_FROM_DC2__Seq10__Line2__prepend_aspath_cost 1)",
                  "scope": "exact_atom",
                  "sources": [
                    {
                      "provenance_id": "provenance-v1-6db03ed2e77c3129",
                      "tagged_provenance_id": "provenance-v1-6db03ed2e77c3129@r0_r1_dc1",
                      "verification_device": "r2",
                      "branch_name": "r2-dc1",
                      "role": "block",
                      "method": "ag_general_qe:symbolic-staged-projection",
                      "path_id": "r0_r1_dc1"
                    },
                    {
                      "provenance_id": "provenance-v1-ea4cc8ea62b6a8e5",
                      "tagged_provenance_id": "provenance-v1-ea4cc8ea62b6a8e5@r0_r1_dc1",
                      "verification_device": "r2",
                      "branch_name": "r2-dc2",
                      "role": "block",
                      "method": "ag_general_qe:symbolic-staged-projection",
                      "path_id": "r0_r1_dc1"
                    },
                    {
                      "provenance_id": "provenance-v1-6db03ed2e77c3129",
                      "tagged_provenance_id": "provenance-v1-6db03ed2e77c3129@r0_r2_dc1",
                      "verification_device": "r2",
                      "branch_name": "r2-dc1",
                      "role": "protect",
                      "method": "on_path_stage3",
                      "path_id": "r0_r2_dc1"
                    }
                  ]
                }
              ],
              "binding_obligations": [
                {
                  "provenance_id": "provenance-v1-6db03ed2e77c3129",
                  "verification_device": "r2",
                  "branch_name": "r2-dc1",
                  "role": "block",
                  "method": "ag_general_qe:symbolic-staged-projection",
                  "display": "Enabled · count ≥ 1",
                  "formula": "Config_r2_RoutingPolicy_R2_IN_FROM_DC2__Seq10__Line2__prepend_aspath_enable AND (>= Config_r2_RoutingPolicy_R2_IN_FROM_DC2__Seq10__Line2__prepend_aspath_cost 1)",
                  "peer_subcases": [
                    "dc1:subcase_2b_import_blocked",
                    "dc2:subcase_2b_import_blocked",
                    "r0:subcase_2c_on_path"
                  ]
                },
                {
                  "provenance_id": "provenance-v1-ea4cc8ea62b6a8e5",
                  "verification_device": "r2",
                  "branch_name": "r2-dc2",
                  "role": "block",
                  "method": "ag_general_qe:symbolic-staged-projection",
                  "display": "Enabled · count ≥ 1",
                  "formula": "Config_r2_RoutingPolicy_R2_IN_FROM_DC2__Seq10__Line2__prepend_aspath_enable AND (>= Config_r2_RoutingPolicy_R2_IN_FROM_DC2__Seq10__Line2__prepend_aspath_cost 1)",
                  "peer_subcases": [
                    "dc1:subcase_2a_link_down",
                    "dc2:subcase_2b_import_blocked",
                    "r0:subcase_2c_on_path"
                  ]
                },
                {
                  "provenance_id": "provenance-v1-6db03ed2e77c3129",
                  "verification_device": "r2",
                  "branch_name": "r2-dc1",
                  "role": "protect",
                  "method": "on_path_stage3",
                  "display": "count ≥ 1 · (or Config_r2_RoutingPolicy_R2_IN_FROM_DC2__Seq10__Line2__prepend_aspath_enable (and (not Config_r2_RoutingPolicy_R2_IN_FROM_DC2__Seq10__Line2__prepend_aspath_enable) (<= Config_r2_RoutingPolicy_R2_IN_FROM_DC2__Seq10__Line2__prepend_aspath_cost 0) (>= Config_r2_RoutingPolicy_R2_IN_FROM_DC2__Seq10__Line2__prepend_aspath_cost 0)))",
                  "formula": "(>= Config_r2_RoutingPolicy_R2_IN_FROM_DC2__Seq10__Line2__prepend_aspath_cost 1) AND (or Config_r2_RoutingPolicy_R2_IN_FROM_DC2__Seq10__Line2__prepend_aspath_enable (and (not Config_r2_RoutingPolicy_R2_IN_FROM_DC2__Seq10__Line2__prepend_aspath_enable) (<= Config_r2_RoutingPolicy_R2_IN_FROM_DC2__Seq10__Line2__prepend_aspath_cost 0) (>= Config_r2_RoutingPolicy_R2_IN_FROM_DC2__Seq10__Line2__prepend_aspath_cost 0)))",
                  "peer_subcases": []
                }
              ]
            },
            "audit": null
          }
        }
      },
      "dc1": {
        "fields": {
          "Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__action": {
            "target": "Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__action",
            "owner": "dc1",
            "level": "field",
            "configs": [
              "Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__action"
            ],
            "display": "Permit",
            "formula": "Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__action",
            "unrestricted": false,
            "availability": "constrained",
            "relaxed_vs_stage4": false,
            "strictly_relaxed_vs_stage4": false,
            "stage4_display": null,
            "stage4_formula": null,
            "roles": [
              "protect"
            ],
            "contention_badges": [
              "Protect at R1",
              "Protect at R2",
              "Protect at R0"
            ],
            "contention_points": [
              {
                "role": "protect",
                "kind": "protect_on_path",
                "badge": "Protect at R1",
                "config_owner": "dc1",
                "verification_device": "r1",
                "at_router": "r1",
                "via_router": "r1",
                "good_path": [
                  "dc1",
                  "r1",
                  "r0"
                ],
                "good_path_label": "DC1 → R1 → R0",
                "rival_hops": [],
                "rival_hops_label": "",
                "good_route_attrs": {},
                "good_route_summary": "",
                "rival_route_attrs": {},
                "rival_route_summary": "",
                "branch_name": "r1-dc1",
                "provenance_id": "provenance-v1-dacfa32d78994d2a",
                "subcase": "on_path_stage3",
                "method": "on_path_stage3"
              },
              {
                "role": "protect",
                "kind": "protect_on_path",
                "badge": "Protect at R2",
                "config_owner": "dc1",
                "verification_device": "r2",
                "at_router": "r2",
                "via_router": "r2",
                "good_path": [
                  "dc1",
                  "r2",
                  "r0"
                ],
                "good_path_label": "DC1 → R2 → R0",
                "rival_hops": [],
                "rival_hops_label": "",
                "good_route_attrs": {},
                "good_route_summary": "",
                "rival_route_attrs": {},
                "rival_route_summary": "",
                "branch_name": "r2-dc1",
                "provenance_id": "provenance-v1-6db03ed2e77c3129",
                "subcase": "on_path_stage3",
                "method": "on_path_stage3"
              },
              {
                "role": "protect",
                "kind": "protect_on_path",
                "badge": "Protect at R0",
                "config_owner": "dc1",
                "verification_device": "r0",
                "at_router": "r0",
                "via_router": "r0",
                "good_path": [
                  "dc1",
                  "r0"
                ],
                "good_path_label": "DC1 → R0",
                "rival_hops": [],
                "rival_hops_label": "",
                "good_route_attrs": {},
                "good_route_summary": "",
                "rival_route_attrs": {},
                "rival_route_summary": "",
                "branch_name": "r0-dc1",
                "provenance_id": "provenance-v1-b46c481a2e6c9a0b",
                "subcase": "on_path_stage3",
                "method": "on_path_stage3"
              }
            ],
            "provenance": {
              "constraint_provenance": [
                {
                  "formula": "Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__action",
                  "scope": "exact_atom",
                  "sources": [
                    {
                      "provenance_id": "provenance-v1-dacfa32d78994d2a",
                      "tagged_provenance_id": "provenance-v1-dacfa32d78994d2a@r0_r1_dc1",
                      "verification_device": "r1",
                      "branch_name": "r1-dc1",
                      "role": "protect",
                      "method": "on_path_stage3",
                      "path_id": "r0_r1_dc1"
                    },
                    {
                      "provenance_id": "provenance-v1-6db03ed2e77c3129",
                      "tagged_provenance_id": "provenance-v1-6db03ed2e77c3129@r0_r2_dc1",
                      "verification_device": "r2",
                      "branch_name": "r2-dc1",
                      "role": "protect",
                      "method": "on_path_stage3",
                      "path_id": "r0_r2_dc1"
                    },
                    {
                      "provenance_id": "provenance-v1-b46c481a2e6c9a0b",
                      "tagged_provenance_id": "provenance-v1-b46c481a2e6c9a0b@r0_dc1",
                      "verification_device": "r0",
                      "branch_name": "r0-dc1",
                      "role": "protect",
                      "method": "on_path_stage3",
                      "path_id": "r0_dc1"
                    }
                  ]
                }
              ],
              "binding_obligations": [
                {
                  "provenance_id": "provenance-v1-dacfa32d78994d2a",
                  "verification_device": "r1",
                  "branch_name": "r1-dc1",
                  "role": "protect",
                  "method": "on_path_stage3",
                  "display": "Permit",
                  "formula": "Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__action",
                  "peer_subcases": []
                },
                {
                  "provenance_id": "provenance-v1-6db03ed2e77c3129",
                  "verification_device": "r2",
                  "branch_name": "r2-dc1",
                  "role": "protect",
                  "method": "on_path_stage3",
                  "display": "Permit",
                  "formula": "Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__action",
                  "peer_subcases": []
                },
                {
                  "provenance_id": "provenance-v1-b46c481a2e6c9a0b",
                  "verification_device": "r0",
                  "branch_name": "r0-dc1",
                  "role": "protect",
                  "method": "on_path_stage3",
                  "display": "Permit",
                  "formula": "Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__action",
                  "peer_subcases": []
                }
              ]
            },
            "audit": null
          },
          "Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__enable": {
            "target": "Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__enable",
            "owner": "dc1",
            "level": "field",
            "configs": [
              "Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__enable"
            ],
            "display": "Enabled",
            "formula": "Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__enable",
            "unrestricted": false,
            "availability": "constrained",
            "relaxed_vs_stage4": false,
            "strictly_relaxed_vs_stage4": false,
            "stage4_display": null,
            "stage4_formula": null,
            "roles": [
              "protect"
            ],
            "contention_badges": [
              "Protect at R1",
              "Protect at R2",
              "Protect at R0"
            ],
            "contention_points": [
              {
                "role": "protect",
                "kind": "protect_on_path",
                "badge": "Protect at R1",
                "config_owner": "dc1",
                "verification_device": "r1",
                "at_router": "r1",
                "via_router": "r1",
                "good_path": [
                  "dc1",
                  "r1",
                  "r0"
                ],
                "good_path_label": "DC1 → R1 → R0",
                "rival_hops": [],
                "rival_hops_label": "",
                "good_route_attrs": {},
                "good_route_summary": "",
                "rival_route_attrs": {},
                "rival_route_summary": "",
                "branch_name": "r1-dc1",
                "provenance_id": "provenance-v1-dacfa32d78994d2a",
                "subcase": "on_path_stage3",
                "method": "on_path_stage3"
              },
              {
                "role": "protect",
                "kind": "protect_on_path",
                "badge": "Protect at R2",
                "config_owner": "dc1",
                "verification_device": "r2",
                "at_router": "r2",
                "via_router": "r2",
                "good_path": [
                  "dc1",
                  "r2",
                  "r0"
                ],
                "good_path_label": "DC1 → R2 → R0",
                "rival_hops": [],
                "rival_hops_label": "",
                "good_route_attrs": {},
                "good_route_summary": "",
                "rival_route_attrs": {},
                "rival_route_summary": "",
                "branch_name": "r2-dc1",
                "provenance_id": "provenance-v1-6db03ed2e77c3129",
                "subcase": "on_path_stage3",
                "method": "on_path_stage3"
              },
              {
                "role": "protect",
                "kind": "protect_on_path",
                "badge": "Protect at R0",
                "config_owner": "dc1",
                "verification_device": "r0",
                "at_router": "r0",
                "via_router": "r0",
                "good_path": [
                  "dc1",
                  "r0"
                ],
                "good_path_label": "DC1 → R0",
                "rival_hops": [],
                "rival_hops_label": "",
                "good_route_attrs": {},
                "good_route_summary": "",
                "rival_route_attrs": {},
                "rival_route_summary": "",
                "branch_name": "r0-dc1",
                "provenance_id": "provenance-v1-b46c481a2e6c9a0b",
                "subcase": "on_path_stage3",
                "method": "on_path_stage3"
              }
            ],
            "provenance": {
              "constraint_provenance": [
                {
                  "formula": "Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__enable",
                  "scope": "exact_atom",
                  "sources": [
                    {
                      "provenance_id": "provenance-v1-dacfa32d78994d2a",
                      "tagged_provenance_id": "provenance-v1-dacfa32d78994d2a@r0_r1_dc1",
                      "verification_device": "r1",
                      "branch_name": "r1-dc1",
                      "role": "protect",
                      "method": "on_path_stage3",
                      "path_id": "r0_r1_dc1"
                    },
                    {
                      "provenance_id": "provenance-v1-6db03ed2e77c3129",
                      "tagged_provenance_id": "provenance-v1-6db03ed2e77c3129@r0_r2_dc1",
                      "verification_device": "r2",
                      "branch_name": "r2-dc1",
                      "role": "protect",
                      "method": "on_path_stage3",
                      "path_id": "r0_r2_dc1"
                    },
                    {
                      "provenance_id": "provenance-v1-b46c481a2e6c9a0b",
                      "tagged_provenance_id": "provenance-v1-b46c481a2e6c9a0b@r0_dc1",
                      "verification_device": "r0",
                      "branch_name": "r0-dc1",
                      "role": "protect",
                      "method": "on_path_stage3",
                      "path_id": "r0_dc1"
                    }
                  ]
                }
              ],
              "binding_obligations": [
                {
                  "provenance_id": "provenance-v1-dacfa32d78994d2a",
                  "verification_device": "r1",
                  "branch_name": "r1-dc1",
                  "role": "protect",
                  "method": "on_path_stage3",
                  "display": "Enabled",
                  "formula": "Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__enable",
                  "peer_subcases": []
                },
                {
                  "provenance_id": "provenance-v1-6db03ed2e77c3129",
                  "verification_device": "r2",
                  "branch_name": "r2-dc1",
                  "role": "protect",
                  "method": "on_path_stage3",
                  "display": "Enabled",
                  "formula": "Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__enable",
                  "peer_subcases": []
                },
                {
                  "provenance_id": "provenance-v1-b46c481a2e6c9a0b",
                  "verification_device": "r0",
                  "branch_name": "r0-dc1",
                  "role": "protect",
                  "method": "on_path_stage3",
                  "display": "Enabled",
                  "formula": "Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__enable",
                  "peer_subcases": []
                }
              ]
            },
            "audit": null
          },
          "Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__ip": {
            "target": "Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__ip",
            "owner": "dc1",
            "level": "field",
            "configs": [
              "Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__ip",
              "Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask"
            ],
            "display": "(= (concat #b00000 ((_ extract 26 26) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 24 24) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 18 18) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 16 16) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 10 10) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 8 8) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 2 2) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 0 0) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) (bvnot (bvor (bvnot Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__ip) (bvnot Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask))))",
            "formula": "(= (concat #b00000 ((_ extract 26 26) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 24 24) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 18 18) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 16 16) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 10 10) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 8 8) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 2 2) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 0 0) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) (bvnot (bvor (bvnot Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__ip) (bvnot Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask))))",
            "unrestricted": false,
            "availability": "constrained",
            "relaxed_vs_stage4": false,
            "strictly_relaxed_vs_stage4": false,
            "stage4_display": null,
            "stage4_formula": null,
            "roles": [
              "protect"
            ],
            "contention_badges": [
              "Protect at R1",
              "Protect at R2",
              "Protect at R0"
            ],
            "contention_points": [
              {
                "role": "protect",
                "kind": "protect_on_path",
                "badge": "Protect at R1",
                "config_owner": "dc1",
                "verification_device": "r1",
                "at_router": "r1",
                "via_router": "r1",
                "good_path": [
                  "dc1",
                  "r1",
                  "r0"
                ],
                "good_path_label": "DC1 → R1 → R0",
                "rival_hops": [],
                "rival_hops_label": "",
                "good_route_attrs": {},
                "good_route_summary": "",
                "rival_route_attrs": {},
                "rival_route_summary": "",
                "branch_name": "r1-dc1",
                "provenance_id": "provenance-v1-dacfa32d78994d2a",
                "subcase": "on_path_stage3",
                "method": "on_path_stage3"
              },
              {
                "role": "protect",
                "kind": "protect_on_path",
                "badge": "Protect at R2",
                "config_owner": "dc1",
                "verification_device": "r2",
                "at_router": "r2",
                "via_router": "r2",
                "good_path": [
                  "dc1",
                  "r2",
                  "r0"
                ],
                "good_path_label": "DC1 → R2 → R0",
                "rival_hops": [],
                "rival_hops_label": "",
                "good_route_attrs": {},
                "good_route_summary": "",
                "rival_route_attrs": {},
                "rival_route_summary": "",
                "branch_name": "r2-dc1",
                "provenance_id": "provenance-v1-6db03ed2e77c3129",
                "subcase": "on_path_stage3",
                "method": "on_path_stage3"
              },
              {
                "role": "protect",
                "kind": "protect_on_path",
                "badge": "Protect at R0",
                "config_owner": "dc1",
                "verification_device": "r0",
                "at_router": "r0",
                "via_router": "r0",
                "good_path": [
                  "dc1",
                  "r0"
                ],
                "good_path_label": "DC1 → R0",
                "rival_hops": [],
                "rival_hops_label": "",
                "good_route_attrs": {},
                "good_route_summary": "",
                "rival_route_attrs": {},
                "rival_route_summary": "",
                "branch_name": "r0-dc1",
                "provenance_id": "provenance-v1-b46c481a2e6c9a0b",
                "subcase": "on_path_stage3",
                "method": "on_path_stage3"
              }
            ],
            "provenance": {
              "constraint_provenance": [
                {
                  "formula": "(= (concat #b00000 ((_ extract 26 26) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 24 24) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 18 18) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 16 16) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 10 10) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 8 8) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 2 2) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 0 0) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) (bvnot (bvor (bvnot Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__ip) (bvnot Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask))))",
                  "scope": "exact_atom",
                  "sources": [
                    {
                      "provenance_id": "provenance-v1-dacfa32d78994d2a",
                      "tagged_provenance_id": "provenance-v1-dacfa32d78994d2a@r0_r1_dc1",
                      "verification_device": "r1",
                      "branch_name": "r1-dc1",
                      "role": "protect",
                      "method": "on_path_stage3",
                      "path_id": "r0_r1_dc1"
                    },
                    {
                      "provenance_id": "provenance-v1-6db03ed2e77c3129",
                      "tagged_provenance_id": "provenance-v1-6db03ed2e77c3129@r0_r2_dc1",
                      "verification_device": "r2",
                      "branch_name": "r2-dc1",
                      "role": "protect",
                      "method": "on_path_stage3",
                      "path_id": "r0_r2_dc1"
                    },
                    {
                      "provenance_id": "provenance-v1-b46c481a2e6c9a0b",
                      "tagged_provenance_id": "provenance-v1-b46c481a2e6c9a0b@r0_dc1",
                      "verification_device": "r0",
                      "branch_name": "r0-dc1",
                      "role": "protect",
                      "method": "on_path_stage3",
                      "path_id": "r0_dc1"
                    }
                  ]
                }
              ],
              "binding_obligations": [
                {
                  "provenance_id": "provenance-v1-dacfa32d78994d2a",
                  "verification_device": "r1",
                  "branch_name": "r1-dc1",
                  "role": "protect",
                  "method": "on_path_stage3",
                  "display": "(= (concat #b00000 ((_ extract 26 26) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 24 24) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 18 18) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 16 16) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 10 10) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 8 8) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 2 2) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 0 0) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) (bvand Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__ip Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask))",
                  "formula": "(= (concat #b00000 ((_ extract 26 26) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 24 24) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 18 18) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 16 16) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 10 10) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 8 8) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 2 2) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 0 0) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) (bvand Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__ip Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask))",
                  "peer_subcases": []
                },
                {
                  "provenance_id": "provenance-v1-6db03ed2e77c3129",
                  "verification_device": "r2",
                  "branch_name": "r2-dc1",
                  "role": "protect",
                  "method": "on_path_stage3",
                  "display": "(= (concat #b00000 ((_ extract 26 26) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 24 24) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 18 18) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 16 16) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 10 10) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 8 8) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 2 2) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 0 0) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) (bvand Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__ip Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask))",
                  "formula": "(= (concat #b00000 ((_ extract 26 26) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 24 24) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 18 18) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 16 16) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 10 10) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 8 8) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 2 2) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 0 0) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) (bvand Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__ip Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask))",
                  "peer_subcases": []
                },
                {
                  "provenance_id": "provenance-v1-b46c481a2e6c9a0b",
                  "verification_device": "r0",
                  "branch_name": "r0-dc1",
                  "role": "protect",
                  "method": "on_path_stage3",
                  "display": "(= (concat #b00000 ((_ extract 26 26) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 24 24) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 18 18) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 16 16) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 10 10) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 8 8) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 2 2) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 0 0) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) (bvand Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__ip Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask))",
                  "formula": "(= (concat #b00000 ((_ extract 26 26) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 24 24) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 18 18) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 16 16) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 10 10) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 8 8) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 2 2) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 0 0) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) (bvand Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__ip Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask))",
                  "peer_subcases": []
                }
              ]
            },
            "audit": null
          },
          "Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__length": {
            "target": "Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__length",
            "owner": "dc1",
            "level": "field",
            "configs": [
              "Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__length"
            ],
            "display": "0 – 32",
            "formula": "(>= Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__length 0) AND (<= Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__length 32)",
            "unrestricted": false,
            "availability": "constrained",
            "relaxed_vs_stage4": false,
            "strictly_relaxed_vs_stage4": false,
            "stage4_display": null,
            "stage4_formula": null,
            "roles": [],
            "contention_badges": [],
            "contention_points": [],
            "provenance": {
              "constraint_provenance": [],
              "binding_obligations": []
            },
            "audit": null
          },
          "Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end": {
            "target": "Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end",
            "owner": "dc1",
            "level": "field",
            "configs": [
              "Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end"
            ],
            "display": "= 32",
            "formula": "(= Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end 32)",
            "unrestricted": false,
            "availability": "constrained",
            "relaxed_vs_stage4": false,
            "strictly_relaxed_vs_stage4": false,
            "stage4_display": null,
            "stage4_formula": null,
            "roles": [],
            "contention_badges": [],
            "contention_points": [],
            "provenance": {
              "constraint_provenance": [],
              "binding_obligations": []
            },
            "audit": null
          },
          "Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_start": {
            "target": "Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_start",
            "owner": "dc1",
            "level": "field",
            "configs": [
              "Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_start"
            ],
            "display": "= 32",
            "formula": "(= Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_start 32)",
            "unrestricted": false,
            "availability": "constrained",
            "relaxed_vs_stage4": false,
            "strictly_relaxed_vs_stage4": false,
            "stage4_display": null,
            "stage4_formula": null,
            "roles": [],
            "contention_badges": [],
            "contention_points": [],
            "provenance": {
              "constraint_provenance": [],
              "binding_obligations": []
            },
            "audit": null
          },
          "Config_dc1_RoutingPolicy_BLOCK_REIMPORT__Seq10__Line1__match_prefixlist_enable": {
            "target": "Config_dc1_RoutingPolicy_BLOCK_REIMPORT__Seq10__Line1__match_prefixlist_enable",
            "owner": "dc1",
            "level": "field",
            "configs": [
              "Config_dc1_RoutingPolicy_BLOCK_REIMPORT__Seq10__Line1__match_prefixlist_enable"
            ],
            "display": "Unrestricted",
            "formula": "true",
            "unrestricted": true,
            "availability": "unrestricted",
            "relaxed_vs_stage4": false,
            "strictly_relaxed_vs_stage4": false,
            "stage4_display": null,
            "stage4_formula": null,
            "roles": [],
            "contention_badges": [],
            "contention_points": [],
            "provenance": {
              "constraint_provenance": [],
              "binding_obligations": []
            },
            "audit": null
          },
          "Config_dc1_RoutingPolicy_ORIGINATE__Seq10__Line1__match_prefixlist_enable": {
            "target": "Config_dc1_RoutingPolicy_ORIGINATE__Seq10__Line1__match_prefixlist_enable",
            "owner": "dc1",
            "level": "field",
            "configs": [
              "Config_dc1_RoutingPolicy_ORIGINATE__Seq10__Line1__match_prefixlist_enable"
            ],
            "display": "Enabled",
            "formula": "Config_dc1_RoutingPolicy_ORIGINATE__Seq10__Line1__match_prefixlist_enable",
            "unrestricted": false,
            "availability": "constrained",
            "relaxed_vs_stage4": false,
            "strictly_relaxed_vs_stage4": false,
            "stage4_display": null,
            "stage4_formula": null,
            "roles": [
              "protect"
            ],
            "contention_badges": [
              "Protect at R1",
              "Protect at R2",
              "Protect at R0"
            ],
            "contention_points": [
              {
                "role": "protect",
                "kind": "protect_on_path",
                "badge": "Protect at R1",
                "config_owner": "dc1",
                "verification_device": "r1",
                "at_router": "r1",
                "via_router": "r1",
                "good_path": [
                  "dc1",
                  "r1",
                  "r0"
                ],
                "good_path_label": "DC1 → R1 → R0",
                "rival_hops": [],
                "rival_hops_label": "",
                "good_route_attrs": {},
                "good_route_summary": "",
                "rival_route_attrs": {},
                "rival_route_summary": "",
                "branch_name": "r1-dc1",
                "provenance_id": "provenance-v1-dacfa32d78994d2a",
                "subcase": "on_path_stage3",
                "method": "on_path_stage3"
              },
              {
                "role": "protect",
                "kind": "protect_on_path",
                "badge": "Protect at R2",
                "config_owner": "dc1",
                "verification_device": "r2",
                "at_router": "r2",
                "via_router": "r2",
                "good_path": [
                  "dc1",
                  "r2",
                  "r0"
                ],
                "good_path_label": "DC1 → R2 → R0",
                "rival_hops": [],
                "rival_hops_label": "",
                "good_route_attrs": {},
                "good_route_summary": "",
                "rival_route_attrs": {},
                "rival_route_summary": "",
                "branch_name": "r2-dc1",
                "provenance_id": "provenance-v1-6db03ed2e77c3129",
                "subcase": "on_path_stage3",
                "method": "on_path_stage3"
              },
              {
                "role": "protect",
                "kind": "protect_on_path",
                "badge": "Protect at R0",
                "config_owner": "dc1",
                "verification_device": "r0",
                "at_router": "r0",
                "via_router": "r0",
                "good_path": [
                  "dc1",
                  "r0"
                ],
                "good_path_label": "DC1 → R0",
                "rival_hops": [],
                "rival_hops_label": "",
                "good_route_attrs": {},
                "good_route_summary": "",
                "rival_route_attrs": {},
                "rival_route_summary": "",
                "branch_name": "r0-dc1",
                "provenance_id": "provenance-v1-b46c481a2e6c9a0b",
                "subcase": "on_path_stage3",
                "method": "on_path_stage3"
              }
            ],
            "provenance": {
              "constraint_provenance": [
                {
                  "formula": "Config_dc1_RoutingPolicy_ORIGINATE__Seq10__Line1__match_prefixlist_enable",
                  "scope": "exact_atom",
                  "sources": [
                    {
                      "provenance_id": "provenance-v1-dacfa32d78994d2a",
                      "tagged_provenance_id": "provenance-v1-dacfa32d78994d2a@r0_r1_dc1",
                      "verification_device": "r1",
                      "branch_name": "r1-dc1",
                      "role": "protect",
                      "method": "on_path_stage3",
                      "path_id": "r0_r1_dc1"
                    },
                    {
                      "provenance_id": "provenance-v1-6db03ed2e77c3129",
                      "tagged_provenance_id": "provenance-v1-6db03ed2e77c3129@r0_r2_dc1",
                      "verification_device": "r2",
                      "branch_name": "r2-dc1",
                      "role": "protect",
                      "method": "on_path_stage3",
                      "path_id": "r0_r2_dc1"
                    },
                    {
                      "provenance_id": "provenance-v1-b46c481a2e6c9a0b",
                      "tagged_provenance_id": "provenance-v1-b46c481a2e6c9a0b@r0_dc1",
                      "verification_device": "r0",
                      "branch_name": "r0-dc1",
                      "role": "protect",
                      "method": "on_path_stage3",
                      "path_id": "r0_dc1"
                    }
                  ]
                }
              ],
              "binding_obligations": [
                {
                  "provenance_id": "provenance-v1-dacfa32d78994d2a",
                  "verification_device": "r1",
                  "branch_name": "r1-dc1",
                  "role": "protect",
                  "method": "on_path_stage3",
                  "display": "Enabled",
                  "formula": "Config_dc1_RoutingPolicy_ORIGINATE__Seq10__Line1__match_prefixlist_enable",
                  "peer_subcases": []
                },
                {
                  "provenance_id": "provenance-v1-6db03ed2e77c3129",
                  "verification_device": "r2",
                  "branch_name": "r2-dc1",
                  "role": "protect",
                  "method": "on_path_stage3",
                  "display": "Enabled",
                  "formula": "Config_dc1_RoutingPolicy_ORIGINATE__Seq10__Line1__match_prefixlist_enable",
                  "peer_subcases": []
                },
                {
                  "provenance_id": "provenance-v1-b46c481a2e6c9a0b",
                  "verification_device": "r0",
                  "branch_name": "r0-dc1",
                  "role": "protect",
                  "method": "on_path_stage3",
                  "display": "Enabled",
                  "formula": "Config_dc1_RoutingPolicy_ORIGINATE__Seq10__Line1__match_prefixlist_enable",
                  "peer_subcases": []
                }
              ]
            },
            "audit": null
          }
        },
        "lines": {
          "Config_dc1_RouteFilterList_TARGET__Line1": {
            "target": "Config_dc1_RouteFilterList_TARGET__Line1",
            "owner": "dc1",
            "level": "line",
            "configs": [
              "Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__action",
              "Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__enable",
              "Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__ip",
              "Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__length",
              "Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask",
              "Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end",
              "Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_start"
            ],
            "display": "Permit · Enabled · = 32 · (>= Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_start Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__length) · (= (concat #b00000 ((_ extract 26 26) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 24 24) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 18 18) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 16 16) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 10 10) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 8 8) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 2 2) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 0 0) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) (bvnot (bvor (bvnot Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__ip) (bvnot Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask))))",
            "formula": "(>= Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__length 0) AND (<= Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_start 32) AND (>= Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_start Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__length) AND (= (concat #b00000 ((_ extract 26 26) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 24 24) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 18 18) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 16 16) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 10 10) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 8 8) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 2 2) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 0 0) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) (bvnot (bvor (bvnot Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__ip) (bvnot Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask)))) AND Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__action AND Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__enable AND (= Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end 32)",
            "unrestricted": false,
            "availability": "constrained",
            "relaxed_vs_stage4": false,
            "strictly_relaxed_vs_stage4": false,
            "stage4_display": null,
            "stage4_formula": null,
            "roles": [
              "protect"
            ],
            "contention_badges": [
              "Protect at R1",
              "Protect at R2",
              "Protect at R0"
            ],
            "contention_points": [
              {
                "role": "protect",
                "kind": "protect_on_path",
                "badge": "Protect at R1",
                "config_owner": "dc1",
                "verification_device": "r1",
                "at_router": "r1",
                "via_router": "r1",
                "good_path": [
                  "dc1",
                  "r1",
                  "r0"
                ],
                "good_path_label": "DC1 → R1 → R0",
                "rival_hops": [],
                "rival_hops_label": "",
                "good_route_attrs": {},
                "good_route_summary": "",
                "rival_route_attrs": {},
                "rival_route_summary": "",
                "branch_name": "r1-dc1",
                "provenance_id": "provenance-v1-dacfa32d78994d2a",
                "subcase": "on_path_stage3",
                "method": "on_path_stage3"
              },
              {
                "role": "protect",
                "kind": "protect_on_path",
                "badge": "Protect at R2",
                "config_owner": "dc1",
                "verification_device": "r2",
                "at_router": "r2",
                "via_router": "r2",
                "good_path": [
                  "dc1",
                  "r2",
                  "r0"
                ],
                "good_path_label": "DC1 → R2 → R0",
                "rival_hops": [],
                "rival_hops_label": "",
                "good_route_attrs": {},
                "good_route_summary": "",
                "rival_route_attrs": {},
                "rival_route_summary": "",
                "branch_name": "r2-dc1",
                "provenance_id": "provenance-v1-6db03ed2e77c3129",
                "subcase": "on_path_stage3",
                "method": "on_path_stage3"
              },
              {
                "role": "protect",
                "kind": "protect_on_path",
                "badge": "Protect at R0",
                "config_owner": "dc1",
                "verification_device": "r0",
                "at_router": "r0",
                "via_router": "r0",
                "good_path": [
                  "dc1",
                  "r0"
                ],
                "good_path_label": "DC1 → R0",
                "rival_hops": [],
                "rival_hops_label": "",
                "good_route_attrs": {},
                "good_route_summary": "",
                "rival_route_attrs": {},
                "rival_route_summary": "",
                "branch_name": "r0-dc1",
                "provenance_id": "provenance-v1-b46c481a2e6c9a0b",
                "subcase": "on_path_stage3",
                "method": "on_path_stage3"
              }
            ],
            "provenance": {
              "constraint_provenance": [
                {
                  "formula": "(>= Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__length 0)",
                  "scope": "exact_atom",
                  "sources": [
                    {
                      "provenance_id": "provenance-v1-dacfa32d78994d2a",
                      "tagged_provenance_id": "provenance-v1-dacfa32d78994d2a@r0_r1_dc1",
                      "verification_device": "r1",
                      "branch_name": "r1-dc1",
                      "role": "protect",
                      "method": "on_path_stage3",
                      "path_id": "r0_r1_dc1"
                    },
                    {
                      "provenance_id": "provenance-v1-6db03ed2e77c3129",
                      "tagged_provenance_id": "provenance-v1-6db03ed2e77c3129@r0_r2_dc1",
                      "verification_device": "r2",
                      "branch_name": "r2-dc1",
                      "role": "protect",
                      "method": "on_path_stage3",
                      "path_id": "r0_r2_dc1"
                    },
                    {
                      "provenance_id": "provenance-v1-b46c481a2e6c9a0b",
                      "tagged_provenance_id": "provenance-v1-b46c481a2e6c9a0b@r0_dc1",
                      "verification_device": "r0",
                      "branch_name": "r0-dc1",
                      "role": "protect",
                      "method": "on_path_stage3",
                      "path_id": "r0_dc1"
                    }
                  ]
                },
                {
                  "formula": "(<= Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_start 32)",
                  "scope": "exact_atom",
                  "sources": [
                    {
                      "provenance_id": "provenance-v1-dacfa32d78994d2a",
                      "tagged_provenance_id": "provenance-v1-dacfa32d78994d2a@r0_r1_dc1",
                      "verification_device": "r1",
                      "branch_name": "r1-dc1",
                      "role": "protect",
                      "method": "on_path_stage3",
                      "path_id": "r0_r1_dc1"
                    },
                    {
                      "provenance_id": "provenance-v1-6db03ed2e77c3129",
                      "tagged_provenance_id": "provenance-v1-6db03ed2e77c3129@r0_r2_dc1",
                      "verification_device": "r2",
                      "branch_name": "r2-dc1",
                      "role": "protect",
                      "method": "on_path_stage3",
                      "path_id": "r0_r2_dc1"
                    },
                    {
                      "provenance_id": "provenance-v1-b46c481a2e6c9a0b",
                      "tagged_provenance_id": "provenance-v1-b46c481a2e6c9a0b@r0_dc1",
                      "verification_device": "r0",
                      "branch_name": "r0-dc1",
                      "role": "protect",
                      "method": "on_path_stage3",
                      "path_id": "r0_dc1"
                    }
                  ]
                },
                {
                  "formula": "(>= Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_start Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__length)",
                  "scope": "exact_atom",
                  "sources": [
                    {
                      "provenance_id": "provenance-v1-dacfa32d78994d2a",
                      "tagged_provenance_id": "provenance-v1-dacfa32d78994d2a@r0_r1_dc1",
                      "verification_device": "r1",
                      "branch_name": "r1-dc1",
                      "role": "protect",
                      "method": "on_path_stage3",
                      "path_id": "r0_r1_dc1"
                    },
                    {
                      "provenance_id": "provenance-v1-6db03ed2e77c3129",
                      "tagged_provenance_id": "provenance-v1-6db03ed2e77c3129@r0_r2_dc1",
                      "verification_device": "r2",
                      "branch_name": "r2-dc1",
                      "role": "protect",
                      "method": "on_path_stage3",
                      "path_id": "r0_r2_dc1"
                    },
                    {
                      "provenance_id": "provenance-v1-b46c481a2e6c9a0b",
                      "tagged_provenance_id": "provenance-v1-b46c481a2e6c9a0b@r0_dc1",
                      "verification_device": "r0",
                      "branch_name": "r0-dc1",
                      "role": "protect",
                      "method": "on_path_stage3",
                      "path_id": "r0_dc1"
                    }
                  ]
                },
                {
                  "formula": "(= (concat #b00000 ((_ extract 26 26) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 24 24) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 18 18) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 16 16) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 10 10) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 8 8) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 2 2) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 0 0) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) (bvnot (bvor (bvnot Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__ip) (bvnot Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask))))",
                  "scope": "exact_atom",
                  "sources": [
                    {
                      "provenance_id": "provenance-v1-dacfa32d78994d2a",
                      "tagged_provenance_id": "provenance-v1-dacfa32d78994d2a@r0_r1_dc1",
                      "verification_device": "r1",
                      "branch_name": "r1-dc1",
                      "role": "protect",
                      "method": "on_path_stage3",
                      "path_id": "r0_r1_dc1"
                    },
                    {
                      "provenance_id": "provenance-v1-6db03ed2e77c3129",
                      "tagged_provenance_id": "provenance-v1-6db03ed2e77c3129@r0_r2_dc1",
                      "verification_device": "r2",
                      "branch_name": "r2-dc1",
                      "role": "protect",
                      "method": "on_path_stage3",
                      "path_id": "r0_r2_dc1"
                    },
                    {
                      "provenance_id": "provenance-v1-b46c481a2e6c9a0b",
                      "tagged_provenance_id": "provenance-v1-b46c481a2e6c9a0b@r0_dc1",
                      "verification_device": "r0",
                      "branch_name": "r0-dc1",
                      "role": "protect",
                      "method": "on_path_stage3",
                      "path_id": "r0_dc1"
                    }
                  ]
                },
                {
                  "formula": "Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__action",
                  "scope": "exact_atom",
                  "sources": [
                    {
                      "provenance_id": "provenance-v1-dacfa32d78994d2a",
                      "tagged_provenance_id": "provenance-v1-dacfa32d78994d2a@r0_r1_dc1",
                      "verification_device": "r1",
                      "branch_name": "r1-dc1",
                      "role": "protect",
                      "method": "on_path_stage3",
                      "path_id": "r0_r1_dc1"
                    },
                    {
                      "provenance_id": "provenance-v1-6db03ed2e77c3129",
                      "tagged_provenance_id": "provenance-v1-6db03ed2e77c3129@r0_r2_dc1",
                      "verification_device": "r2",
                      "branch_name": "r2-dc1",
                      "role": "protect",
                      "method": "on_path_stage3",
                      "path_id": "r0_r2_dc1"
                    },
                    {
                      "provenance_id": "provenance-v1-b46c481a2e6c9a0b",
                      "tagged_provenance_id": "provenance-v1-b46c481a2e6c9a0b@r0_dc1",
                      "verification_device": "r0",
                      "branch_name": "r0-dc1",
                      "role": "protect",
                      "method": "on_path_stage3",
                      "path_id": "r0_dc1"
                    }
                  ]
                },
                {
                  "formula": "Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__enable",
                  "scope": "exact_atom",
                  "sources": [
                    {
                      "provenance_id": "provenance-v1-dacfa32d78994d2a",
                      "tagged_provenance_id": "provenance-v1-dacfa32d78994d2a@r0_r1_dc1",
                      "verification_device": "r1",
                      "branch_name": "r1-dc1",
                      "role": "protect",
                      "method": "on_path_stage3",
                      "path_id": "r0_r1_dc1"
                    },
                    {
                      "provenance_id": "provenance-v1-6db03ed2e77c3129",
                      "tagged_provenance_id": "provenance-v1-6db03ed2e77c3129@r0_r2_dc1",
                      "verification_device": "r2",
                      "branch_name": "r2-dc1",
                      "role": "protect",
                      "method": "on_path_stage3",
                      "path_id": "r0_r2_dc1"
                    },
                    {
                      "provenance_id": "provenance-v1-b46c481a2e6c9a0b",
                      "tagged_provenance_id": "provenance-v1-b46c481a2e6c9a0b@r0_dc1",
                      "verification_device": "r0",
                      "branch_name": "r0-dc1",
                      "role": "protect",
                      "method": "on_path_stage3",
                      "path_id": "r0_dc1"
                    }
                  ]
                },
                {
                  "formula": "(= Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end 32)",
                  "scope": "exact_atom",
                  "sources": [
                    {
                      "provenance_id": "provenance-v1-dacfa32d78994d2a",
                      "tagged_provenance_id": "provenance-v1-dacfa32d78994d2a@r0_r1_dc1",
                      "verification_device": "r1",
                      "branch_name": "r1-dc1",
                      "role": "protect",
                      "method": "on_path_stage3",
                      "path_id": "r0_r1_dc1"
                    },
                    {
                      "provenance_id": "provenance-v1-6db03ed2e77c3129",
                      "tagged_provenance_id": "provenance-v1-6db03ed2e77c3129@r0_r2_dc1",
                      "verification_device": "r2",
                      "branch_name": "r2-dc1",
                      "role": "protect",
                      "method": "on_path_stage3",
                      "path_id": "r0_r2_dc1"
                    },
                    {
                      "provenance_id": "provenance-v1-b46c481a2e6c9a0b",
                      "tagged_provenance_id": "provenance-v1-b46c481a2e6c9a0b@r0_dc1",
                      "verification_device": "r0",
                      "branch_name": "r0-dc1",
                      "role": "protect",
                      "method": "on_path_stage3",
                      "path_id": "r0_dc1"
                    }
                  ]
                }
              ],
              "binding_obligations": [
                {
                  "provenance_id": "provenance-v1-dacfa32d78994d2a",
                  "verification_device": "r1",
                  "branch_name": "r1-dc1",
                  "role": "protect",
                  "method": "on_path_stage3",
                  "display": "Permit · Enabled · = 32 · (>= Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_start Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__length) · (= (concat #b00000 ((_ extract 26 26) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 24 24) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 18 18) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 16 16) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 10 10) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 8 8) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 2 2) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 0 0) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) (bvand Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__ip Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask))",
                  "formula": "(>= Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__length 0) AND (<= Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_start 32) AND (>= Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_start Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__length) AND (= (concat #b00000 ((_ extract 26 26) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 24 24) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 18 18) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 16 16) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 10 10) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 8 8) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 2 2) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 0 0) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) (bvand Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__ip Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) AND (= Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__action true) AND (= Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__enable true) AND (= Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end 32)",
                  "peer_subcases": []
                },
                {
                  "provenance_id": "provenance-v1-6db03ed2e77c3129",
                  "verification_device": "r2",
                  "branch_name": "r2-dc1",
                  "role": "protect",
                  "method": "on_path_stage3",
                  "display": "Permit · Enabled · = 32 · (>= Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_start Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__length) · (= (concat #b00000 ((_ extract 26 26) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 24 24) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 18 18) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 16 16) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 10 10) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 8 8) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 2 2) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 0 0) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) (bvand Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__ip Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask))",
                  "formula": "(>= Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__length 0) AND (<= Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_start 32) AND (>= Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_start Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__length) AND (= (concat #b00000 ((_ extract 26 26) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 24 24) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 18 18) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 16 16) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 10 10) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 8 8) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 2 2) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 0 0) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) (bvand Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__ip Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) AND (= Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__action true) AND (= Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__enable true) AND (= Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end 32)",
                  "peer_subcases": []
                },
                {
                  "provenance_id": "provenance-v1-b46c481a2e6c9a0b",
                  "verification_device": "r0",
                  "branch_name": "r0-dc1",
                  "role": "protect",
                  "method": "on_path_stage3",
                  "display": "Permit · Enabled · = 32 · (>= Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_start Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__length) · (= (concat #b00000 ((_ extract 26 26) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 24 24) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 18 18) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 16 16) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 10 10) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 8 8) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 2 2) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 0 0) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) (bvand Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__ip Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask))",
                  "formula": "(>= Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__length 0) AND (<= Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_start 32) AND (>= Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_start Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__length) AND (= (concat #b00000 ((_ extract 26 26) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 24 24) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 18 18) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 16 16) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 10 10) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 8 8) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 2 2) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 0 0) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) (bvand Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__ip Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) AND (= Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__action true) AND (= Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__enable true) AND (= Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end 32)",
                  "peer_subcases": []
                }
              ]
            },
            "audit": null
          },
          "Config_dc1_RoutingPolicy_BLOCK_REIMPORT__Seq10__Line1": {
            "target": "Config_dc1_RoutingPolicy_BLOCK_REIMPORT__Seq10__Line1",
            "owner": "dc1",
            "level": "line",
            "configs": [
              "Config_dc1_RoutingPolicy_BLOCK_REIMPORT__Seq10__Line1__match_prefixlist_enable"
            ],
            "display": "Unrestricted",
            "formula": "true",
            "unrestricted": true,
            "availability": "unrestricted",
            "relaxed_vs_stage4": false,
            "strictly_relaxed_vs_stage4": false,
            "stage4_display": null,
            "stage4_formula": null,
            "roles": [],
            "contention_badges": [],
            "contention_points": [],
            "provenance": {
              "constraint_provenance": [],
              "binding_obligations": []
            },
            "audit": null
          },
          "Config_dc1_RoutingPolicy_ORIGINATE__Seq10__Line1": {
            "target": "Config_dc1_RoutingPolicy_ORIGINATE__Seq10__Line1",
            "owner": "dc1",
            "level": "line",
            "configs": [
              "Config_dc1_RoutingPolicy_ORIGINATE__Seq10__Line1__match_prefixlist_enable"
            ],
            "display": "Enabled",
            "formula": "Config_dc1_RoutingPolicy_ORIGINATE__Seq10__Line1__match_prefixlist_enable",
            "unrestricted": false,
            "availability": "constrained",
            "relaxed_vs_stage4": false,
            "strictly_relaxed_vs_stage4": false,
            "stage4_display": null,
            "stage4_formula": null,
            "roles": [
              "protect"
            ],
            "contention_badges": [
              "Protect at R1",
              "Protect at R2",
              "Protect at R0"
            ],
            "contention_points": [
              {
                "role": "protect",
                "kind": "protect_on_path",
                "badge": "Protect at R1",
                "config_owner": "dc1",
                "verification_device": "r1",
                "at_router": "r1",
                "via_router": "r1",
                "good_path": [
                  "dc1",
                  "r1",
                  "r0"
                ],
                "good_path_label": "DC1 → R1 → R0",
                "rival_hops": [],
                "rival_hops_label": "",
                "good_route_attrs": {},
                "good_route_summary": "",
                "rival_route_attrs": {},
                "rival_route_summary": "",
                "branch_name": "r1-dc1",
                "provenance_id": "provenance-v1-dacfa32d78994d2a",
                "subcase": "on_path_stage3",
                "method": "on_path_stage3"
              },
              {
                "role": "protect",
                "kind": "protect_on_path",
                "badge": "Protect at R2",
                "config_owner": "dc1",
                "verification_device": "r2",
                "at_router": "r2",
                "via_router": "r2",
                "good_path": [
                  "dc1",
                  "r2",
                  "r0"
                ],
                "good_path_label": "DC1 → R2 → R0",
                "rival_hops": [],
                "rival_hops_label": "",
                "good_route_attrs": {},
                "good_route_summary": "",
                "rival_route_attrs": {},
                "rival_route_summary": "",
                "branch_name": "r2-dc1",
                "provenance_id": "provenance-v1-6db03ed2e77c3129",
                "subcase": "on_path_stage3",
                "method": "on_path_stage3"
              },
              {
                "role": "protect",
                "kind": "protect_on_path",
                "badge": "Protect at R0",
                "config_owner": "dc1",
                "verification_device": "r0",
                "at_router": "r0",
                "via_router": "r0",
                "good_path": [
                  "dc1",
                  "r0"
                ],
                "good_path_label": "DC1 → R0",
                "rival_hops": [],
                "rival_hops_label": "",
                "good_route_attrs": {},
                "good_route_summary": "",
                "rival_route_attrs": {},
                "rival_route_summary": "",
                "branch_name": "r0-dc1",
                "provenance_id": "provenance-v1-b46c481a2e6c9a0b",
                "subcase": "on_path_stage3",
                "method": "on_path_stage3"
              }
            ],
            "provenance": {
              "constraint_provenance": [
                {
                  "formula": "Config_dc1_RoutingPolicy_ORIGINATE__Seq10__Line1__match_prefixlist_enable",
                  "scope": "exact_atom",
                  "sources": [
                    {
                      "provenance_id": "provenance-v1-dacfa32d78994d2a",
                      "tagged_provenance_id": "provenance-v1-dacfa32d78994d2a@r0_r1_dc1",
                      "verification_device": "r1",
                      "branch_name": "r1-dc1",
                      "role": "protect",
                      "method": "on_path_stage3",
                      "path_id": "r0_r1_dc1"
                    },
                    {
                      "provenance_id": "provenance-v1-6db03ed2e77c3129",
                      "tagged_provenance_id": "provenance-v1-6db03ed2e77c3129@r0_r2_dc1",
                      "verification_device": "r2",
                      "branch_name": "r2-dc1",
                      "role": "protect",
                      "method": "on_path_stage3",
                      "path_id": "r0_r2_dc1"
                    },
                    {
                      "provenance_id": "provenance-v1-b46c481a2e6c9a0b",
                      "tagged_provenance_id": "provenance-v1-b46c481a2e6c9a0b@r0_dc1",
                      "verification_device": "r0",
                      "branch_name": "r0-dc1",
                      "role": "protect",
                      "method": "on_path_stage3",
                      "path_id": "r0_dc1"
                    }
                  ]
                }
              ],
              "binding_obligations": [
                {
                  "provenance_id": "provenance-v1-dacfa32d78994d2a",
                  "verification_device": "r1",
                  "branch_name": "r1-dc1",
                  "role": "protect",
                  "method": "on_path_stage3",
                  "display": "Enabled",
                  "formula": "Config_dc1_RoutingPolicy_ORIGINATE__Seq10__Line1__match_prefixlist_enable",
                  "peer_subcases": []
                },
                {
                  "provenance_id": "provenance-v1-6db03ed2e77c3129",
                  "verification_device": "r2",
                  "branch_name": "r2-dc1",
                  "role": "protect",
                  "method": "on_path_stage3",
                  "display": "Enabled",
                  "formula": "Config_dc1_RoutingPolicy_ORIGINATE__Seq10__Line1__match_prefixlist_enable",
                  "peer_subcases": []
                },
                {
                  "provenance_id": "provenance-v1-b46c481a2e6c9a0b",
                  "verification_device": "r0",
                  "branch_name": "r0-dc1",
                  "role": "protect",
                  "method": "on_path_stage3",
                  "display": "Enabled",
                  "formula": "Config_dc1_RoutingPolicy_ORIGINATE__Seq10__Line1__match_prefixlist_enable",
                  "peer_subcases": []
                }
              ]
            },
            "audit": null
          }
        }
      },
      "dc2": {
        "fields": {
          "Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__action": {
            "target": "Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__action",
            "owner": "dc2",
            "level": "field",
            "configs": [
              "Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__action"
            ],
            "display": "Permit",
            "formula": "Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__action",
            "unrestricted": false,
            "availability": "constrained",
            "relaxed_vs_stage4": false,
            "strictly_relaxed_vs_stage4": false,
            "stage4_display": null,
            "stage4_formula": null,
            "roles": [
              "protect",
              "block"
            ],
            "contention_badges": [
              "Block at R1",
              "Block at R2",
              "Block at R0 (via R2)",
              "Protect at R2"
            ],
            "contention_points": [
              {
                "role": "block",
                "kind": "block_on_path_peer",
                "badge": "Block at R1",
                "config_owner": "dc2",
                "verification_device": "dc2",
                "at_router": "r1",
                "via_router": null,
                "good_path": [
                  "dc1",
                  "r1",
                  "r0"
                ],
                "good_path_label": "DC1 → R1 → R0",
                "rival_hops": [
                  "dc2",
                  "r1"
                ],
                "rival_hops_label": "DC2 → R1",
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
                "branch_name": "dc2",
                "provenance_id": "provenance-v1-401997cfbf66fc47",
                "subcase": "subcase_2c_on_path",
                "method": "ag_general_qe:symbolic-line-specialization"
              },
              {
                "role": "block",
                "kind": "block_multihop_peer",
                "badge": "Block at R2",
                "config_owner": "dc2",
                "verification_device": "dc2",
                "at_router": "r2",
                "via_router": null,
                "good_path": [
                  "dc1",
                  "r1",
                  "r0"
                ],
                "good_path_label": "DC1 → R1 → R0",
                "rival_hops": [
                  "dc2",
                  "r2"
                ],
                "rival_hops_label": "DC2 → R2",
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
                "branch_name": "dc2",
                "provenance_id": "provenance-v1-401997cfbf66fc47",
                "subcase": "subcase_2d_off_path_mono",
                "method": "ag_general_qe:symbolic-line-specialization"
              },
              {
                "role": "block",
                "kind": "block_on_path_peer",
                "badge": "Block at R0 (via R2)",
                "config_owner": "dc2",
                "verification_device": "r2",
                "at_router": "r0",
                "via_router": "r2",
                "good_path": [
                  "dc1",
                  "r1",
                  "r0"
                ],
                "good_path_label": "DC1 → R1 → R0",
                "rival_hops": [
                  "dc1",
                  "r2",
                  "r0"
                ],
                "rival_hops_label": "DC1 → R2 → R0",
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
                "branch_name": "r2-dc1",
                "provenance_id": "provenance-v1-6db03ed2e77c3129",
                "subcase": "subcase_2c_on_path",
                "method": "ag_general_qe:symbolic-line-specialization"
              },
              {
                "role": "block",
                "kind": "block_on_path_peer",
                "badge": "Block at R0 (via R2)",
                "config_owner": "dc2",
                "verification_device": "r2",
                "at_router": "r0",
                "via_router": "r2",
                "good_path": [
                  "dc1",
                  "r1",
                  "r0"
                ],
                "good_path_label": "DC1 → R1 → R0",
                "rival_hops": [
                  "dc2",
                  "r2",
                  "r0"
                ],
                "rival_hops_label": "DC2 → R2 → R0",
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
                "branch_name": "r2-dc2",
                "provenance_id": "provenance-v1-ea4cc8ea62b6a8e5",
                "subcase": "subcase_2c_on_path",
                "method": "ag_general_qe:symbolic-line-specialization"
              },
              {
                "role": "block",
                "kind": "block_multihop_peer",
                "badge": "Block at R1",
                "config_owner": "dc2",
                "verification_device": "dc2",
                "at_router": "r1",
                "via_router": null,
                "good_path": [
                  "dc1",
                  "r2",
                  "r0"
                ],
                "good_path_label": "DC1 → R2 → R0",
                "rival_hops": [
                  "dc2",
                  "r1"
                ],
                "rival_hops_label": "DC2 → R1",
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
                "branch_name": "dc2",
                "provenance_id": "provenance-v1-401997cfbf66fc47",
                "subcase": "subcase_2d_off_path_mono",
                "method": "ag_general_qe:symbolic-line-specialization"
              },
              {
                "role": "block",
                "kind": "block_on_path_peer",
                "badge": "Block at R2",
                "config_owner": "dc2",
                "verification_device": "dc2",
                "at_router": "r2",
                "via_router": null,
                "good_path": [
                  "dc1",
                  "r2",
                  "r0"
                ],
                "good_path_label": "DC1 → R2 → R0",
                "rival_hops": [
                  "dc2",
                  "r2"
                ],
                "rival_hops_label": "DC2 → R2",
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
                "branch_name": "dc2",
                "provenance_id": "provenance-v1-401997cfbf66fc47",
                "subcase": "subcase_2c_on_path",
                "method": "ag_general_qe:symbolic-line-specialization"
              },
              {
                "role": "protect",
                "kind": "protect_on_path",
                "badge": "Protect at R2",
                "config_owner": "dc2",
                "verification_device": "r2",
                "at_router": "r2",
                "via_router": "r2",
                "good_path": [
                  "dc1",
                  "r2",
                  "r0"
                ],
                "good_path_label": "DC1 → R2 → R0",
                "rival_hops": [],
                "rival_hops_label": "",
                "good_route_attrs": {},
                "good_route_summary": "",
                "rival_route_attrs": {},
                "rival_route_summary": "",
                "branch_name": "r2-dc1",
                "provenance_id": "provenance-v1-6db03ed2e77c3129",
                "subcase": "on_path_stage3",
                "method": "on_path_stage3"
              },
              {
                "role": "block",
                "kind": "block_multihop_peer",
                "badge": "Block at R1",
                "config_owner": "dc2",
                "verification_device": "dc2",
                "at_router": "r1",
                "via_router": null,
                "good_path": [
                  "dc1",
                  "r0"
                ],
                "good_path_label": "DC1 → R0",
                "rival_hops": [
                  "dc2",
                  "r1"
                ],
                "rival_hops_label": "DC2 → R1",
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
                "branch_name": "dc2",
                "provenance_id": "provenance-v1-401997cfbf66fc47",
                "subcase": "subcase_2d_off_path_mono",
                "method": "ag_general_qe:symbolic-line-specialization"
              },
              {
                "role": "block",
                "kind": "block_multihop_peer",
                "badge": "Block at R2",
                "config_owner": "dc2",
                "verification_device": "dc2",
                "at_router": "r2",
                "via_router": null,
                "good_path": [
                  "dc1",
                  "r0"
                ],
                "good_path_label": "DC1 → R0",
                "rival_hops": [
                  "dc2",
                  "r2"
                ],
                "rival_hops_label": "DC2 → R2",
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
                "branch_name": "dc2",
                "provenance_id": "provenance-v1-401997cfbf66fc47",
                "subcase": "subcase_2d_off_path_mono",
                "method": "ag_general_qe:symbolic-line-specialization"
              }
            ],
            "provenance": {
              "constraint_provenance": [
                {
                  "formula": "Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__action",
                  "scope": "exact_atom",
                  "sources": [
                    {
                      "provenance_id": "provenance-v1-401997cfbf66fc47",
                      "tagged_provenance_id": "provenance-v1-401997cfbf66fc47@r0_r1_dc1",
                      "verification_device": "dc2",
                      "branch_name": "dc2",
                      "role": "block",
                      "method": "ag_general_qe:symbolic-line-specialization",
                      "path_id": "r0_r1_dc1"
                    },
                    {
                      "provenance_id": "provenance-v1-6db03ed2e77c3129",
                      "tagged_provenance_id": "provenance-v1-6db03ed2e77c3129@r0_r1_dc1",
                      "verification_device": "r2",
                      "branch_name": "r2-dc1",
                      "role": "block",
                      "method": "ag_general_qe:symbolic-line-specialization",
                      "path_id": "r0_r1_dc1"
                    },
                    {
                      "provenance_id": "provenance-v1-ea4cc8ea62b6a8e5",
                      "tagged_provenance_id": "provenance-v1-ea4cc8ea62b6a8e5@r0_r1_dc1",
                      "verification_device": "r2",
                      "branch_name": "r2-dc2",
                      "role": "block",
                      "method": "ag_general_qe:symbolic-line-specialization",
                      "path_id": "r0_r1_dc1"
                    },
                    {
                      "provenance_id": "provenance-v1-401997cfbf66fc47",
                      "tagged_provenance_id": "provenance-v1-401997cfbf66fc47@r0_r2_dc1",
                      "verification_device": "dc2",
                      "branch_name": "dc2",
                      "role": "block",
                      "method": "ag_general_qe:symbolic-line-specialization",
                      "path_id": "r0_r2_dc1"
                    },
                    {
                      "provenance_id": "provenance-v1-6db03ed2e77c3129",
                      "tagged_provenance_id": "provenance-v1-6db03ed2e77c3129@r0_r2_dc1",
                      "verification_device": "r2",
                      "branch_name": "r2-dc1",
                      "role": "protect",
                      "method": "on_path_stage3",
                      "path_id": "r0_r2_dc1"
                    },
                    {
                      "provenance_id": "provenance-v1-401997cfbf66fc47",
                      "tagged_provenance_id": "provenance-v1-401997cfbf66fc47@r0_dc1",
                      "verification_device": "dc2",
                      "branch_name": "dc2",
                      "role": "block",
                      "method": "ag_general_qe:symbolic-line-specialization",
                      "path_id": "r0_dc1"
                    }
                  ]
                }
              ],
              "binding_obligations": [
                {
                  "provenance_id": "provenance-v1-401997cfbf66fc47",
                  "verification_device": "dc2",
                  "branch_name": "dc2",
                  "role": "block",
                  "method": "ag_general_qe:symbolic-line-specialization",
                  "display": "Permit",
                  "formula": "Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__action",
                  "peer_subcases": [
                    "r1:subcase_2c_on_path",
                    "r2:subcase_2d_off_path_mono"
                  ]
                },
                {
                  "provenance_id": "provenance-v1-6db03ed2e77c3129",
                  "verification_device": "r2",
                  "branch_name": "r2-dc1",
                  "role": "block",
                  "method": "ag_general_qe:symbolic-line-specialization",
                  "display": "Permit",
                  "formula": "Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__action",
                  "peer_subcases": [
                    "dc1:subcase_2b_import_blocked",
                    "dc2:subcase_2b_import_blocked",
                    "r0:subcase_2c_on_path"
                  ]
                },
                {
                  "provenance_id": "provenance-v1-ea4cc8ea62b6a8e5",
                  "verification_device": "r2",
                  "branch_name": "r2-dc2",
                  "role": "block",
                  "method": "ag_general_qe:symbolic-line-specialization",
                  "display": "Permit",
                  "formula": "Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__action",
                  "peer_subcases": [
                    "dc1:subcase_2a_link_down",
                    "dc2:subcase_2b_import_blocked",
                    "r0:subcase_2c_on_path"
                  ]
                },
                {
                  "provenance_id": "provenance-v1-401997cfbf66fc47",
                  "verification_device": "dc2",
                  "branch_name": "dc2",
                  "role": "block",
                  "method": "ag_general_qe:symbolic-line-specialization",
                  "display": "Permit",
                  "formula": "Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__action",
                  "peer_subcases": [
                    "r1:subcase_2d_off_path_mono",
                    "r2:subcase_2c_on_path"
                  ]
                },
                {
                  "provenance_id": "provenance-v1-6db03ed2e77c3129",
                  "verification_device": "r2",
                  "branch_name": "r2-dc1",
                  "role": "protect",
                  "method": "on_path_stage3",
                  "display": "Permit",
                  "formula": "Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__action",
                  "peer_subcases": []
                },
                {
                  "provenance_id": "provenance-v1-401997cfbf66fc47",
                  "verification_device": "dc2",
                  "branch_name": "dc2",
                  "role": "block",
                  "method": "ag_general_qe:symbolic-line-specialization",
                  "display": "Permit",
                  "formula": "Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__action",
                  "peer_subcases": [
                    "r1:subcase_2d_off_path_mono",
                    "r2:subcase_2d_off_path_mono"
                  ]
                }
              ]
            },
            "audit": null
          },
          "Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__enable": {
            "target": "Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__enable",
            "owner": "dc2",
            "level": "field",
            "configs": [
              "Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__enable"
            ],
            "display": "Enabled",
            "formula": "Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__enable",
            "unrestricted": false,
            "availability": "constrained",
            "relaxed_vs_stage4": false,
            "strictly_relaxed_vs_stage4": false,
            "stage4_display": null,
            "stage4_formula": null,
            "roles": [
              "protect",
              "block"
            ],
            "contention_badges": [
              "Block at R1",
              "Block at R2",
              "Block at R0 (via R2)",
              "Protect at R2"
            ],
            "contention_points": [
              {
                "role": "block",
                "kind": "block_on_path_peer",
                "badge": "Block at R1",
                "config_owner": "dc2",
                "verification_device": "dc2",
                "at_router": "r1",
                "via_router": null,
                "good_path": [
                  "dc1",
                  "r1",
                  "r0"
                ],
                "good_path_label": "DC1 → R1 → R0",
                "rival_hops": [
                  "dc2",
                  "r1"
                ],
                "rival_hops_label": "DC2 → R1",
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
                "branch_name": "dc2",
                "provenance_id": "provenance-v1-401997cfbf66fc47",
                "subcase": "subcase_2c_on_path",
                "method": "ag_general_qe:symbolic-line-specialization"
              },
              {
                "role": "block",
                "kind": "block_multihop_peer",
                "badge": "Block at R2",
                "config_owner": "dc2",
                "verification_device": "dc2",
                "at_router": "r2",
                "via_router": null,
                "good_path": [
                  "dc1",
                  "r1",
                  "r0"
                ],
                "good_path_label": "DC1 → R1 → R0",
                "rival_hops": [
                  "dc2",
                  "r2"
                ],
                "rival_hops_label": "DC2 → R2",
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
                "branch_name": "dc2",
                "provenance_id": "provenance-v1-401997cfbf66fc47",
                "subcase": "subcase_2d_off_path_mono",
                "method": "ag_general_qe:symbolic-line-specialization"
              },
              {
                "role": "block",
                "kind": "block_on_path_peer",
                "badge": "Block at R0 (via R2)",
                "config_owner": "dc2",
                "verification_device": "r2",
                "at_router": "r0",
                "via_router": "r2",
                "good_path": [
                  "dc1",
                  "r1",
                  "r0"
                ],
                "good_path_label": "DC1 → R1 → R0",
                "rival_hops": [
                  "dc1",
                  "r2",
                  "r0"
                ],
                "rival_hops_label": "DC1 → R2 → R0",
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
                "branch_name": "r2-dc1",
                "provenance_id": "provenance-v1-6db03ed2e77c3129",
                "subcase": "subcase_2c_on_path",
                "method": "ag_general_qe:symbolic-line-specialization"
              },
              {
                "role": "block",
                "kind": "block_on_path_peer",
                "badge": "Block at R0 (via R2)",
                "config_owner": "dc2",
                "verification_device": "r2",
                "at_router": "r0",
                "via_router": "r2",
                "good_path": [
                  "dc1",
                  "r1",
                  "r0"
                ],
                "good_path_label": "DC1 → R1 → R0",
                "rival_hops": [
                  "dc2",
                  "r2",
                  "r0"
                ],
                "rival_hops_label": "DC2 → R2 → R0",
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
                "branch_name": "r2-dc2",
                "provenance_id": "provenance-v1-ea4cc8ea62b6a8e5",
                "subcase": "subcase_2c_on_path",
                "method": "ag_general_qe:symbolic-line-specialization"
              },
              {
                "role": "block",
                "kind": "block_multihop_peer",
                "badge": "Block at R1",
                "config_owner": "dc2",
                "verification_device": "dc2",
                "at_router": "r1",
                "via_router": null,
                "good_path": [
                  "dc1",
                  "r2",
                  "r0"
                ],
                "good_path_label": "DC1 → R2 → R0",
                "rival_hops": [
                  "dc2",
                  "r1"
                ],
                "rival_hops_label": "DC2 → R1",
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
                "branch_name": "dc2",
                "provenance_id": "provenance-v1-401997cfbf66fc47",
                "subcase": "subcase_2d_off_path_mono",
                "method": "ag_general_qe:symbolic-line-specialization"
              },
              {
                "role": "block",
                "kind": "block_on_path_peer",
                "badge": "Block at R2",
                "config_owner": "dc2",
                "verification_device": "dc2",
                "at_router": "r2",
                "via_router": null,
                "good_path": [
                  "dc1",
                  "r2",
                  "r0"
                ],
                "good_path_label": "DC1 → R2 → R0",
                "rival_hops": [
                  "dc2",
                  "r2"
                ],
                "rival_hops_label": "DC2 → R2",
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
                "branch_name": "dc2",
                "provenance_id": "provenance-v1-401997cfbf66fc47",
                "subcase": "subcase_2c_on_path",
                "method": "ag_general_qe:symbolic-line-specialization"
              },
              {
                "role": "protect",
                "kind": "protect_on_path",
                "badge": "Protect at R2",
                "config_owner": "dc2",
                "verification_device": "r2",
                "at_router": "r2",
                "via_router": "r2",
                "good_path": [
                  "dc1",
                  "r2",
                  "r0"
                ],
                "good_path_label": "DC1 → R2 → R0",
                "rival_hops": [],
                "rival_hops_label": "",
                "good_route_attrs": {},
                "good_route_summary": "",
                "rival_route_attrs": {},
                "rival_route_summary": "",
                "branch_name": "r2-dc1",
                "provenance_id": "provenance-v1-6db03ed2e77c3129",
                "subcase": "on_path_stage3",
                "method": "on_path_stage3"
              },
              {
                "role": "block",
                "kind": "block_multihop_peer",
                "badge": "Block at R1",
                "config_owner": "dc2",
                "verification_device": "dc2",
                "at_router": "r1",
                "via_router": null,
                "good_path": [
                  "dc1",
                  "r0"
                ],
                "good_path_label": "DC1 → R0",
                "rival_hops": [
                  "dc2",
                  "r1"
                ],
                "rival_hops_label": "DC2 → R1",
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
                "branch_name": "dc2",
                "provenance_id": "provenance-v1-401997cfbf66fc47",
                "subcase": "subcase_2d_off_path_mono",
                "method": "ag_general_qe:symbolic-line-specialization"
              },
              {
                "role": "block",
                "kind": "block_multihop_peer",
                "badge": "Block at R2",
                "config_owner": "dc2",
                "verification_device": "dc2",
                "at_router": "r2",
                "via_router": null,
                "good_path": [
                  "dc1",
                  "r0"
                ],
                "good_path_label": "DC1 → R0",
                "rival_hops": [
                  "dc2",
                  "r2"
                ],
                "rival_hops_label": "DC2 → R2",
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
                "branch_name": "dc2",
                "provenance_id": "provenance-v1-401997cfbf66fc47",
                "subcase": "subcase_2d_off_path_mono",
                "method": "ag_general_qe:symbolic-line-specialization"
              }
            ],
            "provenance": {
              "constraint_provenance": [
                {
                  "formula": "Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__enable",
                  "scope": "exact_atom",
                  "sources": [
                    {
                      "provenance_id": "provenance-v1-401997cfbf66fc47",
                      "tagged_provenance_id": "provenance-v1-401997cfbf66fc47@r0_r1_dc1",
                      "verification_device": "dc2",
                      "branch_name": "dc2",
                      "role": "block",
                      "method": "ag_general_qe:symbolic-line-specialization",
                      "path_id": "r0_r1_dc1"
                    },
                    {
                      "provenance_id": "provenance-v1-6db03ed2e77c3129",
                      "tagged_provenance_id": "provenance-v1-6db03ed2e77c3129@r0_r1_dc1",
                      "verification_device": "r2",
                      "branch_name": "r2-dc1",
                      "role": "block",
                      "method": "ag_general_qe:symbolic-line-specialization",
                      "path_id": "r0_r1_dc1"
                    },
                    {
                      "provenance_id": "provenance-v1-ea4cc8ea62b6a8e5",
                      "tagged_provenance_id": "provenance-v1-ea4cc8ea62b6a8e5@r0_r1_dc1",
                      "verification_device": "r2",
                      "branch_name": "r2-dc2",
                      "role": "block",
                      "method": "ag_general_qe:symbolic-line-specialization",
                      "path_id": "r0_r1_dc1"
                    },
                    {
                      "provenance_id": "provenance-v1-401997cfbf66fc47",
                      "tagged_provenance_id": "provenance-v1-401997cfbf66fc47@r0_r2_dc1",
                      "verification_device": "dc2",
                      "branch_name": "dc2",
                      "role": "block",
                      "method": "ag_general_qe:symbolic-line-specialization",
                      "path_id": "r0_r2_dc1"
                    },
                    {
                      "provenance_id": "provenance-v1-6db03ed2e77c3129",
                      "tagged_provenance_id": "provenance-v1-6db03ed2e77c3129@r0_r2_dc1",
                      "verification_device": "r2",
                      "branch_name": "r2-dc1",
                      "role": "protect",
                      "method": "on_path_stage3",
                      "path_id": "r0_r2_dc1"
                    },
                    {
                      "provenance_id": "provenance-v1-401997cfbf66fc47",
                      "tagged_provenance_id": "provenance-v1-401997cfbf66fc47@r0_dc1",
                      "verification_device": "dc2",
                      "branch_name": "dc2",
                      "role": "block",
                      "method": "ag_general_qe:symbolic-line-specialization",
                      "path_id": "r0_dc1"
                    }
                  ]
                }
              ],
              "binding_obligations": [
                {
                  "provenance_id": "provenance-v1-401997cfbf66fc47",
                  "verification_device": "dc2",
                  "branch_name": "dc2",
                  "role": "block",
                  "method": "ag_general_qe:symbolic-line-specialization",
                  "display": "Enabled",
                  "formula": "Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__enable",
                  "peer_subcases": [
                    "r1:subcase_2c_on_path",
                    "r2:subcase_2d_off_path_mono"
                  ]
                },
                {
                  "provenance_id": "provenance-v1-6db03ed2e77c3129",
                  "verification_device": "r2",
                  "branch_name": "r2-dc1",
                  "role": "block",
                  "method": "ag_general_qe:symbolic-line-specialization",
                  "display": "Enabled",
                  "formula": "Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__enable",
                  "peer_subcases": [
                    "dc1:subcase_2b_import_blocked",
                    "dc2:subcase_2b_import_blocked",
                    "r0:subcase_2c_on_path"
                  ]
                },
                {
                  "provenance_id": "provenance-v1-ea4cc8ea62b6a8e5",
                  "verification_device": "r2",
                  "branch_name": "r2-dc2",
                  "role": "block",
                  "method": "ag_general_qe:symbolic-line-specialization",
                  "display": "Enabled",
                  "formula": "Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__enable",
                  "peer_subcases": [
                    "dc1:subcase_2a_link_down",
                    "dc2:subcase_2b_import_blocked",
                    "r0:subcase_2c_on_path"
                  ]
                },
                {
                  "provenance_id": "provenance-v1-401997cfbf66fc47",
                  "verification_device": "dc2",
                  "branch_name": "dc2",
                  "role": "block",
                  "method": "ag_general_qe:symbolic-line-specialization",
                  "display": "Enabled",
                  "formula": "Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__enable",
                  "peer_subcases": [
                    "r1:subcase_2d_off_path_mono",
                    "r2:subcase_2c_on_path"
                  ]
                },
                {
                  "provenance_id": "provenance-v1-6db03ed2e77c3129",
                  "verification_device": "r2",
                  "branch_name": "r2-dc1",
                  "role": "protect",
                  "method": "on_path_stage3",
                  "display": "Enabled",
                  "formula": "Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__enable",
                  "peer_subcases": []
                },
                {
                  "provenance_id": "provenance-v1-401997cfbf66fc47",
                  "verification_device": "dc2",
                  "branch_name": "dc2",
                  "role": "block",
                  "method": "ag_general_qe:symbolic-line-specialization",
                  "display": "Enabled",
                  "formula": "Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__enable",
                  "peer_subcases": [
                    "r1:subcase_2d_off_path_mono",
                    "r2:subcase_2d_off_path_mono"
                  ]
                }
              ]
            },
            "audit": null
          },
          "Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__ip": {
            "target": "Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__ip",
            "owner": "dc2",
            "level": "field",
            "configs": [
              "Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__ip",
              "Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask"
            ],
            "display": "(= (concat #b00000 ((_ extract 26 26) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 24 24) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 18 18) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 16 16) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 10 10) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 8 8) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 2 2) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 0 0) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) (bvnot (bvor (bvnot Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__ip) (bvnot Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask))))",
            "formula": "(= (concat #b00000 ((_ extract 26 26) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 24 24) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 18 18) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 16 16) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 10 10) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 8 8) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 2 2) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 0 0) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) (bvnot (bvor (bvnot Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__ip) (bvnot Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask))))",
            "unrestricted": false,
            "availability": "constrained",
            "relaxed_vs_stage4": false,
            "strictly_relaxed_vs_stage4": false,
            "stage4_display": null,
            "stage4_formula": null,
            "roles": [
              "protect",
              "block"
            ],
            "contention_badges": [
              "Block at R1",
              "Block at R2",
              "Block at R0 (via R2)",
              "Protect at R2"
            ],
            "contention_points": [
              {
                "role": "block",
                "kind": "block_on_path_peer",
                "badge": "Block at R1",
                "config_owner": "dc2",
                "verification_device": "dc2",
                "at_router": "r1",
                "via_router": null,
                "good_path": [
                  "dc1",
                  "r1",
                  "r0"
                ],
                "good_path_label": "DC1 → R1 → R0",
                "rival_hops": [
                  "dc2",
                  "r1"
                ],
                "rival_hops_label": "DC2 → R1",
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
                "branch_name": "dc2",
                "provenance_id": "provenance-v1-401997cfbf66fc47",
                "subcase": "subcase_2c_on_path",
                "method": "ag_general_qe:symbolic-line-specialization"
              },
              {
                "role": "block",
                "kind": "block_multihop_peer",
                "badge": "Block at R2",
                "config_owner": "dc2",
                "verification_device": "dc2",
                "at_router": "r2",
                "via_router": null,
                "good_path": [
                  "dc1",
                  "r1",
                  "r0"
                ],
                "good_path_label": "DC1 → R1 → R0",
                "rival_hops": [
                  "dc2",
                  "r2"
                ],
                "rival_hops_label": "DC2 → R2",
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
                "branch_name": "dc2",
                "provenance_id": "provenance-v1-401997cfbf66fc47",
                "subcase": "subcase_2d_off_path_mono",
                "method": "ag_general_qe:symbolic-line-specialization"
              },
              {
                "role": "block",
                "kind": "block_on_path_peer",
                "badge": "Block at R0 (via R2)",
                "config_owner": "dc2",
                "verification_device": "r2",
                "at_router": "r0",
                "via_router": "r2",
                "good_path": [
                  "dc1",
                  "r1",
                  "r0"
                ],
                "good_path_label": "DC1 → R1 → R0",
                "rival_hops": [
                  "dc1",
                  "r2",
                  "r0"
                ],
                "rival_hops_label": "DC1 → R2 → R0",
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
                "branch_name": "r2-dc1",
                "provenance_id": "provenance-v1-6db03ed2e77c3129",
                "subcase": "subcase_2c_on_path",
                "method": "ag_general_qe:symbolic-line-specialization"
              },
              {
                "role": "block",
                "kind": "block_on_path_peer",
                "badge": "Block at R0 (via R2)",
                "config_owner": "dc2",
                "verification_device": "r2",
                "at_router": "r0",
                "via_router": "r2",
                "good_path": [
                  "dc1",
                  "r1",
                  "r0"
                ],
                "good_path_label": "DC1 → R1 → R0",
                "rival_hops": [
                  "dc2",
                  "r2",
                  "r0"
                ],
                "rival_hops_label": "DC2 → R2 → R0",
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
                "branch_name": "r2-dc2",
                "provenance_id": "provenance-v1-ea4cc8ea62b6a8e5",
                "subcase": "subcase_2c_on_path",
                "method": "ag_general_qe:symbolic-line-specialization"
              },
              {
                "role": "block",
                "kind": "block_multihop_peer",
                "badge": "Block at R1",
                "config_owner": "dc2",
                "verification_device": "dc2",
                "at_router": "r1",
                "via_router": null,
                "good_path": [
                  "dc1",
                  "r2",
                  "r0"
                ],
                "good_path_label": "DC1 → R2 → R0",
                "rival_hops": [
                  "dc2",
                  "r1"
                ],
                "rival_hops_label": "DC2 → R1",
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
                "branch_name": "dc2",
                "provenance_id": "provenance-v1-401997cfbf66fc47",
                "subcase": "subcase_2d_off_path_mono",
                "method": "ag_general_qe:symbolic-line-specialization"
              },
              {
                "role": "block",
                "kind": "block_on_path_peer",
                "badge": "Block at R2",
                "config_owner": "dc2",
                "verification_device": "dc2",
                "at_router": "r2",
                "via_router": null,
                "good_path": [
                  "dc1",
                  "r2",
                  "r0"
                ],
                "good_path_label": "DC1 → R2 → R0",
                "rival_hops": [
                  "dc2",
                  "r2"
                ],
                "rival_hops_label": "DC2 → R2",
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
                "branch_name": "dc2",
                "provenance_id": "provenance-v1-401997cfbf66fc47",
                "subcase": "subcase_2c_on_path",
                "method": "ag_general_qe:symbolic-line-specialization"
              },
              {
                "role": "protect",
                "kind": "protect_on_path",
                "badge": "Protect at R2",
                "config_owner": "dc2",
                "verification_device": "r2",
                "at_router": "r2",
                "via_router": "r2",
                "good_path": [
                  "dc1",
                  "r2",
                  "r0"
                ],
                "good_path_label": "DC1 → R2 → R0",
                "rival_hops": [],
                "rival_hops_label": "",
                "good_route_attrs": {},
                "good_route_summary": "",
                "rival_route_attrs": {},
                "rival_route_summary": "",
                "branch_name": "r2-dc1",
                "provenance_id": "provenance-v1-6db03ed2e77c3129",
                "subcase": "on_path_stage3",
                "method": "on_path_stage3"
              },
              {
                "role": "block",
                "kind": "block_multihop_peer",
                "badge": "Block at R1",
                "config_owner": "dc2",
                "verification_device": "dc2",
                "at_router": "r1",
                "via_router": null,
                "good_path": [
                  "dc1",
                  "r0"
                ],
                "good_path_label": "DC1 → R0",
                "rival_hops": [
                  "dc2",
                  "r1"
                ],
                "rival_hops_label": "DC2 → R1",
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
                "branch_name": "dc2",
                "provenance_id": "provenance-v1-401997cfbf66fc47",
                "subcase": "subcase_2d_off_path_mono",
                "method": "ag_general_qe:symbolic-line-specialization"
              },
              {
                "role": "block",
                "kind": "block_multihop_peer",
                "badge": "Block at R2",
                "config_owner": "dc2",
                "verification_device": "dc2",
                "at_router": "r2",
                "via_router": null,
                "good_path": [
                  "dc1",
                  "r0"
                ],
                "good_path_label": "DC1 → R0",
                "rival_hops": [
                  "dc2",
                  "r2"
                ],
                "rival_hops_label": "DC2 → R2",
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
                "branch_name": "dc2",
                "provenance_id": "provenance-v1-401997cfbf66fc47",
                "subcase": "subcase_2d_off_path_mono",
                "method": "ag_general_qe:symbolic-line-specialization"
              }
            ],
            "provenance": {
              "constraint_provenance": [
                {
                  "formula": "(= (concat #b00000 ((_ extract 26 26) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 24 24) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 18 18) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 16 16) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 10 10) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 8 8) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 2 2) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 0 0) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) (bvnot (bvor (bvnot Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__ip) (bvnot Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask))))",
                  "scope": "exact_atom",
                  "sources": [
                    {
                      "provenance_id": "provenance-v1-401997cfbf66fc47",
                      "tagged_provenance_id": "provenance-v1-401997cfbf66fc47@r0_r1_dc1",
                      "verification_device": "dc2",
                      "branch_name": "dc2",
                      "role": "block",
                      "method": "ag_general_qe:symbolic-line-specialization",
                      "path_id": "r0_r1_dc1"
                    },
                    {
                      "provenance_id": "provenance-v1-6db03ed2e77c3129",
                      "tagged_provenance_id": "provenance-v1-6db03ed2e77c3129@r0_r1_dc1",
                      "verification_device": "r2",
                      "branch_name": "r2-dc1",
                      "role": "block",
                      "method": "ag_general_qe:symbolic-line-specialization",
                      "path_id": "r0_r1_dc1"
                    },
                    {
                      "provenance_id": "provenance-v1-ea4cc8ea62b6a8e5",
                      "tagged_provenance_id": "provenance-v1-ea4cc8ea62b6a8e5@r0_r1_dc1",
                      "verification_device": "r2",
                      "branch_name": "r2-dc2",
                      "role": "block",
                      "method": "ag_general_qe:symbolic-line-specialization",
                      "path_id": "r0_r1_dc1"
                    },
                    {
                      "provenance_id": "provenance-v1-401997cfbf66fc47",
                      "tagged_provenance_id": "provenance-v1-401997cfbf66fc47@r0_r2_dc1",
                      "verification_device": "dc2",
                      "branch_name": "dc2",
                      "role": "block",
                      "method": "ag_general_qe:symbolic-line-specialization",
                      "path_id": "r0_r2_dc1"
                    },
                    {
                      "provenance_id": "provenance-v1-6db03ed2e77c3129",
                      "tagged_provenance_id": "provenance-v1-6db03ed2e77c3129@r0_r2_dc1",
                      "verification_device": "r2",
                      "branch_name": "r2-dc1",
                      "role": "protect",
                      "method": "on_path_stage3",
                      "path_id": "r0_r2_dc1"
                    },
                    {
                      "provenance_id": "provenance-v1-401997cfbf66fc47",
                      "tagged_provenance_id": "provenance-v1-401997cfbf66fc47@r0_dc1",
                      "verification_device": "dc2",
                      "branch_name": "dc2",
                      "role": "block",
                      "method": "ag_general_qe:symbolic-line-specialization",
                      "path_id": "r0_dc1"
                    }
                  ]
                }
              ],
              "binding_obligations": [
                {
                  "provenance_id": "provenance-v1-401997cfbf66fc47",
                  "verification_device": "dc2",
                  "branch_name": "dc2",
                  "role": "block",
                  "method": "ag_general_qe:symbolic-line-specialization",
                  "display": "(= (concat #b00000 ((_ extract 26 26) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 24 24) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 18 18) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 16 16) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 10 10) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 8 8) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 2 2) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 0 0) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) (bvand Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__ip Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask))",
                  "formula": "(= (concat #b00000 ((_ extract 26 26) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 24 24) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 18 18) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 16 16) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 10 10) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 8 8) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 2 2) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 0 0) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) (bvand Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__ip Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask))",
                  "peer_subcases": [
                    "r1:subcase_2c_on_path",
                    "r2:subcase_2d_off_path_mono"
                  ]
                },
                {
                  "provenance_id": "provenance-v1-6db03ed2e77c3129",
                  "verification_device": "r2",
                  "branch_name": "r2-dc1",
                  "role": "block",
                  "method": "ag_general_qe:symbolic-line-specialization",
                  "display": "(= (concat #b00000 ((_ extract 26 26) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 24 24) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 18 18) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 16 16) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 10 10) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 8 8) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 2 2) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 0 0) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) (bvand Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__ip Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask))",
                  "formula": "(= (concat #b00000 ((_ extract 26 26) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 24 24) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 18 18) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 16 16) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 10 10) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 8 8) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 2 2) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 0 0) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) (bvand Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__ip Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask))",
                  "peer_subcases": [
                    "dc1:subcase_2b_import_blocked",
                    "dc2:subcase_2b_import_blocked",
                    "r0:subcase_2c_on_path"
                  ]
                },
                {
                  "provenance_id": "provenance-v1-ea4cc8ea62b6a8e5",
                  "verification_device": "r2",
                  "branch_name": "r2-dc2",
                  "role": "block",
                  "method": "ag_general_qe:symbolic-line-specialization",
                  "display": "(= (concat #b00000 ((_ extract 26 26) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 24 24) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 18 18) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 16 16) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 10 10) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 8 8) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 2 2) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 0 0) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) (bvand Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__ip Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask))",
                  "formula": "(= (concat #b00000 ((_ extract 26 26) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 24 24) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 18 18) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 16 16) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 10 10) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 8 8) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 2 2) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 0 0) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) (bvand Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__ip Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask))",
                  "peer_subcases": [
                    "dc1:subcase_2a_link_down",
                    "dc2:subcase_2b_import_blocked",
                    "r0:subcase_2c_on_path"
                  ]
                },
                {
                  "provenance_id": "provenance-v1-401997cfbf66fc47",
                  "verification_device": "dc2",
                  "branch_name": "dc2",
                  "role": "block",
                  "method": "ag_general_qe:symbolic-line-specialization",
                  "display": "(= (concat #b00000 ((_ extract 26 26) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 24 24) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 18 18) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 16 16) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 10 10) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 8 8) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 2 2) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 0 0) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) (bvand Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__ip Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask))",
                  "formula": "(= (concat #b00000 ((_ extract 26 26) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 24 24) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 18 18) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 16 16) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 10 10) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 8 8) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 2 2) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 0 0) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) (bvand Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__ip Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask))",
                  "peer_subcases": [
                    "r1:subcase_2d_off_path_mono",
                    "r2:subcase_2c_on_path"
                  ]
                },
                {
                  "provenance_id": "provenance-v1-6db03ed2e77c3129",
                  "verification_device": "r2",
                  "branch_name": "r2-dc1",
                  "role": "protect",
                  "method": "on_path_stage3",
                  "display": "(= (concat #b00000 ((_ extract 26 26) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 24 24) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 18 18) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 16 16) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 10 10) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 8 8) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 2 2) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 0 0) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) (bvand Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__ip Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask))",
                  "formula": "(= (concat #b00000 ((_ extract 26 26) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 24 24) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 18 18) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 16 16) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 10 10) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 8 8) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 2 2) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 0 0) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) (bvand Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__ip Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask))",
                  "peer_subcases": []
                },
                {
                  "provenance_id": "provenance-v1-401997cfbf66fc47",
                  "verification_device": "dc2",
                  "branch_name": "dc2",
                  "role": "block",
                  "method": "ag_general_qe:symbolic-line-specialization",
                  "display": "(= (concat #b00000 ((_ extract 26 26) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 24 24) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 18 18) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 16 16) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 10 10) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 8 8) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 2 2) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 0 0) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) (bvand Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__ip Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask))",
                  "formula": "(= (concat #b00000 ((_ extract 26 26) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 24 24) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 18 18) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 16 16) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 10 10) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 8 8) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 2 2) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 0 0) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) (bvand Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__ip Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask))",
                  "peer_subcases": [
                    "r1:subcase_2d_off_path_mono",
                    "r2:subcase_2d_off_path_mono"
                  ]
                }
              ]
            },
            "audit": null
          },
          "Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__length": {
            "target": "Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__length",
            "owner": "dc2",
            "level": "field",
            "configs": [
              "Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__length"
            ],
            "display": "0 – 32",
            "formula": "(>= Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__length 0) AND (<= Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__length 32)",
            "unrestricted": false,
            "availability": "constrained",
            "relaxed_vs_stage4": false,
            "strictly_relaxed_vs_stage4": false,
            "stage4_display": null,
            "stage4_formula": null,
            "roles": [],
            "contention_badges": [],
            "contention_points": [],
            "provenance": {
              "constraint_provenance": [],
              "binding_obligations": []
            },
            "audit": null
          },
          "Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end": {
            "target": "Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end",
            "owner": "dc2",
            "level": "field",
            "configs": [
              "Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end"
            ],
            "display": "≤ 32 · (let ((a!1 (and (not (>= Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end 33)) (not (and (>= Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end 32) (>= Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end 0) (<= Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end 32)))))) (not a!1))",
            "formula": "(let ((a!1 (and (not (>= Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end 33)) (not (and (>= Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end 32) (>= Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end 0) (<= Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end 32)))))) (not a!1)) AND (<= Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end 32)",
            "unrestricted": false,
            "availability": "constrained",
            "relaxed_vs_stage4": false,
            "strictly_relaxed_vs_stage4": false,
            "stage4_display": null,
            "stage4_formula": null,
            "roles": [],
            "contention_badges": [],
            "contention_points": [],
            "provenance": {
              "constraint_provenance": [],
              "binding_obligations": []
            },
            "audit": null
          },
          "Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_start": {
            "target": "Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_start",
            "owner": "dc2",
            "level": "field",
            "configs": [
              "Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_start"
            ],
            "display": "= 32",
            "formula": "(= Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_start 32)",
            "unrestricted": false,
            "availability": "constrained",
            "relaxed_vs_stage4": false,
            "strictly_relaxed_vs_stage4": false,
            "stage4_display": null,
            "stage4_formula": null,
            "roles": [],
            "contention_badges": [],
            "contention_points": [],
            "provenance": {
              "constraint_provenance": [],
              "binding_obligations": []
            },
            "audit": null
          },
          "Config_dc2_RoutingPolicy_BLOCK_REIMPORT__Seq10__Line1__match_prefixlist_enable": {
            "target": "Config_dc2_RoutingPolicy_BLOCK_REIMPORT__Seq10__Line1__match_prefixlist_enable",
            "owner": "dc2",
            "level": "field",
            "configs": [
              "Config_dc2_RoutingPolicy_BLOCK_REIMPORT__Seq10__Line1__match_prefixlist_enable"
            ],
            "display": "Unrestricted",
            "formula": "true",
            "unrestricted": true,
            "availability": "unrestricted",
            "relaxed_vs_stage4": false,
            "strictly_relaxed_vs_stage4": false,
            "stage4_display": null,
            "stage4_formula": null,
            "roles": [],
            "contention_badges": [],
            "contention_points": [],
            "provenance": {
              "constraint_provenance": [],
              "binding_obligations": []
            },
            "audit": null
          },
          "Config_dc2_RoutingPolicy_DC2_OUT_TO_R2__Seq10__Line1__match_prefixlist_enable": {
            "target": "Config_dc2_RoutingPolicy_DC2_OUT_TO_R2__Seq10__Line1__match_prefixlist_enable",
            "owner": "dc2",
            "level": "field",
            "configs": [
              "Config_dc2_RoutingPolicy_DC2_OUT_TO_R2__Seq10__Line1__match_prefixlist_enable"
            ],
            "display": "Enabled",
            "formula": "Config_dc2_RoutingPolicy_DC2_OUT_TO_R2__Seq10__Line1__match_prefixlist_enable",
            "unrestricted": false,
            "availability": "constrained",
            "relaxed_vs_stage4": false,
            "strictly_relaxed_vs_stage4": false,
            "stage4_display": null,
            "stage4_formula": null,
            "roles": [
              "protect",
              "block"
            ],
            "contention_badges": [
              "Block at R0 (via R2)",
              "Protect at R2"
            ],
            "contention_points": [
              {
                "role": "block",
                "kind": "block_on_path_peer",
                "badge": "Block at R0 (via R2)",
                "config_owner": "dc2",
                "verification_device": "r2",
                "at_router": "r0",
                "via_router": "r2",
                "good_path": [
                  "dc1",
                  "r1",
                  "r0"
                ],
                "good_path_label": "DC1 → R1 → R0",
                "rival_hops": [
                  "dc1",
                  "r2",
                  "r0"
                ],
                "rival_hops_label": "DC1 → R2 → R0",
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
                "branch_name": "r2-dc1",
                "provenance_id": "provenance-v1-6db03ed2e77c3129",
                "subcase": "subcase_2c_on_path",
                "method": "ag_general_qe:symbolic-line-specialization"
              },
              {
                "role": "block",
                "kind": "block_on_path_peer",
                "badge": "Block at R0 (via R2)",
                "config_owner": "dc2",
                "verification_device": "r2",
                "at_router": "r0",
                "via_router": "r2",
                "good_path": [
                  "dc1",
                  "r1",
                  "r0"
                ],
                "good_path_label": "DC1 → R1 → R0",
                "rival_hops": [
                  "dc2",
                  "r2",
                  "r0"
                ],
                "rival_hops_label": "DC2 → R2 → R0",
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
                "branch_name": "r2-dc2",
                "provenance_id": "provenance-v1-ea4cc8ea62b6a8e5",
                "subcase": "subcase_2c_on_path",
                "method": "ag_general_qe:symbolic-line-specialization"
              },
              {
                "role": "protect",
                "kind": "protect_on_path",
                "badge": "Protect at R2",
                "config_owner": "dc2",
                "verification_device": "r2",
                "at_router": "r2",
                "via_router": "r2",
                "good_path": [
                  "dc1",
                  "r2",
                  "r0"
                ],
                "good_path_label": "DC1 → R2 → R0",
                "rival_hops": [],
                "rival_hops_label": "",
                "good_route_attrs": {},
                "good_route_summary": "",
                "rival_route_attrs": {},
                "rival_route_summary": "",
                "branch_name": "r2-dc1",
                "provenance_id": "provenance-v1-6db03ed2e77c3129",
                "subcase": "on_path_stage3",
                "method": "on_path_stage3"
              }
            ],
            "provenance": {
              "constraint_provenance": [
                {
                  "formula": "Config_dc2_RoutingPolicy_DC2_OUT_TO_R2__Seq10__Line1__match_prefixlist_enable",
                  "scope": "exact_atom",
                  "sources": [
                    {
                      "provenance_id": "provenance-v1-6db03ed2e77c3129",
                      "tagged_provenance_id": "provenance-v1-6db03ed2e77c3129@r0_r1_dc1",
                      "verification_device": "r2",
                      "branch_name": "r2-dc1",
                      "role": "block",
                      "method": "ag_general_qe:symbolic-line-specialization",
                      "path_id": "r0_r1_dc1"
                    },
                    {
                      "provenance_id": "provenance-v1-ea4cc8ea62b6a8e5",
                      "tagged_provenance_id": "provenance-v1-ea4cc8ea62b6a8e5@r0_r1_dc1",
                      "verification_device": "r2",
                      "branch_name": "r2-dc2",
                      "role": "block",
                      "method": "ag_general_qe:symbolic-line-specialization",
                      "path_id": "r0_r1_dc1"
                    },
                    {
                      "provenance_id": "provenance-v1-6db03ed2e77c3129",
                      "tagged_provenance_id": "provenance-v1-6db03ed2e77c3129@r0_r2_dc1",
                      "verification_device": "r2",
                      "branch_name": "r2-dc1",
                      "role": "protect",
                      "method": "on_path_stage3",
                      "path_id": "r0_r2_dc1"
                    }
                  ]
                }
              ],
              "binding_obligations": [
                {
                  "provenance_id": "provenance-v1-6db03ed2e77c3129",
                  "verification_device": "r2",
                  "branch_name": "r2-dc1",
                  "role": "block",
                  "method": "ag_general_qe:symbolic-line-specialization",
                  "display": "Enabled",
                  "formula": "Config_dc2_RoutingPolicy_DC2_OUT_TO_R2__Seq10__Line1__match_prefixlist_enable",
                  "peer_subcases": [
                    "dc1:subcase_2b_import_blocked",
                    "dc2:subcase_2b_import_blocked",
                    "r0:subcase_2c_on_path"
                  ]
                },
                {
                  "provenance_id": "provenance-v1-ea4cc8ea62b6a8e5",
                  "verification_device": "r2",
                  "branch_name": "r2-dc2",
                  "role": "block",
                  "method": "ag_general_qe:symbolic-line-specialization",
                  "display": "Enabled",
                  "formula": "Config_dc2_RoutingPolicy_DC2_OUT_TO_R2__Seq10__Line1__match_prefixlist_enable",
                  "peer_subcases": [
                    "dc1:subcase_2a_link_down",
                    "dc2:subcase_2b_import_blocked",
                    "r0:subcase_2c_on_path"
                  ]
                },
                {
                  "provenance_id": "provenance-v1-6db03ed2e77c3129",
                  "verification_device": "r2",
                  "branch_name": "r2-dc1",
                  "role": "protect",
                  "method": "on_path_stage3",
                  "display": "Enabled",
                  "formula": "Config_dc2_RoutingPolicy_DC2_OUT_TO_R2__Seq10__Line1__match_prefixlist_enable",
                  "peer_subcases": []
                }
              ]
            },
            "audit": null
          },
          "Config_dc2_RoutingPolicy_DC2_OUT_TO_R2__Seq10__Line2__add_community_65103_10__community": {
            "target": "Config_dc2_RoutingPolicy_DC2_OUT_TO_R2__Seq10__Line2__add_community_65103_10__community",
            "owner": "dc2",
            "level": "field",
            "configs": [
              "Config_dc2_RoutingPolicy_DC2_OUT_TO_R2__Seq10__Line2__add_community_65103_10__community"
            ],
            "display": "Includes 65103:10",
            "formula": "(not (= ((_ extract 0 0) Config_dc2_RoutingPolicy_DC2_OUT_TO_R2__Seq10__Line2__add_community_65103_10__community) #b0))",
            "unrestricted": false,
            "availability": "constrained",
            "relaxed_vs_stage4": false,
            "strictly_relaxed_vs_stage4": false,
            "stage4_display": null,
            "stage4_formula": null,
            "roles": [
              "block"
            ],
            "contention_badges": [
              "Block at R0 (via R2)"
            ],
            "contention_points": [
              {
                "role": "block",
                "kind": "block_on_path_peer",
                "badge": "Block at R0 (via R2)",
                "config_owner": "dc2",
                "verification_device": "r2",
                "at_router": "r0",
                "via_router": "r2",
                "good_path": [
                  "dc1",
                  "r1",
                  "r0"
                ],
                "good_path_label": "DC1 → R1 → R0",
                "rival_hops": [
                  "dc1",
                  "r2",
                  "r0"
                ],
                "rival_hops_label": "DC1 → R2 → R0",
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
                "branch_name": "r2-dc1",
                "provenance_id": "provenance-v1-6db03ed2e77c3129",
                "subcase": "subcase_2c_on_path",
                "method": "ag_general_qe:symbolic-line-specialization"
              },
              {
                "role": "block",
                "kind": "block_on_path_peer",
                "badge": "Block at R0 (via R2)",
                "config_owner": "dc2",
                "verification_device": "r2",
                "at_router": "r0",
                "via_router": "r2",
                "good_path": [
                  "dc1",
                  "r1",
                  "r0"
                ],
                "good_path_label": "DC1 → R1 → R0",
                "rival_hops": [
                  "dc2",
                  "r2",
                  "r0"
                ],
                "rival_hops_label": "DC2 → R2 → R0",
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
                "branch_name": "r2-dc2",
                "provenance_id": "provenance-v1-ea4cc8ea62b6a8e5",
                "subcase": "subcase_2c_on_path",
                "method": "ag_general_qe:symbolic-line-specialization"
              }
            ],
            "provenance": {
              "constraint_provenance": [
                {
                  "formula": "(not (= ((_ extract 0 0) Config_dc2_RoutingPolicy_DC2_OUT_TO_R2__Seq10__Line2__add_community_65103_10__community) #b0))",
                  "scope": "exact_atom",
                  "sources": [
                    {
                      "provenance_id": "provenance-v1-6db03ed2e77c3129",
                      "tagged_provenance_id": "provenance-v1-6db03ed2e77c3129@r0_r1_dc1",
                      "verification_device": "r2",
                      "branch_name": "r2-dc1",
                      "role": "block",
                      "method": "ag_general_qe:symbolic-line-specialization",
                      "path_id": "r0_r1_dc1"
                    },
                    {
                      "provenance_id": "provenance-v1-ea4cc8ea62b6a8e5",
                      "tagged_provenance_id": "provenance-v1-ea4cc8ea62b6a8e5@r0_r1_dc1",
                      "verification_device": "r2",
                      "branch_name": "r2-dc2",
                      "role": "block",
                      "method": "ag_general_qe:symbolic-line-specialization",
                      "path_id": "r0_r1_dc1"
                    }
                  ]
                }
              ],
              "binding_obligations": [
                {
                  "provenance_id": "provenance-v1-6db03ed2e77c3129",
                  "verification_device": "r2",
                  "branch_name": "r2-dc1",
                  "role": "block",
                  "method": "ag_general_qe:symbolic-line-specialization",
                  "display": "Includes 65103:10",
                  "formula": "(not (= ((_ extract 0 0) Config_dc2_RoutingPolicy_DC2_OUT_TO_R2__Seq10__Line2__add_community_65103_10__community) #b0))",
                  "peer_subcases": [
                    "dc1:subcase_2b_import_blocked",
                    "dc2:subcase_2b_import_blocked",
                    "r0:subcase_2c_on_path"
                  ]
                },
                {
                  "provenance_id": "provenance-v1-ea4cc8ea62b6a8e5",
                  "verification_device": "r2",
                  "branch_name": "r2-dc2",
                  "role": "block",
                  "method": "ag_general_qe:symbolic-line-specialization",
                  "display": "Includes 65103:10",
                  "formula": "(not (= ((_ extract 0 0) Config_dc2_RoutingPolicy_DC2_OUT_TO_R2__Seq10__Line2__add_community_65103_10__community) #b0))",
                  "peer_subcases": [
                    "dc1:subcase_2a_link_down",
                    "dc2:subcase_2b_import_blocked",
                    "r0:subcase_2c_on_path"
                  ]
                }
              ]
            },
            "audit": null
          },
          "Config_dc2_RoutingPolicy_DC2_OUT_TO_R2__Seq10__Line2__add_community_enable": {
            "target": "Config_dc2_RoutingPolicy_DC2_OUT_TO_R2__Seq10__Line2__add_community_enable",
            "owner": "dc2",
            "level": "field",
            "configs": [
              "Config_dc2_RoutingPolicy_DC2_OUT_TO_R2__Seq10__Line2__add_community_enable"
            ],
            "display": "Enabled",
            "formula": "Config_dc2_RoutingPolicy_DC2_OUT_TO_R2__Seq10__Line2__add_community_enable",
            "unrestricted": false,
            "availability": "constrained",
            "relaxed_vs_stage4": false,
            "strictly_relaxed_vs_stage4": false,
            "stage4_display": null,
            "stage4_formula": null,
            "roles": [
              "protect",
              "block"
            ],
            "contention_badges": [
              "Block at R0 (via R2)",
              "Protect at R2"
            ],
            "contention_points": [
              {
                "role": "block",
                "kind": "block_on_path_peer",
                "badge": "Block at R0 (via R2)",
                "config_owner": "dc2",
                "verification_device": "r2",
                "at_router": "r0",
                "via_router": "r2",
                "good_path": [
                  "dc1",
                  "r1",
                  "r0"
                ],
                "good_path_label": "DC1 → R1 → R0",
                "rival_hops": [
                  "dc1",
                  "r2",
                  "r0"
                ],
                "rival_hops_label": "DC1 → R2 → R0",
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
                "branch_name": "r2-dc1",
                "provenance_id": "provenance-v1-6db03ed2e77c3129",
                "subcase": "subcase_2c_on_path",
                "method": "ag_general_qe:symbolic-line-specialization"
              },
              {
                "role": "block",
                "kind": "block_on_path_peer",
                "badge": "Block at R0 (via R2)",
                "config_owner": "dc2",
                "verification_device": "r2",
                "at_router": "r0",
                "via_router": "r2",
                "good_path": [
                  "dc1",
                  "r1",
                  "r0"
                ],
                "good_path_label": "DC1 → R1 → R0",
                "rival_hops": [
                  "dc2",
                  "r2",
                  "r0"
                ],
                "rival_hops_label": "DC2 → R2 → R0",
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
                "branch_name": "r2-dc2",
                "provenance_id": "provenance-v1-ea4cc8ea62b6a8e5",
                "subcase": "subcase_2c_on_path",
                "method": "ag_general_qe:symbolic-line-specialization"
              },
              {
                "role": "protect",
                "kind": "protect_on_path",
                "badge": "Protect at R2",
                "config_owner": "dc2",
                "verification_device": "r2",
                "at_router": "r2",
                "via_router": "r2",
                "good_path": [
                  "dc1",
                  "r2",
                  "r0"
                ],
                "good_path_label": "DC1 → R2 → R0",
                "rival_hops": [],
                "rival_hops_label": "",
                "good_route_attrs": {},
                "good_route_summary": "",
                "rival_route_attrs": {},
                "rival_route_summary": "",
                "branch_name": "r2-dc1",
                "provenance_id": "provenance-v1-6db03ed2e77c3129",
                "subcase": "on_path_stage3",
                "method": "on_path_stage3"
              }
            ],
            "provenance": {
              "constraint_provenance": [
                {
                  "formula": "Config_dc2_RoutingPolicy_DC2_OUT_TO_R2__Seq10__Line2__add_community_enable",
                  "scope": "exact_atom",
                  "sources": [
                    {
                      "provenance_id": "provenance-v1-6db03ed2e77c3129",
                      "tagged_provenance_id": "provenance-v1-6db03ed2e77c3129@r0_r1_dc1",
                      "verification_device": "r2",
                      "branch_name": "r2-dc1",
                      "role": "block",
                      "method": "ag_general_qe:symbolic-line-specialization",
                      "path_id": "r0_r1_dc1"
                    },
                    {
                      "provenance_id": "provenance-v1-ea4cc8ea62b6a8e5",
                      "tagged_provenance_id": "provenance-v1-ea4cc8ea62b6a8e5@r0_r1_dc1",
                      "verification_device": "r2",
                      "branch_name": "r2-dc2",
                      "role": "block",
                      "method": "ag_general_qe:symbolic-line-specialization",
                      "path_id": "r0_r1_dc1"
                    },
                    {
                      "provenance_id": "provenance-v1-6db03ed2e77c3129",
                      "tagged_provenance_id": "provenance-v1-6db03ed2e77c3129@r0_r2_dc1",
                      "verification_device": "r2",
                      "branch_name": "r2-dc1",
                      "role": "protect",
                      "method": "on_path_stage3",
                      "path_id": "r0_r2_dc1"
                    }
                  ]
                }
              ],
              "binding_obligations": [
                {
                  "provenance_id": "provenance-v1-6db03ed2e77c3129",
                  "verification_device": "r2",
                  "branch_name": "r2-dc1",
                  "role": "block",
                  "method": "ag_general_qe:symbolic-line-specialization",
                  "display": "Enabled",
                  "formula": "Config_dc2_RoutingPolicy_DC2_OUT_TO_R2__Seq10__Line2__add_community_enable",
                  "peer_subcases": [
                    "dc1:subcase_2b_import_blocked",
                    "dc2:subcase_2b_import_blocked",
                    "r0:subcase_2c_on_path"
                  ]
                },
                {
                  "provenance_id": "provenance-v1-ea4cc8ea62b6a8e5",
                  "verification_device": "r2",
                  "branch_name": "r2-dc2",
                  "role": "block",
                  "method": "ag_general_qe:symbolic-line-specialization",
                  "display": "Enabled",
                  "formula": "Config_dc2_RoutingPolicy_DC2_OUT_TO_R2__Seq10__Line2__add_community_enable",
                  "peer_subcases": [
                    "dc1:subcase_2a_link_down",
                    "dc2:subcase_2b_import_blocked",
                    "r0:subcase_2c_on_path"
                  ]
                },
                {
                  "provenance_id": "provenance-v1-6db03ed2e77c3129",
                  "verification_device": "r2",
                  "branch_name": "r2-dc1",
                  "role": "protect",
                  "method": "on_path_stage3",
                  "display": "Enabled",
                  "formula": "Config_dc2_RoutingPolicy_DC2_OUT_TO_R2__Seq10__Line2__add_community_enable",
                  "peer_subcases": []
                }
              ]
            },
            "audit": null
          }
        },
        "lines": {
          "Config_dc2_RouteFilterList_TARGET__Line1": {
            "target": "Config_dc2_RouteFilterList_TARGET__Line1",
            "owner": "dc2",
            "level": "line",
            "configs": [
              "Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__action",
              "Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__enable",
              "Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__ip",
              "Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__length",
              "Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask",
              "Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end",
              "Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_start"
            ],
            "display": "0 – 32 · (>= Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_start Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__length) · (let ((a!1 (= (concat #b00000 ((_ extract 26 26) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 24 24) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 18 18) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 16 16) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 10 10) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 8 8) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 2 2) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 0 0) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) (bvnot (bvor (bvnot Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__ip) (bvnot Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask)))))) (let ((a!2 (and Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__enable (<= (+ Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_start (* (- 1) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end)) 0) a!1 Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__action (>= Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end 32) (>= Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end 0) (<= Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end 32)))) (let ((a!3 (and (not (and Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__enable (<= Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_start 32) (>= Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end 33) a!1 Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__action)) (not a!2)))) (not a!3))))",
            "formula": "(>= Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__length 0) AND (<= Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end 32) AND (>= Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_start Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__length) AND (let ((a!1 (= (concat #b00000 ((_ extract 26 26) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 24 24) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 18 18) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 16 16) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 10 10) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 8 8) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 2 2) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 0 0) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) (bvnot (bvor (bvnot Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__ip) (bvnot Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask)))))) (let ((a!2 (and Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__enable (<= (+ Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_start (* (- 1) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end)) 0) a!1 Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__action (>= Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end 32) (>= Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end 0) (<= Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end 32)))) (let ((a!3 (and (not (and Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__enable (<= Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_start 32) (>= Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end 33) a!1 Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__action)) (not a!2)))) (not a!3))))",
            "unrestricted": false,
            "availability": "constrained",
            "relaxed_vs_stage4": false,
            "strictly_relaxed_vs_stage4": false,
            "stage4_display": null,
            "stage4_formula": null,
            "roles": [
              "protect",
              "block"
            ],
            "contention_badges": [
              "Block at R1",
              "Block at R2",
              "Block at R0 (via R2)",
              "Protect at R2"
            ],
            "contention_points": [
              {
                "role": "block",
                "kind": "block_on_path_peer",
                "badge": "Block at R1",
                "config_owner": "dc2",
                "verification_device": "dc2",
                "at_router": "r1",
                "via_router": null,
                "good_path": [
                  "dc1",
                  "r1",
                  "r0"
                ],
                "good_path_label": "DC1 → R1 → R0",
                "rival_hops": [
                  "dc2",
                  "r1"
                ],
                "rival_hops_label": "DC2 → R1",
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
                "branch_name": "dc2",
                "provenance_id": "provenance-v1-401997cfbf66fc47",
                "subcase": "subcase_2c_on_path",
                "method": "ag_general_qe:symbolic-staged-projection"
              },
              {
                "role": "block",
                "kind": "block_multihop_peer",
                "badge": "Block at R2",
                "config_owner": "dc2",
                "verification_device": "dc2",
                "at_router": "r2",
                "via_router": null,
                "good_path": [
                  "dc1",
                  "r1",
                  "r0"
                ],
                "good_path_label": "DC1 → R1 → R0",
                "rival_hops": [
                  "dc2",
                  "r2"
                ],
                "rival_hops_label": "DC2 → R2",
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
                "branch_name": "dc2",
                "provenance_id": "provenance-v1-401997cfbf66fc47",
                "subcase": "subcase_2d_off_path_mono",
                "method": "ag_general_qe:symbolic-staged-projection"
              },
              {
                "role": "block",
                "kind": "block_on_path_peer",
                "badge": "Block at R0 (via R2)",
                "config_owner": "dc2",
                "verification_device": "r2",
                "at_router": "r0",
                "via_router": "r2",
                "good_path": [
                  "dc1",
                  "r1",
                  "r0"
                ],
                "good_path_label": "DC1 → R1 → R0",
                "rival_hops": [
                  "dc1",
                  "r2",
                  "r0"
                ],
                "rival_hops_label": "DC1 → R2 → R0",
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
                "branch_name": "r2-dc1",
                "provenance_id": "provenance-v1-6db03ed2e77c3129",
                "subcase": "subcase_2c_on_path",
                "method": "ag_general_qe:symbolic-staged-projection"
              },
              {
                "role": "block",
                "kind": "block_on_path_peer",
                "badge": "Block at R0 (via R2)",
                "config_owner": "dc2",
                "verification_device": "r2",
                "at_router": "r0",
                "via_router": "r2",
                "good_path": [
                  "dc1",
                  "r1",
                  "r0"
                ],
                "good_path_label": "DC1 → R1 → R0",
                "rival_hops": [
                  "dc2",
                  "r2",
                  "r0"
                ],
                "rival_hops_label": "DC2 → R2 → R0",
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
                "branch_name": "r2-dc2",
                "provenance_id": "provenance-v1-ea4cc8ea62b6a8e5",
                "subcase": "subcase_2c_on_path",
                "method": "ag_general_qe:symbolic-staged-projection"
              },
              {
                "role": "block",
                "kind": "block_multihop_peer",
                "badge": "Block at R1",
                "config_owner": "dc2",
                "verification_device": "dc2",
                "at_router": "r1",
                "via_router": null,
                "good_path": [
                  "dc1",
                  "r2",
                  "r0"
                ],
                "good_path_label": "DC1 → R2 → R0",
                "rival_hops": [
                  "dc2",
                  "r1"
                ],
                "rival_hops_label": "DC2 → R1",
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
                "branch_name": "dc2",
                "provenance_id": "provenance-v1-401997cfbf66fc47",
                "subcase": "subcase_2d_off_path_mono",
                "method": "ag_general_qe:symbolic-staged-projection"
              },
              {
                "role": "block",
                "kind": "block_on_path_peer",
                "badge": "Block at R2",
                "config_owner": "dc2",
                "verification_device": "dc2",
                "at_router": "r2",
                "via_router": null,
                "good_path": [
                  "dc1",
                  "r2",
                  "r0"
                ],
                "good_path_label": "DC1 → R2 → R0",
                "rival_hops": [
                  "dc2",
                  "r2"
                ],
                "rival_hops_label": "DC2 → R2",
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
                "branch_name": "dc2",
                "provenance_id": "provenance-v1-401997cfbf66fc47",
                "subcase": "subcase_2c_on_path",
                "method": "ag_general_qe:symbolic-staged-projection"
              },
              {
                "role": "protect",
                "kind": "protect_on_path",
                "badge": "Protect at R2",
                "config_owner": "dc2",
                "verification_device": "r2",
                "at_router": "r2",
                "via_router": "r2",
                "good_path": [
                  "dc1",
                  "r2",
                  "r0"
                ],
                "good_path_label": "DC1 → R2 → R0",
                "rival_hops": [],
                "rival_hops_label": "",
                "good_route_attrs": {},
                "good_route_summary": "",
                "rival_route_attrs": {},
                "rival_route_summary": "",
                "branch_name": "r2-dc1",
                "provenance_id": "provenance-v1-6db03ed2e77c3129",
                "subcase": "on_path_stage3",
                "method": "on_path_stage3"
              },
              {
                "role": "block",
                "kind": "block_multihop_peer",
                "badge": "Block at R1",
                "config_owner": "dc2",
                "verification_device": "dc2",
                "at_router": "r1",
                "via_router": null,
                "good_path": [
                  "dc1",
                  "r0"
                ],
                "good_path_label": "DC1 → R0",
                "rival_hops": [
                  "dc2",
                  "r1"
                ],
                "rival_hops_label": "DC2 → R1",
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
                "branch_name": "dc2",
                "provenance_id": "provenance-v1-401997cfbf66fc47",
                "subcase": "subcase_2d_off_path_mono",
                "method": "ag_general_qe:symbolic-staged-projection"
              },
              {
                "role": "block",
                "kind": "block_multihop_peer",
                "badge": "Block at R2",
                "config_owner": "dc2",
                "verification_device": "dc2",
                "at_router": "r2",
                "via_router": null,
                "good_path": [
                  "dc1",
                  "r0"
                ],
                "good_path_label": "DC1 → R0",
                "rival_hops": [
                  "dc2",
                  "r2"
                ],
                "rival_hops_label": "DC2 → R2",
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
                "branch_name": "dc2",
                "provenance_id": "provenance-v1-401997cfbf66fc47",
                "subcase": "subcase_2d_off_path_mono",
                "method": "ag_general_qe:symbolic-staged-projection"
              }
            ],
            "provenance": {
              "constraint_provenance": [
                {
                  "formula": "(>= Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__length 0)",
                  "scope": "exact_atom",
                  "sources": [
                    {
                      "provenance_id": "provenance-v1-401997cfbf66fc47",
                      "tagged_provenance_id": "provenance-v1-401997cfbf66fc47@r0_r1_dc1",
                      "verification_device": "dc2",
                      "branch_name": "dc2",
                      "role": "block",
                      "method": "ag_general_qe:symbolic-staged-projection",
                      "path_id": "r0_r1_dc1"
                    },
                    {
                      "provenance_id": "provenance-v1-6db03ed2e77c3129",
                      "tagged_provenance_id": "provenance-v1-6db03ed2e77c3129@r0_r1_dc1",
                      "verification_device": "r2",
                      "branch_name": "r2-dc1",
                      "role": "block",
                      "method": "ag_general_qe:symbolic-staged-projection",
                      "path_id": "r0_r1_dc1"
                    },
                    {
                      "provenance_id": "provenance-v1-ea4cc8ea62b6a8e5",
                      "tagged_provenance_id": "provenance-v1-ea4cc8ea62b6a8e5@r0_r1_dc1",
                      "verification_device": "r2",
                      "branch_name": "r2-dc2",
                      "role": "block",
                      "method": "ag_general_qe:symbolic-staged-projection",
                      "path_id": "r0_r1_dc1"
                    },
                    {
                      "provenance_id": "provenance-v1-401997cfbf66fc47",
                      "tagged_provenance_id": "provenance-v1-401997cfbf66fc47@r0_r2_dc1",
                      "verification_device": "dc2",
                      "branch_name": "dc2",
                      "role": "block",
                      "method": "ag_general_qe:symbolic-staged-projection",
                      "path_id": "r0_r2_dc1"
                    },
                    {
                      "provenance_id": "provenance-v1-6db03ed2e77c3129",
                      "tagged_provenance_id": "provenance-v1-6db03ed2e77c3129@r0_r2_dc1",
                      "verification_device": "r2",
                      "branch_name": "r2-dc1",
                      "role": "protect",
                      "method": "on_path_stage3",
                      "path_id": "r0_r2_dc1"
                    },
                    {
                      "provenance_id": "provenance-v1-401997cfbf66fc47",
                      "tagged_provenance_id": "provenance-v1-401997cfbf66fc47@r0_dc1",
                      "verification_device": "dc2",
                      "branch_name": "dc2",
                      "role": "block",
                      "method": "ag_general_qe:symbolic-staged-projection",
                      "path_id": "r0_dc1"
                    }
                  ]
                },
                {
                  "formula": "(<= Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end 32)",
                  "scope": "exact_atom",
                  "sources": [
                    {
                      "provenance_id": "provenance-v1-401997cfbf66fc47",
                      "tagged_provenance_id": "provenance-v1-401997cfbf66fc47@r0_r1_dc1",
                      "verification_device": "dc2",
                      "branch_name": "dc2",
                      "role": "block",
                      "method": "ag_general_qe:symbolic-staged-projection",
                      "path_id": "r0_r1_dc1"
                    },
                    {
                      "provenance_id": "provenance-v1-401997cfbf66fc47",
                      "tagged_provenance_id": "provenance-v1-401997cfbf66fc47@r0_r2_dc1",
                      "verification_device": "dc2",
                      "branch_name": "dc2",
                      "role": "block",
                      "method": "ag_general_qe:symbolic-staged-projection",
                      "path_id": "r0_r2_dc1"
                    },
                    {
                      "provenance_id": "provenance-v1-401997cfbf66fc47",
                      "tagged_provenance_id": "provenance-v1-401997cfbf66fc47@r0_dc1",
                      "verification_device": "dc2",
                      "branch_name": "dc2",
                      "role": "block",
                      "method": "ag_general_qe:symbolic-staged-projection",
                      "path_id": "r0_dc1"
                    }
                  ]
                },
                {
                  "formula": "(>= Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_start Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__length)",
                  "scope": "exact_atom",
                  "sources": [
                    {
                      "provenance_id": "provenance-v1-401997cfbf66fc47",
                      "tagged_provenance_id": "provenance-v1-401997cfbf66fc47@r0_r1_dc1",
                      "verification_device": "dc2",
                      "branch_name": "dc2",
                      "role": "block",
                      "method": "ag_general_qe:symbolic-staged-projection",
                      "path_id": "r0_r1_dc1"
                    },
                    {
                      "provenance_id": "provenance-v1-6db03ed2e77c3129",
                      "tagged_provenance_id": "provenance-v1-6db03ed2e77c3129@r0_r1_dc1",
                      "verification_device": "r2",
                      "branch_name": "r2-dc1",
                      "role": "block",
                      "method": "ag_general_qe:symbolic-staged-projection",
                      "path_id": "r0_r1_dc1"
                    },
                    {
                      "provenance_id": "provenance-v1-ea4cc8ea62b6a8e5",
                      "tagged_provenance_id": "provenance-v1-ea4cc8ea62b6a8e5@r0_r1_dc1",
                      "verification_device": "r2",
                      "branch_name": "r2-dc2",
                      "role": "block",
                      "method": "ag_general_qe:symbolic-staged-projection",
                      "path_id": "r0_r1_dc1"
                    },
                    {
                      "provenance_id": "provenance-v1-401997cfbf66fc47",
                      "tagged_provenance_id": "provenance-v1-401997cfbf66fc47@r0_r2_dc1",
                      "verification_device": "dc2",
                      "branch_name": "dc2",
                      "role": "block",
                      "method": "ag_general_qe:symbolic-staged-projection",
                      "path_id": "r0_r2_dc1"
                    },
                    {
                      "provenance_id": "provenance-v1-6db03ed2e77c3129",
                      "tagged_provenance_id": "provenance-v1-6db03ed2e77c3129@r0_r2_dc1",
                      "verification_device": "r2",
                      "branch_name": "r2-dc1",
                      "role": "protect",
                      "method": "on_path_stage3",
                      "path_id": "r0_r2_dc1"
                    },
                    {
                      "provenance_id": "provenance-v1-401997cfbf66fc47",
                      "tagged_provenance_id": "provenance-v1-401997cfbf66fc47@r0_dc1",
                      "verification_device": "dc2",
                      "branch_name": "dc2",
                      "role": "block",
                      "method": "ag_general_qe:symbolic-staged-projection",
                      "path_id": "r0_dc1"
                    }
                  ]
                },
                {
                  "formula": "(let ((a!1 (= (concat #b00000 ((_ extract 26 26) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 24 24) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 18 18) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 16 16) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 10 10) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 8 8) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 2 2) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 0 0) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) (bvnot (bvor (bvnot Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__ip) (bvnot Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask)))))) (let ((a!2 (and Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__enable (<= (+ Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_start (* (- 1) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end)) 0) a!1 Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__action (>= Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end 32) (>= Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end 0) (<= Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end 32)))) (let ((a!3 (and (not (and Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__enable (<= Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_start 32) (>= Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end 33) a!1 Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__action)) (not a!2)))) (not a!3))))",
                  "scope": "exact_atom",
                  "sources": [
                    {
                      "provenance_id": "provenance-v1-401997cfbf66fc47",
                      "tagged_provenance_id": "provenance-v1-401997cfbf66fc47@r0_r1_dc1",
                      "verification_device": "dc2",
                      "branch_name": "dc2",
                      "role": "block",
                      "method": "ag_general_qe:symbolic-staged-projection",
                      "path_id": "r0_r1_dc1"
                    },
                    {
                      "provenance_id": "provenance-v1-6db03ed2e77c3129",
                      "tagged_provenance_id": "provenance-v1-6db03ed2e77c3129@r0_r1_dc1",
                      "verification_device": "r2",
                      "branch_name": "r2-dc1",
                      "role": "block",
                      "method": "ag_general_qe:symbolic-staged-projection",
                      "path_id": "r0_r1_dc1"
                    },
                    {
                      "provenance_id": "provenance-v1-ea4cc8ea62b6a8e5",
                      "tagged_provenance_id": "provenance-v1-ea4cc8ea62b6a8e5@r0_r1_dc1",
                      "verification_device": "r2",
                      "branch_name": "r2-dc2",
                      "role": "block",
                      "method": "ag_general_qe:symbolic-staged-projection",
                      "path_id": "r0_r1_dc1"
                    },
                    {
                      "provenance_id": "provenance-v1-401997cfbf66fc47",
                      "tagged_provenance_id": "provenance-v1-401997cfbf66fc47@r0_r2_dc1",
                      "verification_device": "dc2",
                      "branch_name": "dc2",
                      "role": "block",
                      "method": "ag_general_qe:symbolic-staged-projection",
                      "path_id": "r0_r2_dc1"
                    },
                    {
                      "provenance_id": "provenance-v1-6db03ed2e77c3129",
                      "tagged_provenance_id": "provenance-v1-6db03ed2e77c3129@r0_r2_dc1",
                      "verification_device": "r2",
                      "branch_name": "r2-dc1",
                      "role": "protect",
                      "method": "on_path_stage3",
                      "path_id": "r0_r2_dc1"
                    },
                    {
                      "provenance_id": "provenance-v1-401997cfbf66fc47",
                      "tagged_provenance_id": "provenance-v1-401997cfbf66fc47@r0_dc1",
                      "verification_device": "dc2",
                      "branch_name": "dc2",
                      "role": "block",
                      "method": "ag_general_qe:symbolic-staged-projection",
                      "path_id": "r0_dc1"
                    }
                  ]
                }
              ],
              "binding_obligations": [
                {
                  "provenance_id": "provenance-v1-401997cfbf66fc47",
                  "verification_device": "dc2",
                  "branch_name": "dc2",
                  "role": "block",
                  "method": "ag_general_qe:symbolic-staged-projection",
                  "display": "0 – 32 · (>= Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_start Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__length) · (not (and (not (and Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__enable (<= Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_start 32) (>= Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end 33) (= (concat #b00000 ((_ extract 26 26) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 24 24) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 18 18) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 16 16) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 10 10) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 8 8) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 2 2) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 0 0) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) (bvand Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__ip Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__action)) (not (and (and Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__enable (<= (+ Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_start (* (- 1) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end)) 0) (= (concat #b00000 ((_ extract 26 26) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 24 24) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 18 18) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 16 16) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 10 10) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 8 8) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 2 2) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 0 0) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) (bvand Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__ip Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__action) (>= Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end 32) (>= Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end 0) (<= Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end 32)))))",
                  "formula": "(>= Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__length 0) AND (<= Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end 32) AND (>= Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_start Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__length) AND (not (and (not (and Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__enable (<= Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_start 32) (>= Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end 33) (= (concat #b00000 ((_ extract 26 26) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 24 24) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 18 18) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 16 16) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 10 10) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 8 8) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 2 2) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 0 0) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) (bvand Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__ip Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__action)) (not (and (and Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__enable (<= (+ Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_start (* (- 1) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end)) 0) (= (concat #b00000 ((_ extract 26 26) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 24 24) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 18 18) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 16 16) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 10 10) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 8 8) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 2 2) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 0 0) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) (bvand Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__ip Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__action) (>= Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end 32) (>= Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end 0) (<= Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end 32)))))",
                  "peer_subcases": [
                    "r1:subcase_2c_on_path",
                    "r2:subcase_2d_off_path_mono"
                  ]
                },
                {
                  "provenance_id": "provenance-v1-6db03ed2e77c3129",
                  "verification_device": "r2",
                  "branch_name": "r2-dc1",
                  "role": "block",
                  "method": "ag_general_qe:symbolic-staged-projection",
                  "display": "Permit · Enabled · = 32 · (= (concat #b00000 ((_ extract 26 26) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 24 24) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 18 18) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 16 16) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 10 10) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 8 8) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 2 2) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 0 0) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) (bvand Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__ip Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) · (>= Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_start Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__length)",
                  "formula": "(>= Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__length 0) AND (<= Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_start 32) AND (= (concat #b00000 ((_ extract 26 26) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 24 24) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 18 18) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 16 16) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 10 10) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 8 8) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 2 2) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 0 0) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) (bvand Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__ip Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) AND (>= Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_start Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__length) AND (= Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__action true) AND (= Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__enable true) AND (= Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end 32)",
                  "peer_subcases": [
                    "dc1:subcase_2b_import_blocked",
                    "dc2:subcase_2b_import_blocked",
                    "r0:subcase_2c_on_path"
                  ]
                },
                {
                  "provenance_id": "provenance-v1-ea4cc8ea62b6a8e5",
                  "verification_device": "r2",
                  "branch_name": "r2-dc2",
                  "role": "block",
                  "method": "ag_general_qe:symbolic-staged-projection",
                  "display": "Permit · Enabled · = 32 · (= (concat #b00000 ((_ extract 26 26) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 24 24) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 18 18) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 16 16) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 10 10) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 8 8) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 2 2) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 0 0) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) (bvand Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__ip Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) · (>= Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_start Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__length)",
                  "formula": "(>= Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__length 0) AND (<= Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_start 32) AND (= (concat #b00000 ((_ extract 26 26) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 24 24) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 18 18) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 16 16) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 10 10) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 8 8) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 2 2) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 0 0) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) (bvand Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__ip Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) AND (>= Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_start Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__length) AND (= Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__action true) AND (= Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__enable true) AND (= Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end 32)",
                  "peer_subcases": [
                    "dc1:subcase_2a_link_down",
                    "dc2:subcase_2b_import_blocked",
                    "r0:subcase_2c_on_path"
                  ]
                },
                {
                  "provenance_id": "provenance-v1-401997cfbf66fc47",
                  "verification_device": "dc2",
                  "branch_name": "dc2",
                  "role": "block",
                  "method": "ag_general_qe:symbolic-staged-projection",
                  "display": "0 – 32 · (not (and (not (and Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__enable (<= Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_start 32) (>= Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end 33) (= (concat #b00000 ((_ extract 26 26) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 24 24) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 18 18) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 16 16) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 10 10) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 8 8) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 2 2) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 0 0) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) (bvand Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__ip Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__action)) (not (and (and (<= Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end 32) (>= Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end 32)) (and Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__enable (<= (+ Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_start (* (- 1) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end)) 0) (= (concat #b00000 ((_ extract 26 26) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 24 24) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 18 18) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 16 16) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 10 10) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 8 8) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 2 2) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 0 0) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) (bvand Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__ip Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__action) (>= Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end 0) (<= Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end 32))))) · (>= Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_start Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__length)",
                  "formula": "(>= Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__length 0) AND (<= Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end 32) AND (not (and (not (and Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__enable (<= Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_start 32) (>= Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end 33) (= (concat #b00000 ((_ extract 26 26) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 24 24) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 18 18) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 16 16) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 10 10) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 8 8) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 2 2) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 0 0) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) (bvand Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__ip Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__action)) (not (and (and (<= Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end 32) (>= Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end 32)) (and Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__enable (<= (+ Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_start (* (- 1) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end)) 0) (= (concat #b00000 ((_ extract 26 26) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 24 24) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 18 18) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 16 16) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 10 10) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 8 8) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 2 2) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 0 0) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) (bvand Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__ip Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__action) (>= Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end 0) (<= Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end 32))))) AND (>= Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_start Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__length)",
                  "peer_subcases": [
                    "r1:subcase_2d_off_path_mono",
                    "r2:subcase_2c_on_path"
                  ]
                },
                {
                  "provenance_id": "provenance-v1-6db03ed2e77c3129",
                  "verification_device": "r2",
                  "branch_name": "r2-dc1",
                  "role": "protect",
                  "method": "on_path_stage3",
                  "display": "Permit · Enabled · = 32 · (>= Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_start Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__length) · (= (concat #b00000 ((_ extract 26 26) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 24 24) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 18 18) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 16 16) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 10 10) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 8 8) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 2 2) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 0 0) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) (bvand Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__ip Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask))",
                  "formula": "(>= Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__length 0) AND (<= Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_start 32) AND (>= Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_start Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__length) AND (= (concat #b00000 ((_ extract 26 26) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 24 24) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 18 18) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 16 16) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 10 10) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 8 8) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 2 2) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 0 0) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) (bvand Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__ip Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) AND (= Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__action true) AND (= Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__enable true) AND (= Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end 32)",
                  "peer_subcases": []
                },
                {
                  "provenance_id": "provenance-v1-401997cfbf66fc47",
                  "verification_device": "dc2",
                  "branch_name": "dc2",
                  "role": "block",
                  "method": "ag_general_qe:symbolic-staged-projection",
                  "display": "0 – 32 · (not (and (not (and Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__enable (<= Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_start 32) (>= Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end 33) (= (concat #b00000 ((_ extract 26 26) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 24 24) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 18 18) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 16 16) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 10 10) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 8 8) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 2 2) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 0 0) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) (bvand Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__ip Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__action)) (not (and (and (<= Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end 32) (>= Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end 32)) (and Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__enable (<= (+ Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_start (* (- 1) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end)) 0) (= (concat #b00000 ((_ extract 26 26) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 24 24) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 18 18) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 16 16) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 10 10) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 8 8) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 2 2) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 0 0) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) (bvand Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__ip Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__action) (>= Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end 0) (<= Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end 32))))) · (>= Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_start Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__length)",
                  "formula": "(>= Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__length 0) AND (<= Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end 32) AND (not (and (not (and Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__enable (<= Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_start 32) (>= Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end 33) (= (concat #b00000 ((_ extract 26 26) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 24 24) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 18 18) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 16 16) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 10 10) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 8 8) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 2 2) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 0 0) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) (bvand Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__ip Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__action)) (not (and (and (<= Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end 32) (>= Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end 32)) (and Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__enable (<= (+ Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_start (* (- 1) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end)) 0) (= (concat #b00000 ((_ extract 26 26) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 24 24) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 18 18) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 16 16) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 10 10) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 8 8) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 2 2) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 0 0) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) (bvand Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__ip Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__action) (>= Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end 0) (<= Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end 32))))) AND (>= Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_start Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__length)",
                  "peer_subcases": [
                    "r1:subcase_2d_off_path_mono",
                    "r2:subcase_2d_off_path_mono"
                  ]
                }
              ]
            },
            "audit": null
          },
          "Config_dc2_RoutingPolicy_BLOCK_REIMPORT__Seq10__Line1": {
            "target": "Config_dc2_RoutingPolicy_BLOCK_REIMPORT__Seq10__Line1",
            "owner": "dc2",
            "level": "line",
            "configs": [
              "Config_dc2_RoutingPolicy_BLOCK_REIMPORT__Seq10__Line1__match_prefixlist_enable"
            ],
            "display": "Unrestricted",
            "formula": "true",
            "unrestricted": true,
            "availability": "unrestricted",
            "relaxed_vs_stage4": false,
            "strictly_relaxed_vs_stage4": false,
            "stage4_display": null,
            "stage4_formula": null,
            "roles": [],
            "contention_badges": [],
            "contention_points": [],
            "provenance": {
              "constraint_provenance": [],
              "binding_obligations": []
            },
            "audit": null
          },
          "Config_dc2_RoutingPolicy_DC2_OUT_TO_R2__Seq10__Line1": {
            "target": "Config_dc2_RoutingPolicy_DC2_OUT_TO_R2__Seq10__Line1",
            "owner": "dc2",
            "level": "line",
            "configs": [
              "Config_dc2_RoutingPolicy_DC2_OUT_TO_R2__Seq10__Line1__match_prefixlist_enable"
            ],
            "display": "Enabled",
            "formula": "Config_dc2_RoutingPolicy_DC2_OUT_TO_R2__Seq10__Line1__match_prefixlist_enable",
            "unrestricted": false,
            "availability": "constrained",
            "relaxed_vs_stage4": false,
            "strictly_relaxed_vs_stage4": false,
            "stage4_display": null,
            "stage4_formula": null,
            "roles": [
              "protect",
              "block"
            ],
            "contention_badges": [
              "Block at R0 (via R2)",
              "Protect at R2"
            ],
            "contention_points": [
              {
                "role": "block",
                "kind": "block_on_path_peer",
                "badge": "Block at R0 (via R2)",
                "config_owner": "dc2",
                "verification_device": "r2",
                "at_router": "r0",
                "via_router": "r2",
                "good_path": [
                  "dc1",
                  "r1",
                  "r0"
                ],
                "good_path_label": "DC1 → R1 → R0",
                "rival_hops": [
                  "dc1",
                  "r2",
                  "r0"
                ],
                "rival_hops_label": "DC1 → R2 → R0",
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
                "branch_name": "r2-dc1",
                "provenance_id": "provenance-v1-6db03ed2e77c3129",
                "subcase": "subcase_2c_on_path",
                "method": "ag_general_qe:symbolic-staged-projection"
              },
              {
                "role": "block",
                "kind": "block_on_path_peer",
                "badge": "Block at R0 (via R2)",
                "config_owner": "dc2",
                "verification_device": "r2",
                "at_router": "r0",
                "via_router": "r2",
                "good_path": [
                  "dc1",
                  "r1",
                  "r0"
                ],
                "good_path_label": "DC1 → R1 → R0",
                "rival_hops": [
                  "dc2",
                  "r2",
                  "r0"
                ],
                "rival_hops_label": "DC2 → R2 → R0",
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
                "branch_name": "r2-dc2",
                "provenance_id": "provenance-v1-ea4cc8ea62b6a8e5",
                "subcase": "subcase_2c_on_path",
                "method": "ag_general_qe:symbolic-staged-projection"
              },
              {
                "role": "protect",
                "kind": "protect_on_path",
                "badge": "Protect at R2",
                "config_owner": "dc2",
                "verification_device": "r2",
                "at_router": "r2",
                "via_router": "r2",
                "good_path": [
                  "dc1",
                  "r2",
                  "r0"
                ],
                "good_path_label": "DC1 → R2 → R0",
                "rival_hops": [],
                "rival_hops_label": "",
                "good_route_attrs": {},
                "good_route_summary": "",
                "rival_route_attrs": {},
                "rival_route_summary": "",
                "branch_name": "r2-dc1",
                "provenance_id": "provenance-v1-6db03ed2e77c3129",
                "subcase": "on_path_stage3",
                "method": "on_path_stage3"
              }
            ],
            "provenance": {
              "constraint_provenance": [
                {
                  "formula": "Config_dc2_RoutingPolicy_DC2_OUT_TO_R2__Seq10__Line1__match_prefixlist_enable",
                  "scope": "exact_atom",
                  "sources": [
                    {
                      "provenance_id": "provenance-v1-6db03ed2e77c3129",
                      "tagged_provenance_id": "provenance-v1-6db03ed2e77c3129@r0_r1_dc1",
                      "verification_device": "r2",
                      "branch_name": "r2-dc1",
                      "role": "block",
                      "method": "ag_general_qe:symbolic-staged-projection",
                      "path_id": "r0_r1_dc1"
                    },
                    {
                      "provenance_id": "provenance-v1-ea4cc8ea62b6a8e5",
                      "tagged_provenance_id": "provenance-v1-ea4cc8ea62b6a8e5@r0_r1_dc1",
                      "verification_device": "r2",
                      "branch_name": "r2-dc2",
                      "role": "block",
                      "method": "ag_general_qe:symbolic-staged-projection",
                      "path_id": "r0_r1_dc1"
                    },
                    {
                      "provenance_id": "provenance-v1-6db03ed2e77c3129",
                      "tagged_provenance_id": "provenance-v1-6db03ed2e77c3129@r0_r2_dc1",
                      "verification_device": "r2",
                      "branch_name": "r2-dc1",
                      "role": "protect",
                      "method": "on_path_stage3",
                      "path_id": "r0_r2_dc1"
                    }
                  ]
                }
              ],
              "binding_obligations": [
                {
                  "provenance_id": "provenance-v1-6db03ed2e77c3129",
                  "verification_device": "r2",
                  "branch_name": "r2-dc1",
                  "role": "block",
                  "method": "ag_general_qe:symbolic-staged-projection",
                  "display": "Enabled",
                  "formula": "Config_dc2_RoutingPolicy_DC2_OUT_TO_R2__Seq10__Line1__match_prefixlist_enable",
                  "peer_subcases": [
                    "dc1:subcase_2b_import_blocked",
                    "dc2:subcase_2b_import_blocked",
                    "r0:subcase_2c_on_path"
                  ]
                },
                {
                  "provenance_id": "provenance-v1-ea4cc8ea62b6a8e5",
                  "verification_device": "r2",
                  "branch_name": "r2-dc2",
                  "role": "block",
                  "method": "ag_general_qe:symbolic-staged-projection",
                  "display": "Enabled",
                  "formula": "Config_dc2_RoutingPolicy_DC2_OUT_TO_R2__Seq10__Line1__match_prefixlist_enable",
                  "peer_subcases": [
                    "dc1:subcase_2a_link_down",
                    "dc2:subcase_2b_import_blocked",
                    "r0:subcase_2c_on_path"
                  ]
                },
                {
                  "provenance_id": "provenance-v1-6db03ed2e77c3129",
                  "verification_device": "r2",
                  "branch_name": "r2-dc1",
                  "role": "protect",
                  "method": "on_path_stage3",
                  "display": "Enabled",
                  "formula": "Config_dc2_RoutingPolicy_DC2_OUT_TO_R2__Seq10__Line1__match_prefixlist_enable",
                  "peer_subcases": []
                }
              ]
            },
            "audit": null
          },
          "Config_dc2_RoutingPolicy_DC2_OUT_TO_R2__Seq10__Line2": {
            "target": "Config_dc2_RoutingPolicy_DC2_OUT_TO_R2__Seq10__Line2",
            "owner": "dc2",
            "level": "line",
            "configs": [
              "Config_dc2_RoutingPolicy_DC2_OUT_TO_R2__Seq10__Line2__add_community_65103_10__community",
              "Config_dc2_RoutingPolicy_DC2_OUT_TO_R2__Seq10__Line2__add_community_enable"
            ],
            "display": "Enabled · Includes 65103:10",
            "formula": "Config_dc2_RoutingPolicy_DC2_OUT_TO_R2__Seq10__Line2__add_community_enable AND (not (= ((_ extract 0 0) Config_dc2_RoutingPolicy_DC2_OUT_TO_R2__Seq10__Line2__add_community_65103_10__community) #b0))",
            "unrestricted": false,
            "availability": "constrained",
            "relaxed_vs_stage4": false,
            "strictly_relaxed_vs_stage4": false,
            "stage4_display": null,
            "stage4_formula": null,
            "roles": [
              "block"
            ],
            "contention_badges": [
              "Block at R0 (via R2)"
            ],
            "contention_points": [
              {
                "role": "block",
                "kind": "block_on_path_peer",
                "badge": "Block at R0 (via R2)",
                "config_owner": "dc2",
                "verification_device": "r2",
                "at_router": "r0",
                "via_router": "r2",
                "good_path": [
                  "dc1",
                  "r1",
                  "r0"
                ],
                "good_path_label": "DC1 → R1 → R0",
                "rival_hops": [
                  "dc1",
                  "r2",
                  "r0"
                ],
                "rival_hops_label": "DC1 → R2 → R0",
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
                "branch_name": "r2-dc1",
                "provenance_id": "provenance-v1-6db03ed2e77c3129",
                "subcase": "subcase_2c_on_path",
                "method": "ag_general_qe:symbolic-staged-projection"
              },
              {
                "role": "block",
                "kind": "block_on_path_peer",
                "badge": "Block at R0 (via R2)",
                "config_owner": "dc2",
                "verification_device": "r2",
                "at_router": "r0",
                "via_router": "r2",
                "good_path": [
                  "dc1",
                  "r1",
                  "r0"
                ],
                "good_path_label": "DC1 → R1 → R0",
                "rival_hops": [
                  "dc2",
                  "r2",
                  "r0"
                ],
                "rival_hops_label": "DC2 → R2 → R0",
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
                "branch_name": "r2-dc2",
                "provenance_id": "provenance-v1-ea4cc8ea62b6a8e5",
                "subcase": "subcase_2c_on_path",
                "method": "ag_general_qe:symbolic-staged-projection"
              }
            ],
            "provenance": {
              "constraint_provenance": [
                {
                  "formula": "Config_dc2_RoutingPolicy_DC2_OUT_TO_R2__Seq10__Line2__add_community_enable",
                  "scope": "exact_atom",
                  "sources": [
                    {
                      "provenance_id": "provenance-v1-6db03ed2e77c3129",
                      "tagged_provenance_id": "provenance-v1-6db03ed2e77c3129@r0_r1_dc1",
                      "verification_device": "r2",
                      "branch_name": "r2-dc1",
                      "role": "block",
                      "method": "ag_general_qe:symbolic-staged-projection",
                      "path_id": "r0_r1_dc1"
                    },
                    {
                      "provenance_id": "provenance-v1-ea4cc8ea62b6a8e5",
                      "tagged_provenance_id": "provenance-v1-ea4cc8ea62b6a8e5@r0_r1_dc1",
                      "verification_device": "r2",
                      "branch_name": "r2-dc2",
                      "role": "block",
                      "method": "ag_general_qe:symbolic-staged-projection",
                      "path_id": "r0_r1_dc1"
                    }
                  ]
                },
                {
                  "formula": "(not (= ((_ extract 0 0) Config_dc2_RoutingPolicy_DC2_OUT_TO_R2__Seq10__Line2__add_community_65103_10__community) #b0))",
                  "scope": "exact_atom",
                  "sources": [
                    {
                      "provenance_id": "provenance-v1-6db03ed2e77c3129",
                      "tagged_provenance_id": "provenance-v1-6db03ed2e77c3129@r0_r1_dc1",
                      "verification_device": "r2",
                      "branch_name": "r2-dc1",
                      "role": "block",
                      "method": "ag_general_qe:symbolic-staged-projection",
                      "path_id": "r0_r1_dc1"
                    },
                    {
                      "provenance_id": "provenance-v1-ea4cc8ea62b6a8e5",
                      "tagged_provenance_id": "provenance-v1-ea4cc8ea62b6a8e5@r0_r1_dc1",
                      "verification_device": "r2",
                      "branch_name": "r2-dc2",
                      "role": "block",
                      "method": "ag_general_qe:symbolic-staged-projection",
                      "path_id": "r0_r1_dc1"
                    }
                  ]
                }
              ],
              "binding_obligations": [
                {
                  "provenance_id": "provenance-v1-6db03ed2e77c3129",
                  "verification_device": "r2",
                  "branch_name": "r2-dc1",
                  "role": "block",
                  "method": "ag_general_qe:symbolic-staged-projection",
                  "display": "Enabled · Includes 65103:10",
                  "formula": "Config_dc2_RoutingPolicy_DC2_OUT_TO_R2__Seq10__Line2__add_community_enable AND (not (= ((_ extract 0 0) Config_dc2_RoutingPolicy_DC2_OUT_TO_R2__Seq10__Line2__add_community_65103_10__community) #b0))",
                  "peer_subcases": [
                    "dc1:subcase_2b_import_blocked",
                    "dc2:subcase_2b_import_blocked",
                    "r0:subcase_2c_on_path"
                  ]
                },
                {
                  "provenance_id": "provenance-v1-ea4cc8ea62b6a8e5",
                  "verification_device": "r2",
                  "branch_name": "r2-dc2",
                  "role": "block",
                  "method": "ag_general_qe:symbolic-staged-projection",
                  "display": "Enabled · Includes 65103:10",
                  "formula": "Config_dc2_RoutingPolicy_DC2_OUT_TO_R2__Seq10__Line2__add_community_enable AND (not (= ((_ extract 0 0) Config_dc2_RoutingPolicy_DC2_OUT_TO_R2__Seq10__Line2__add_community_65103_10__community) #b0))",
                  "peer_subcases": [
                    "dc1:subcase_2a_link_down",
                    "dc2:subcase_2b_import_blocked",
                    "r0:subcase_2c_on_path"
                  ]
                }
              ]
            },
            "audit": null
          }
        }
      }
    }
  },
  "final": {
    "devices": {
      "r1": {
        "lines": {
          "Config_r1_RoutingPolicy_R1_IN_FROM_DC1__Seq10__Line1": {
            "constraint": "(>= Config_r1_RoutingPolicy_R1_IN_FROM_DC1__Seq10__Line1__set_localpreference_200 150) AND (<= Config_r1_RoutingPolicy_R1_IN_FROM_DC1__Seq10__Line1__set_localpreference_200 4294967295)",
            "display": "150 – 4294967295",
            "unrestricted": false
          },
          "Config_r1_RoutingPolicy_R1_IN_FROM_DC2__Seq10__Line1": {
            "constraint": "(>= Config_r1_RoutingPolicy_R1_IN_FROM_DC2__Seq10__Line1__set_localpreference_150 0) AND (<= Config_r1_RoutingPolicy_R1_IN_FROM_DC2__Seq10__Line1__set_localpreference_150 200)",
            "display": "0 – 200",
            "unrestricted": false
          },
          "Config_r1_RoutingPolicy_R1_IN_FROM_DC2__Seq10__Line2": {
            "constraint": "(>= Config_r1_RoutingPolicy_R1_IN_FROM_DC2__Seq10__Line2__prepend_aspath_cost 1) AND Config_r1_RoutingPolicy_R1_IN_FROM_DC2__Seq10__Line2__prepend_aspath_enable",
            "display": "Enabled · count ≥ 1",
            "unrestricted": false
          }
        },
        "fields": {
          "Config_r1_RoutingPolicy_R1_IN_FROM_DC1__Seq10__Line1__set_localpreference_200": {
            "constraint": "(>= Config_r1_RoutingPolicy_R1_IN_FROM_DC1__Seq10__Line1__set_localpreference_200 150) AND (<= Config_r1_RoutingPolicy_R1_IN_FROM_DC1__Seq10__Line1__set_localpreference_200 4294967295)",
            "display": "150 – 4294967295",
            "unrestricted": false
          },
          "Config_r1_RoutingPolicy_R1_IN_FROM_DC2__Seq10__Line1__set_localpreference_150": {
            "constraint": "(>= Config_r1_RoutingPolicy_R1_IN_FROM_DC2__Seq10__Line1__set_localpreference_150 0) AND (<= Config_r1_RoutingPolicy_R1_IN_FROM_DC2__Seq10__Line1__set_localpreference_150 200)",
            "display": "0 – 200",
            "unrestricted": false
          },
          "Config_r1_RoutingPolicy_R1_IN_FROM_DC2__Seq10__Line2__prepend_aspath_cost": {
            "constraint": "(>= Config_r1_RoutingPolicy_R1_IN_FROM_DC2__Seq10__Line2__prepend_aspath_cost 1)",
            "display": "count ≥ 1",
            "unrestricted": false
          },
          "Config_r1_RoutingPolicy_R1_IN_FROM_DC2__Seq10__Line2__prepend_aspath_enable": {
            "constraint": "Config_r1_RoutingPolicy_R1_IN_FROM_DC2__Seq10__Line2__prepend_aspath_enable",
            "display": "Enabled",
            "unrestricted": false
          }
        }
      },
      "r2": {
        "lines": {
          "Config_r2_CommunityList_PREPEND_DC2__Line1": {
            "constraint": "Config_r2_CommunityList_PREPEND_DC2__Line1__action AND Config_r2_CommunityList_PREPEND_DC2__Line1__enable AND (not (= ((_ extract 0 0) Config_r2_CommunityList_PREPEND_DC2__Line1__65103_10__community) #b0))",
            "display": "Permit · Enabled · Includes 65103:10",
            "unrestricted": false
          },
          "Config_r2_RoutingPolicy_R2_IN_FROM_DC2__Seq10__Line1": {
            "constraint": "Config_r2_RoutingPolicy_R2_IN_FROM_DC2__Seq10__Line1__match_community_list_enable",
            "display": "Enabled",
            "unrestricted": false
          },
          "Config_r2_RoutingPolicy_R2_IN_FROM_DC2__Seq10__Line2": {
            "constraint": "Config_r2_RoutingPolicy_R2_IN_FROM_DC2__Seq10__Line2__prepend_aspath_enable AND (>= Config_r2_RoutingPolicy_R2_IN_FROM_DC2__Seq10__Line2__prepend_aspath_cost 1)",
            "display": "Enabled · count ≥ 1",
            "unrestricted": false
          }
        },
        "fields": {
          "Config_r2_CommunityList_PREPEND_DC2__Line1__65103_10__community": {
            "constraint": "(not (= ((_ extract 0 0) Config_r2_CommunityList_PREPEND_DC2__Line1__65103_10__community) #b0))",
            "display": "Includes 65103:10",
            "unrestricted": false
          },
          "Config_r2_CommunityList_PREPEND_DC2__Line1__action": {
            "constraint": "Config_r2_CommunityList_PREPEND_DC2__Line1__action",
            "display": "Permit",
            "unrestricted": false
          },
          "Config_r2_CommunityList_PREPEND_DC2__Line1__enable": {
            "constraint": "Config_r2_CommunityList_PREPEND_DC2__Line1__enable",
            "display": "Enabled",
            "unrestricted": false
          },
          "Config_r2_RoutingPolicy_R2_IN_FROM_DC2__Seq10__Line1__match_community_list_enable": {
            "constraint": "Config_r2_RoutingPolicy_R2_IN_FROM_DC2__Seq10__Line1__match_community_list_enable",
            "display": "Enabled",
            "unrestricted": false
          },
          "Config_r2_RoutingPolicy_R2_IN_FROM_DC2__Seq10__Line2__prepend_aspath_cost": {
            "constraint": "(>= Config_r2_RoutingPolicy_R2_IN_FROM_DC2__Seq10__Line2__prepend_aspath_cost 1)",
            "display": "count ≥ 1",
            "unrestricted": false
          },
          "Config_r2_RoutingPolicy_R2_IN_FROM_DC2__Seq10__Line2__prepend_aspath_enable": {
            "constraint": "Config_r2_RoutingPolicy_R2_IN_FROM_DC2__Seq10__Line2__prepend_aspath_enable",
            "display": "Enabled",
            "unrestricted": false
          }
        }
      },
      "dc1": {
        "lines": {
          "Config_dc1_RouteFilterList_TARGET__Line1": {
            "constraint": "(>= Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__length 0) AND (<= Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_start 32) AND (>= Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_start Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__length) AND (= (concat #b00000 ((_ extract 26 26) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 24 24) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 18 18) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 16 16) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 10 10) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 8 8) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 2 2) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 0 0) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) (bvnot (bvor (bvnot Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__ip) (bvnot Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask)))) AND Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__action AND Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__enable AND (= Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end 32)",
            "display": "Permit · Enabled · = 32 · (>= Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_start Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__length) · (= (concat #b00000 ((_ extract 26 26) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 24 24) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 18 18) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 16 16) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 10 10) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 8 8) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 2 2) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 0 0) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) (bvnot (bvor (bvnot Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__ip) (bvnot Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask))))",
            "unrestricted": false
          },
          "Config_dc1_RoutingPolicy_BLOCK_REIMPORT__Seq10__Line1": {
            "constraint": "true",
            "display": "",
            "unrestricted": true
          },
          "Config_dc1_RoutingPolicy_ORIGINATE__Seq10__Line1": {
            "constraint": "Config_dc1_RoutingPolicy_ORIGINATE__Seq10__Line1__match_prefixlist_enable",
            "display": "Enabled",
            "unrestricted": false
          }
        },
        "fields": {
          "Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__action": {
            "constraint": "Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__action",
            "display": "Permit",
            "unrestricted": false
          },
          "Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__enable": {
            "constraint": "Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__enable",
            "display": "Enabled",
            "unrestricted": false
          },
          "Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__ip": {
            "constraint": "(= (concat #b00000 ((_ extract 26 26) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 24 24) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 18 18) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 16 16) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 10 10) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 8 8) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 2 2) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 0 0) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) (bvnot (bvor (bvnot Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__ip) (bvnot Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask))))",
            "display": "(= (concat #b00000 ((_ extract 26 26) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 24 24) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 18 18) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 16 16) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 10 10) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 8 8) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 2 2) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 0 0) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) (bvnot (bvor (bvnot Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__ip) (bvnot Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask))))",
            "unrestricted": false
          },
          "Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__length": {
            "constraint": "(>= Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__length 0) AND (<= Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__length 32)",
            "display": "0 – 32",
            "unrestricted": false
          },
          "Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end": {
            "constraint": "(= Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end 32)",
            "display": "= 32",
            "unrestricted": false
          },
          "Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_start": {
            "constraint": "(= Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_start 32)",
            "display": "= 32",
            "unrestricted": false
          },
          "Config_dc1_RoutingPolicy_BLOCK_REIMPORT__Seq10__Line1__match_prefixlist_enable": {
            "constraint": "true",
            "display": "",
            "unrestricted": true
          },
          "Config_dc1_RoutingPolicy_ORIGINATE__Seq10__Line1__match_prefixlist_enable": {
            "constraint": "Config_dc1_RoutingPolicy_ORIGINATE__Seq10__Line1__match_prefixlist_enable",
            "display": "Enabled",
            "unrestricted": false
          }
        }
      },
      "dc2": {
        "lines": {
          "Config_dc2_RouteFilterList_TARGET__Line1": {
            "constraint": "(>= Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__length 0) AND (<= Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end 32) AND (>= Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_start Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__length) AND (let ((a!1 (= (concat #b00000 ((_ extract 26 26) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 24 24) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 18 18) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 16 16) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 10 10) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 8 8) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 2 2) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 0 0) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) (bvnot (bvor (bvnot Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__ip) (bvnot Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask)))))) (let ((a!2 (and Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__enable (<= (+ Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_start (* (- 1) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end)) 0) a!1 Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__action (>= Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end 32) (>= Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end 0) (<= Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end 32)))) (let ((a!3 (and (not (and Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__enable (<= Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_start 32) (>= Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end 33) a!1 Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__action)) (not a!2)))) (not a!3))))",
            "display": "0 – 32 · (>= Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_start Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__length) · (let ((a!1 (= (concat #b00000 ((_ extract 26 26) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 24 24) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 18 18) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 16 16) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 10 10) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 8 8) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 2 2) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 0 0) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) (bvnot (bvor (bvnot Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__ip) (bvnot Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask)))))) (let ((a!2 (and Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__enable (<= (+ Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_start (* (- 1) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end)) 0) a!1 Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__action (>= Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end 32) (>= Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end 0) (<= Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end 32)))) (let ((a!3 (and (not (and Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__enable (<= Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_start 32) (>= Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end 33) a!1 Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__action)) (not a!2)))) (not a!3))))",
            "unrestricted": false
          },
          "Config_dc2_RoutingPolicy_BLOCK_REIMPORT__Seq10__Line1": {
            "constraint": "true",
            "display": "",
            "unrestricted": true
          },
          "Config_dc2_RoutingPolicy_DC2_OUT_TO_R2__Seq10__Line1": {
            "constraint": "Config_dc2_RoutingPolicy_DC2_OUT_TO_R2__Seq10__Line1__match_prefixlist_enable",
            "display": "Enabled",
            "unrestricted": false
          },
          "Config_dc2_RoutingPolicy_DC2_OUT_TO_R2__Seq10__Line2": {
            "constraint": "Config_dc2_RoutingPolicy_DC2_OUT_TO_R2__Seq10__Line2__add_community_enable AND (not (= ((_ extract 0 0) Config_dc2_RoutingPolicy_DC2_OUT_TO_R2__Seq10__Line2__add_community_65103_10__community) #b0))",
            "display": "Enabled · Includes 65103:10",
            "unrestricted": false
          }
        },
        "fields": {
          "Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__action": {
            "constraint": "Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__action",
            "display": "Permit",
            "unrestricted": false
          },
          "Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__enable": {
            "constraint": "Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__enable",
            "display": "Enabled",
            "unrestricted": false
          },
          "Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__ip": {
            "constraint": "(= (concat #b00000 ((_ extract 26 26) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 24 24) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 18 18) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 16 16) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 10 10) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 8 8) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 2 2) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 0 0) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) (bvnot (bvor (bvnot Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__ip) (bvnot Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask))))",
            "display": "(= (concat #b00000 ((_ extract 26 26) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 24 24) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 18 18) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 16 16) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 10 10) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 8 8) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 2 2) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 0 0) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) (bvnot (bvor (bvnot Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__ip) (bvnot Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask))))",
            "unrestricted": false
          },
          "Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__length": {
            "constraint": "(>= Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__length 0) AND (<= Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__length 32)",
            "display": "0 – 32",
            "unrestricted": false
          },
          "Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end": {
            "constraint": "(let ((a!1 (and (not (>= Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end 33)) (not (and (>= Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end 32) (>= Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end 0) (<= Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end 32)))))) (not a!1)) AND (<= Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end 32)",
            "display": "≤ 32 · (let ((a!1 (and (not (>= Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end 33)) (not (and (>= Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end 32) (>= Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end 0) (<= Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end 32)))))) (not a!1))",
            "unrestricted": false
          },
          "Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_start": {
            "constraint": "(= Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_start 32)",
            "display": "= 32",
            "unrestricted": false
          },
          "Config_dc2_RoutingPolicy_BLOCK_REIMPORT__Seq10__Line1__match_prefixlist_enable": {
            "constraint": "true",
            "display": "",
            "unrestricted": true
          },
          "Config_dc2_RoutingPolicy_DC2_OUT_TO_R2__Seq10__Line1__match_prefixlist_enable": {
            "constraint": "Config_dc2_RoutingPolicy_DC2_OUT_TO_R2__Seq10__Line1__match_prefixlist_enable",
            "display": "Enabled",
            "unrestricted": false
          },
          "Config_dc2_RoutingPolicy_DC2_OUT_TO_R2__Seq10__Line2__add_community_65103_10__community": {
            "constraint": "(not (= ((_ extract 0 0) Config_dc2_RoutingPolicy_DC2_OUT_TO_R2__Seq10__Line2__add_community_65103_10__community) #b0))",
            "display": "Includes 65103:10",
            "unrestricted": false
          },
          "Config_dc2_RoutingPolicy_DC2_OUT_TO_R2__Seq10__Line2__add_community_enable": {
            "constraint": "Config_dc2_RoutingPolicy_DC2_OUT_TO_R2__Seq10__Line2__add_community_enable",
            "display": "Enabled",
            "unrestricted": false
          }
        }
      }
    }
  },
  "paths": [
    {
      "id": "r0_dc1",
      "label": "Path 1 · R0 → DC1",
      "route": "DC1 → R0",
      "protect_hops": [
        [
          "dc1",
          "r0"
        ]
      ],
      "protect_label": "DC1 → R0",
      "competitors": [
        {
          "id": "comp_dc2_r1_r0",
          "label": "DC2 → R1 → R0",
          "hops": [
            "dc2",
            "r1",
            "r0"
          ],
          "devices": [
            "r1",
            "dc2"
          ]
        },
        {
          "id": "comp_dc2_r2_r0",
          "label": "DC2 → R2 → R0",
          "hops": [
            "dc2",
            "r2",
            "r0"
          ],
          "devices": [
            "r2",
            "dc2"
          ]
        }
      ],
      "trigger": [
        [
          "r0–dc1",
          "Up"
        ]
      ],
      "fault_context": {
        "link_states": {
          "required_up": [
            "r0_dc1"
          ],
          "required_down": []
        }
      },
      "devices": {
        "r1": {
          "lines": {
            "Config_r1_RoutingPolicy_R1_IN_FROM_DC1__Seq10__Line1": {
              "constraint": "true",
              "display": "",
              "unrestricted": true,
              "roles": []
            },
            "Config_r1_RoutingPolicy_R1_IN_FROM_DC2__Seq10__Line1": {
              "constraint": "true",
              "display": "",
              "unrestricted": true,
              "roles": []
            },
            "Config_r1_RoutingPolicy_R1_IN_FROM_DC2__Seq10__Line2": {
              "constraint": "true",
              "display": "",
              "unrestricted": true,
              "roles": []
            }
          },
          "fields": {
            "Config_r1_RoutingPolicy_R1_IN_FROM_DC1__Seq10__Line1__set_localpreference_200": {
              "constraint": "true",
              "display": "",
              "unrestricted": true,
              "roles": []
            },
            "Config_r1_RoutingPolicy_R1_IN_FROM_DC2__Seq10__Line1__set_localpreference_150": {
              "constraint": "true",
              "display": "",
              "unrestricted": true,
              "roles": []
            },
            "Config_r1_RoutingPolicy_R1_IN_FROM_DC2__Seq10__Line2__prepend_aspath_cost": {
              "constraint": "true",
              "display": "",
              "unrestricted": true,
              "roles": []
            },
            "Config_r1_RoutingPolicy_R1_IN_FROM_DC2__Seq10__Line2__prepend_aspath_enable": {
              "constraint": "true",
              "display": "",
              "unrestricted": true,
              "roles": []
            }
          }
        },
        "r2": {
          "lines": {
            "Config_r2_CommunityList_PREPEND_DC2__Line1": {
              "constraint": "true",
              "display": "",
              "unrestricted": true,
              "roles": []
            },
            "Config_r2_RoutingPolicy_R2_IN_FROM_DC2__Seq10__Line1": {
              "constraint": "true",
              "display": "",
              "unrestricted": true,
              "roles": []
            },
            "Config_r2_RoutingPolicy_R2_IN_FROM_DC2__Seq10__Line2": {
              "constraint": "true",
              "display": "",
              "unrestricted": true,
              "roles": []
            }
          },
          "fields": {
            "Config_r2_CommunityList_PREPEND_DC2__Line1__65103_10__community": {
              "constraint": "true",
              "display": "",
              "unrestricted": true,
              "roles": []
            },
            "Config_r2_CommunityList_PREPEND_DC2__Line1__action": {
              "constraint": "true",
              "display": "",
              "unrestricted": true,
              "roles": []
            },
            "Config_r2_CommunityList_PREPEND_DC2__Line1__enable": {
              "constraint": "true",
              "display": "",
              "unrestricted": true,
              "roles": []
            },
            "Config_r2_RoutingPolicy_R2_IN_FROM_DC2__Seq10__Line1__match_community_list_enable": {
              "constraint": "true",
              "display": "",
              "unrestricted": true,
              "roles": []
            },
            "Config_r2_RoutingPolicy_R2_IN_FROM_DC2__Seq10__Line2__prepend_aspath_cost": {
              "constraint": "true",
              "display": "",
              "unrestricted": true,
              "roles": []
            },
            "Config_r2_RoutingPolicy_R2_IN_FROM_DC2__Seq10__Line2__prepend_aspath_enable": {
              "constraint": "true",
              "display": "",
              "unrestricted": true,
              "roles": []
            }
          }
        },
        "dc1": {
          "lines": {
            "Config_dc1_RouteFilterList_TARGET__Line1": {
              "constraint": "(>= Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__length 0) AND (<= Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_start 32) AND (>= Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_start Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__length) AND (= (concat #b00000 ((_ extract 26 26) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 24 24) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 18 18) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 16 16) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 10 10) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 8 8) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 2 2) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 0 0) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) (bvand Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__ip Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) AND (= Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__action true) AND (= Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__enable true) AND (= Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end 32)",
              "display": "",
              "unrestricted": false,
              "roles": [
                "protect"
              ]
            },
            "Config_dc1_RoutingPolicy_BLOCK_REIMPORT__Seq10__Line1": {
              "constraint": "true",
              "display": "",
              "unrestricted": true,
              "roles": []
            },
            "Config_dc1_RoutingPolicy_ORIGINATE__Seq10__Line1": {
              "constraint": "Config_dc1_RoutingPolicy_ORIGINATE__Seq10__Line1__match_prefixlist_enable",
              "display": "Enabled",
              "unrestricted": false,
              "roles": [
                "protect"
              ]
            }
          },
          "fields": {
            "Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__action": {
              "constraint": "Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__action",
              "display": "Permit",
              "unrestricted": false,
              "roles": [
                "protect"
              ]
            },
            "Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__enable": {
              "constraint": "Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__enable",
              "display": "Enabled",
              "unrestricted": false,
              "roles": [
                "protect"
              ]
            },
            "Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__ip": {
              "constraint": "(= (concat #b00000 ((_ extract 26 26) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 24 24) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 18 18) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 16 16) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 10 10) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 8 8) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 2 2) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 0 0) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) (bvand Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__ip Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask))",
              "display": "",
              "unrestricted": false,
              "roles": [
                "protect"
              ]
            },
            "Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__length": {
              "constraint": "true",
              "display": "",
              "unrestricted": true,
              "roles": []
            },
            "Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end": {
              "constraint": "true",
              "display": "",
              "unrestricted": true,
              "roles": []
            },
            "Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_start": {
              "constraint": "true",
              "display": "",
              "unrestricted": true,
              "roles": []
            },
            "Config_dc1_RoutingPolicy_BLOCK_REIMPORT__Seq10__Line1__match_prefixlist_enable": {
              "constraint": "true",
              "display": "",
              "unrestricted": true,
              "roles": []
            },
            "Config_dc1_RoutingPolicy_ORIGINATE__Seq10__Line1__match_prefixlist_enable": {
              "constraint": "Config_dc1_RoutingPolicy_ORIGINATE__Seq10__Line1__match_prefixlist_enable",
              "display": "Enabled",
              "unrestricted": false,
              "roles": [
                "protect"
              ]
            }
          }
        },
        "dc2": {
          "lines": {
            "Config_dc2_RouteFilterList_TARGET__Line1": {
              "constraint": "(>= Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__length 0) AND (<= Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end 32) AND (not (and (not (and Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__enable (<= Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_start 32) (>= Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end 33) (= (concat #b00000 ((_ extract 26 26) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 24 24) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 18 18) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 16 16) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 10 10) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 8 8) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 2 2) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 0 0) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) (bvand Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__ip Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__action)) (not (and (and (<= Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end 32) (>= Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end 32)) (and Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__enable (<= (+ Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_start (* (- 1) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end)) 0) (= (concat #b00000 ((_ extract 26 26) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 24 24) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 18 18) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 16 16) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 10 10) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 8 8) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 2 2) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 0 0) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) (bvand Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__ip Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__action) (>= Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end 0) (<= Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end 32))))) AND (>= Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_start Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__length)",
              "display": "",
              "unrestricted": false,
              "roles": [
                "protect"
              ]
            },
            "Config_dc2_RoutingPolicy_BLOCK_REIMPORT__Seq10__Line1": {
              "constraint": "true",
              "display": "",
              "unrestricted": true,
              "roles": []
            },
            "Config_dc2_RoutingPolicy_DC2_OUT_TO_R2__Seq10__Line1": {
              "constraint": "true",
              "display": "",
              "unrestricted": true,
              "roles": []
            },
            "Config_dc2_RoutingPolicy_DC2_OUT_TO_R2__Seq10__Line2": {
              "constraint": "true",
              "display": "",
              "unrestricted": true,
              "roles": []
            }
          },
          "fields": {
            "Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__action": {
              "constraint": "Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__action",
              "display": "Permit",
              "unrestricted": false,
              "roles": [
                "protect"
              ]
            },
            "Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__enable": {
              "constraint": "Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__enable",
              "display": "Enabled",
              "unrestricted": false,
              "roles": [
                "protect"
              ]
            },
            "Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__ip": {
              "constraint": "(= (concat #b00000 ((_ extract 26 26) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 24 24) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 18 18) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 16 16) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 10 10) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 8 8) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 2 2) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 0 0) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) (bvand Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__ip Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask))",
              "display": "",
              "unrestricted": false,
              "roles": [
                "protect"
              ]
            },
            "Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__length": {
              "constraint": "true",
              "display": "",
              "unrestricted": true,
              "roles": []
            },
            "Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end": {
              "constraint": "true",
              "display": "",
              "unrestricted": true,
              "roles": []
            },
            "Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_start": {
              "constraint": "true",
              "display": "",
              "unrestricted": true,
              "roles": []
            },
            "Config_dc2_RoutingPolicy_BLOCK_REIMPORT__Seq10__Line1__match_prefixlist_enable": {
              "constraint": "true",
              "display": "",
              "unrestricted": true,
              "roles": []
            },
            "Config_dc2_RoutingPolicy_DC2_OUT_TO_R2__Seq10__Line1__match_prefixlist_enable": {
              "constraint": "true",
              "display": "",
              "unrestricted": true,
              "roles": []
            },
            "Config_dc2_RoutingPolicy_DC2_OUT_TO_R2__Seq10__Line2__add_community_65103_10__community": {
              "constraint": "true",
              "display": "",
              "unrestricted": true,
              "roles": []
            },
            "Config_dc2_RoutingPolicy_DC2_OUT_TO_R2__Seq10__Line2__add_community_enable": {
              "constraint": "true",
              "display": "",
              "unrestricted": true,
              "roles": []
            }
          }
        }
      }
    },
    {
      "id": "r0_r1_dc1",
      "label": "Path 2 · R0 → R1 → DC1",
      "route": "DC1 → R1 → R0",
      "protect_hops": [
        [
          "dc1",
          "r1",
          "r0"
        ]
      ],
      "protect_label": "DC1 → R1 → R0",
      "competitors": [
        {
          "id": "comp_dc2_r1",
          "label": "DC2 → R1",
          "hops": [
            "dc2",
            "r1"
          ],
          "devices": [
            "r1"
          ]
        },
        {
          "id": "comp_dc2_r2_r0",
          "label": "DC2 → R2 → R0",
          "hops": [
            "dc2",
            "r2",
            "r0"
          ],
          "devices": [
            "r2",
            "dc2"
          ]
        }
      ],
      "trigger": [
        [
          "r0–dc1",
          "Down"
        ],
        [
          "r0–r1, r1–dc1",
          "Up"
        ]
      ],
      "fault_context": {
        "link_states": {
          "required_up": [
            "r0_r1",
            "r1_dc1"
          ],
          "required_down": [
            "r0_dc1"
          ]
        }
      },
      "devices": {
        "r1": {
          "lines": {
            "Config_r1_RoutingPolicy_R1_IN_FROM_DC1__Seq10__Line1": {
              "constraint": "(>= Config_r1_RoutingPolicy_R1_IN_FROM_DC1__Seq10__Line1__set_localpreference_200 150) AND (<= Config_r1_RoutingPolicy_R1_IN_FROM_DC1__Seq10__Line1__set_localpreference_200 4294967295)",
              "display": "150 – 4294967295",
              "unrestricted": false,
              "roles": [
                "protect"
              ]
            },
            "Config_r1_RoutingPolicy_R1_IN_FROM_DC2__Seq10__Line1": {
              "constraint": "(>= Config_r1_RoutingPolicy_R1_IN_FROM_DC2__Seq10__Line1__set_localpreference_150 0) AND (<= Config_r1_RoutingPolicy_R1_IN_FROM_DC2__Seq10__Line1__set_localpreference_150 200)",
              "display": "0 – 200",
              "unrestricted": false,
              "roles": [
                "block"
              ]
            },
            "Config_r1_RoutingPolicy_R1_IN_FROM_DC2__Seq10__Line2": {
              "constraint": "true",
              "display": "",
              "unrestricted": true,
              "roles": []
            }
          },
          "fields": {
            "Config_r1_RoutingPolicy_R1_IN_FROM_DC1__Seq10__Line1__set_localpreference_200": {
              "constraint": "(>= Config_r1_RoutingPolicy_R1_IN_FROM_DC1__Seq10__Line1__set_localpreference_200 150) AND (<= Config_r1_RoutingPolicy_R1_IN_FROM_DC1__Seq10__Line1__set_localpreference_200 4294967295)",
              "display": "150 – 4294967295",
              "unrestricted": false,
              "roles": [
                "protect"
              ]
            },
            "Config_r1_RoutingPolicy_R1_IN_FROM_DC2__Seq10__Line1__set_localpreference_150": {
              "constraint": "(>= Config_r1_RoutingPolicy_R1_IN_FROM_DC2__Seq10__Line1__set_localpreference_150 0) AND (<= Config_r1_RoutingPolicy_R1_IN_FROM_DC2__Seq10__Line1__set_localpreference_150 200)",
              "display": "0 – 200",
              "unrestricted": false,
              "roles": [
                "block"
              ]
            },
            "Config_r1_RoutingPolicy_R1_IN_FROM_DC2__Seq10__Line2__prepend_aspath_cost": {
              "constraint": "true",
              "display": "",
              "unrestricted": true,
              "roles": []
            },
            "Config_r1_RoutingPolicy_R1_IN_FROM_DC2__Seq10__Line2__prepend_aspath_enable": {
              "constraint": "true",
              "display": "",
              "unrestricted": true,
              "roles": []
            }
          }
        },
        "r2": {
          "lines": {
            "Config_r2_CommunityList_PREPEND_DC2__Line1": {
              "constraint": "(Config_r2_CommunityList_PREPEND_DC2__Line1__action AND Config_r2_CommunityList_PREPEND_DC2__Line1__enable AND (not (= ((_ extract 0 0) Config_r2_CommunityList_PREPEND_DC2__Line1__65103_10__community) #b0))) AND (Config_r2_CommunityList_PREPEND_DC2__Line1__enable AND Config_r2_CommunityList_PREPEND_DC2__Line1__action AND (not (= ((_ extract 0 0) Config_r2_CommunityList_PREPEND_DC2__Line1__65103_10__community) #b0)))",
              "display": "",
              "unrestricted": false,
              "roles": [
                "block"
              ]
            },
            "Config_r2_RoutingPolicy_R2_IN_FROM_DC2__Seq10__Line1": {
              "constraint": "Config_r2_RoutingPolicy_R2_IN_FROM_DC2__Seq10__Line1__match_community_list_enable",
              "display": "Enabled",
              "unrestricted": false,
              "roles": [
                "block"
              ]
            },
            "Config_r2_RoutingPolicy_R2_IN_FROM_DC2__Seq10__Line2": {
              "constraint": "Config_r2_RoutingPolicy_R2_IN_FROM_DC2__Seq10__Line2__prepend_aspath_enable AND (>= Config_r2_RoutingPolicy_R2_IN_FROM_DC2__Seq10__Line2__prepend_aspath_cost 1)",
              "display": "Enabled · count ≥ 1",
              "unrestricted": false,
              "roles": [
                "block"
              ]
            }
          },
          "fields": {
            "Config_r2_CommunityList_PREPEND_DC2__Line1__65103_10__community": {
              "constraint": "(not (= ((_ extract 0 0) Config_r2_CommunityList_PREPEND_DC2__Line1__65103_10__community) #b0))",
              "display": "Includes 65103:10",
              "unrestricted": false,
              "roles": [
                "block"
              ]
            },
            "Config_r2_CommunityList_PREPEND_DC2__Line1__action": {
              "constraint": "Config_r2_CommunityList_PREPEND_DC2__Line1__action",
              "display": "Permit",
              "unrestricted": false,
              "roles": [
                "block"
              ]
            },
            "Config_r2_CommunityList_PREPEND_DC2__Line1__enable": {
              "constraint": "Config_r2_CommunityList_PREPEND_DC2__Line1__enable",
              "display": "Enabled",
              "unrestricted": false,
              "roles": [
                "block"
              ]
            },
            "Config_r2_RoutingPolicy_R2_IN_FROM_DC2__Seq10__Line1__match_community_list_enable": {
              "constraint": "Config_r2_RoutingPolicy_R2_IN_FROM_DC2__Seq10__Line1__match_community_list_enable",
              "display": "Enabled",
              "unrestricted": false,
              "roles": [
                "block"
              ]
            },
            "Config_r2_RoutingPolicy_R2_IN_FROM_DC2__Seq10__Line2__prepend_aspath_cost": {
              "constraint": "(>= Config_r2_RoutingPolicy_R2_IN_FROM_DC2__Seq10__Line2__prepend_aspath_cost 1)",
              "display": "count ≥ 1",
              "unrestricted": false,
              "roles": [
                "block"
              ]
            },
            "Config_r2_RoutingPolicy_R2_IN_FROM_DC2__Seq10__Line2__prepend_aspath_enable": {
              "constraint": "Config_r2_RoutingPolicy_R2_IN_FROM_DC2__Seq10__Line2__prepend_aspath_enable",
              "display": "Enabled",
              "unrestricted": false,
              "roles": [
                "block"
              ]
            }
          }
        },
        "dc1": {
          "lines": {
            "Config_dc1_RouteFilterList_TARGET__Line1": {
              "constraint": "(>= Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__length 0) AND (<= Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_start 32) AND (>= Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_start Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__length) AND (= (concat #b00000 ((_ extract 26 26) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 24 24) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 18 18) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 16 16) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 10 10) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 8 8) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 2 2) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 0 0) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) (bvand Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__ip Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) AND (= Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__action true) AND (= Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__enable true) AND (= Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end 32)",
              "display": "",
              "unrestricted": false,
              "roles": [
                "protect"
              ]
            },
            "Config_dc1_RoutingPolicy_BLOCK_REIMPORT__Seq10__Line1": {
              "constraint": "true",
              "display": "",
              "unrestricted": true,
              "roles": []
            },
            "Config_dc1_RoutingPolicy_ORIGINATE__Seq10__Line1": {
              "constraint": "Config_dc1_RoutingPolicy_ORIGINATE__Seq10__Line1__match_prefixlist_enable",
              "display": "Enabled",
              "unrestricted": false,
              "roles": [
                "protect"
              ]
            }
          },
          "fields": {
            "Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__action": {
              "constraint": "Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__action",
              "display": "Permit",
              "unrestricted": false,
              "roles": [
                "protect"
              ]
            },
            "Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__enable": {
              "constraint": "Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__enable",
              "display": "Enabled",
              "unrestricted": false,
              "roles": [
                "protect"
              ]
            },
            "Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__ip": {
              "constraint": "(= (concat #b00000 ((_ extract 26 26) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 24 24) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 18 18) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 16 16) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 10 10) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 8 8) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 2 2) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 0 0) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) (bvand Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__ip Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask))",
              "display": "",
              "unrestricted": false,
              "roles": [
                "protect"
              ]
            },
            "Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__length": {
              "constraint": "true",
              "display": "",
              "unrestricted": true,
              "roles": []
            },
            "Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end": {
              "constraint": "true",
              "display": "",
              "unrestricted": true,
              "roles": []
            },
            "Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_start": {
              "constraint": "true",
              "display": "",
              "unrestricted": true,
              "roles": []
            },
            "Config_dc1_RoutingPolicy_BLOCK_REIMPORT__Seq10__Line1__match_prefixlist_enable": {
              "constraint": "true",
              "display": "",
              "unrestricted": true,
              "roles": []
            },
            "Config_dc1_RoutingPolicy_ORIGINATE__Seq10__Line1__match_prefixlist_enable": {
              "constraint": "Config_dc1_RoutingPolicy_ORIGINATE__Seq10__Line1__match_prefixlist_enable",
              "display": "Enabled",
              "unrestricted": false,
              "roles": [
                "protect"
              ]
            }
          }
        },
        "dc2": {
          "lines": {
            "Config_dc2_RouteFilterList_TARGET__Line1": {
              "constraint": "((>= Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__length 0) AND (<= Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end 32) AND (>= Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_start Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__length) AND (not (and (not (and Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__enable (<= Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_start 32) (>= Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end 33) (= (concat #b00000 ((_ extract 26 26) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 24 24) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 18 18) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 16 16) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 10 10) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 8 8) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 2 2) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 0 0) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) (bvand Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__ip Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__action)) (not (and (and Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__enable (<= (+ Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_start (* (- 1) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end)) 0) (= (concat #b00000 ((_ extract 26 26) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 24 24) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 18 18) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 16 16) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 10 10) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 8 8) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 2 2) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 0 0) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) (bvand Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__ip Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__action) (>= Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end 32) (>= Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end 0) (<= Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end 32)))))) AND ((>= Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__length 0) AND (<= Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_start 32) AND (= (concat #b00000 ((_ extract 26 26) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 24 24) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 18 18) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 16 16) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 10 10) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 8 8) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 2 2) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 0 0) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) (bvand Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__ip Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) AND (>= Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_start Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__length) AND (= Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__action true) AND (= Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__enable true) AND (= Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end 32))",
              "display": "",
              "unrestricted": false,
              "roles": [
                "protect"
              ]
            },
            "Config_dc2_RoutingPolicy_BLOCK_REIMPORT__Seq10__Line1": {
              "constraint": "true",
              "display": "",
              "unrestricted": true,
              "roles": []
            },
            "Config_dc2_RoutingPolicy_DC2_OUT_TO_R2__Seq10__Line1": {
              "constraint": "Config_dc2_RoutingPolicy_DC2_OUT_TO_R2__Seq10__Line1__match_prefixlist_enable",
              "display": "Enabled",
              "unrestricted": false,
              "roles": [
                "block"
              ]
            },
            "Config_dc2_RoutingPolicy_DC2_OUT_TO_R2__Seq10__Line2": {
              "constraint": "Config_dc2_RoutingPolicy_DC2_OUT_TO_R2__Seq10__Line2__add_community_enable AND (not (= ((_ extract 0 0) Config_dc2_RoutingPolicy_DC2_OUT_TO_R2__Seq10__Line2__add_community_65103_10__community) #b0))",
              "display": "Enabled · Includes 65103:10",
              "unrestricted": false,
              "roles": [
                "block"
              ]
            }
          },
          "fields": {
            "Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__action": {
              "constraint": "Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__action",
              "display": "Permit",
              "unrestricted": false,
              "roles": [
                "protect"
              ]
            },
            "Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__enable": {
              "constraint": "Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__enable",
              "display": "Enabled",
              "unrestricted": false,
              "roles": [
                "protect"
              ]
            },
            "Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__ip": {
              "constraint": "(= (concat #b00000 ((_ extract 26 26) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 24 24) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 18 18) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 16 16) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 10 10) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 8 8) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 2 2) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 0 0) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) (bvand Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__ip Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask))",
              "display": "",
              "unrestricted": false,
              "roles": [
                "protect"
              ]
            },
            "Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__length": {
              "constraint": "true",
              "display": "",
              "unrestricted": true,
              "roles": []
            },
            "Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end": {
              "constraint": "true",
              "display": "",
              "unrestricted": true,
              "roles": []
            },
            "Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_start": {
              "constraint": "true",
              "display": "",
              "unrestricted": true,
              "roles": []
            },
            "Config_dc2_RoutingPolicy_BLOCK_REIMPORT__Seq10__Line1__match_prefixlist_enable": {
              "constraint": "true",
              "display": "",
              "unrestricted": true,
              "roles": []
            },
            "Config_dc2_RoutingPolicy_DC2_OUT_TO_R2__Seq10__Line1__match_prefixlist_enable": {
              "constraint": "Config_dc2_RoutingPolicy_DC2_OUT_TO_R2__Seq10__Line1__match_prefixlist_enable",
              "display": "Enabled",
              "unrestricted": false,
              "roles": [
                "block"
              ]
            },
            "Config_dc2_RoutingPolicy_DC2_OUT_TO_R2__Seq10__Line2__add_community_65103_10__community": {
              "constraint": "(not (= ((_ extract 0 0) Config_dc2_RoutingPolicy_DC2_OUT_TO_R2__Seq10__Line2__add_community_65103_10__community) #b0))",
              "display": "Includes 65103:10",
              "unrestricted": false,
              "roles": [
                "block"
              ]
            },
            "Config_dc2_RoutingPolicy_DC2_OUT_TO_R2__Seq10__Line2__add_community_enable": {
              "constraint": "Config_dc2_RoutingPolicy_DC2_OUT_TO_R2__Seq10__Line2__add_community_enable",
              "display": "Enabled",
              "unrestricted": false,
              "roles": [
                "block"
              ]
            }
          }
        }
      }
    },
    {
      "id": "r0_r2_dc1",
      "label": "Path 3 · R0 → R2 → DC1",
      "route": "DC1 → R2 → R0",
      "protect_hops": [
        [
          "dc1",
          "r2",
          "r0"
        ]
      ],
      "protect_label": "DC1 → R2 → R0",
      "competitors": [
        {
          "id": "comp_dc2_r2",
          "label": "DC2 → R2",
          "hops": [
            "dc2",
            "r2"
          ],
          "devices": [
            "r2",
            "dc2"
          ]
        },
        {
          "id": "comp_dc2_r1_r0",
          "label": "DC2 → R1 → R0",
          "hops": [
            "dc2",
            "r1",
            "r0"
          ],
          "devices": [
            "r1"
          ]
        }
      ],
      "trigger": [
        [
          "r0–dc1, r1–dc1",
          "Down"
        ],
        [
          "r0–r2, r2–dc1",
          "Up"
        ]
      ],
      "fault_context": {
        "link_states": {
          "required_up": [
            "r0_r2",
            "r2_dc1"
          ],
          "required_down": [
            "r0_dc1",
            "r1_dc1"
          ]
        }
      },
      "devices": {
        "r1": {
          "lines": {
            "Config_r1_RoutingPolicy_R1_IN_FROM_DC1__Seq10__Line1": {
              "constraint": "true",
              "display": "",
              "unrestricted": true,
              "roles": []
            },
            "Config_r1_RoutingPolicy_R1_IN_FROM_DC2__Seq10__Line1": {
              "constraint": "true",
              "display": "",
              "unrestricted": true,
              "roles": []
            },
            "Config_r1_RoutingPolicy_R1_IN_FROM_DC2__Seq10__Line2": {
              "constraint": "(>= Config_r1_RoutingPolicy_R1_IN_FROM_DC2__Seq10__Line2__prepend_aspath_cost 1) AND Config_r1_RoutingPolicy_R1_IN_FROM_DC2__Seq10__Line2__prepend_aspath_enable",
              "display": "Enabled · count ≥ 1",
              "unrestricted": false,
              "roles": [
                "block"
              ]
            }
          },
          "fields": {
            "Config_r1_RoutingPolicy_R1_IN_FROM_DC1__Seq10__Line1__set_localpreference_200": {
              "constraint": "true",
              "display": "",
              "unrestricted": true,
              "roles": []
            },
            "Config_r1_RoutingPolicy_R1_IN_FROM_DC2__Seq10__Line1__set_localpreference_150": {
              "constraint": "true",
              "display": "",
              "unrestricted": true,
              "roles": []
            },
            "Config_r1_RoutingPolicy_R1_IN_FROM_DC2__Seq10__Line2__prepend_aspath_cost": {
              "constraint": "(>= Config_r1_RoutingPolicy_R1_IN_FROM_DC2__Seq10__Line2__prepend_aspath_cost 1)",
              "display": "count ≥ 1",
              "unrestricted": false,
              "roles": [
                "block"
              ]
            },
            "Config_r1_RoutingPolicy_R1_IN_FROM_DC2__Seq10__Line2__prepend_aspath_enable": {
              "constraint": "Config_r1_RoutingPolicy_R1_IN_FROM_DC2__Seq10__Line2__prepend_aspath_enable",
              "display": "Enabled",
              "unrestricted": false,
              "roles": [
                "block"
              ]
            }
          }
        },
        "r2": {
          "lines": {
            "Config_r2_CommunityList_PREPEND_DC2__Line1": {
              "constraint": "Config_r2_CommunityList_PREPEND_DC2__Line1__action AND Config_r2_CommunityList_PREPEND_DC2__Line1__enable AND (not (= ((_ extract 0 0) Config_r2_CommunityList_PREPEND_DC2__Line1__65103_10__community) #b0))",
              "display": "Permit · Enabled · Includes 65103:10",
              "unrestricted": false,
              "roles": [
                "block"
              ]
            },
            "Config_r2_RoutingPolicy_R2_IN_FROM_DC2__Seq10__Line1": {
              "constraint": "Config_r2_RoutingPolicy_R2_IN_FROM_DC2__Seq10__Line1__match_community_list_enable",
              "display": "Enabled",
              "unrestricted": false,
              "roles": [
                "block"
              ]
            },
            "Config_r2_RoutingPolicy_R2_IN_FROM_DC2__Seq10__Line2": {
              "constraint": "(>= Config_r2_RoutingPolicy_R2_IN_FROM_DC2__Seq10__Line2__prepend_aspath_cost 1) AND (or Config_r2_RoutingPolicy_R2_IN_FROM_DC2__Seq10__Line2__prepend_aspath_enable (and (not Config_r2_RoutingPolicy_R2_IN_FROM_DC2__Seq10__Line2__prepend_aspath_enable) (<= Config_r2_RoutingPolicy_R2_IN_FROM_DC2__Seq10__Line2__prepend_aspath_cost 0) (>= Config_r2_RoutingPolicy_R2_IN_FROM_DC2__Seq10__Line2__prepend_aspath_cost 0)))",
              "display": "",
              "unrestricted": false,
              "roles": [
                "block"
              ]
            }
          },
          "fields": {
            "Config_r2_CommunityList_PREPEND_DC2__Line1__65103_10__community": {
              "constraint": "(not (= ((_ extract 0 0) Config_r2_CommunityList_PREPEND_DC2__Line1__65103_10__community) #b0))",
              "display": "Includes 65103:10",
              "unrestricted": false,
              "roles": [
                "block"
              ]
            },
            "Config_r2_CommunityList_PREPEND_DC2__Line1__action": {
              "constraint": "Config_r2_CommunityList_PREPEND_DC2__Line1__action",
              "display": "Permit",
              "unrestricted": false,
              "roles": [
                "block"
              ]
            },
            "Config_r2_CommunityList_PREPEND_DC2__Line1__enable": {
              "constraint": "Config_r2_CommunityList_PREPEND_DC2__Line1__enable",
              "display": "Enabled",
              "unrestricted": false,
              "roles": [
                "block"
              ]
            },
            "Config_r2_RoutingPolicy_R2_IN_FROM_DC2__Seq10__Line1__match_community_list_enable": {
              "constraint": "Config_r2_RoutingPolicy_R2_IN_FROM_DC2__Seq10__Line1__match_community_list_enable",
              "display": "Enabled",
              "unrestricted": false,
              "roles": [
                "block"
              ]
            },
            "Config_r2_RoutingPolicy_R2_IN_FROM_DC2__Seq10__Line2__prepend_aspath_cost": {
              "constraint": "(>= Config_r2_RoutingPolicy_R2_IN_FROM_DC2__Seq10__Line2__prepend_aspath_cost 1)",
              "display": "count ≥ 1",
              "unrestricted": false,
              "roles": [
                "block"
              ]
            },
            "Config_r2_RoutingPolicy_R2_IN_FROM_DC2__Seq10__Line2__prepend_aspath_enable": {
              "constraint": "Config_r2_RoutingPolicy_R2_IN_FROM_DC2__Seq10__Line2__prepend_aspath_enable",
              "display": "Enabled",
              "unrestricted": false,
              "roles": [
                "block"
              ]
            }
          }
        },
        "dc1": {
          "lines": {
            "Config_dc1_RouteFilterList_TARGET__Line1": {
              "constraint": "(>= Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__length 0) AND (<= Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_start 32) AND (>= Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_start Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__length) AND (= (concat #b00000 ((_ extract 26 26) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 24 24) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 18 18) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 16 16) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 10 10) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 8 8) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 2 2) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 0 0) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) (bvand Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__ip Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) AND (= Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__action true) AND (= Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__enable true) AND (= Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end 32)",
              "display": "",
              "unrestricted": false,
              "roles": [
                "protect"
              ]
            },
            "Config_dc1_RoutingPolicy_BLOCK_REIMPORT__Seq10__Line1": {
              "constraint": "true",
              "display": "",
              "unrestricted": true,
              "roles": []
            },
            "Config_dc1_RoutingPolicy_ORIGINATE__Seq10__Line1": {
              "constraint": "Config_dc1_RoutingPolicy_ORIGINATE__Seq10__Line1__match_prefixlist_enable",
              "display": "Enabled",
              "unrestricted": false,
              "roles": [
                "protect"
              ]
            }
          },
          "fields": {
            "Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__action": {
              "constraint": "Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__action",
              "display": "Permit",
              "unrestricted": false,
              "roles": [
                "protect"
              ]
            },
            "Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__enable": {
              "constraint": "Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__enable",
              "display": "Enabled",
              "unrestricted": false,
              "roles": [
                "protect"
              ]
            },
            "Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__ip": {
              "constraint": "(= (concat #b00000 ((_ extract 26 26) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 24 24) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 18 18) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 16 16) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 10 10) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 8 8) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 2 2) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 0 0) Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) (bvand Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__ip Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__mask))",
              "display": "",
              "unrestricted": false,
              "roles": [
                "protect"
              ]
            },
            "Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__length": {
              "constraint": "true",
              "display": "",
              "unrestricted": true,
              "roles": []
            },
            "Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end": {
              "constraint": "true",
              "display": "",
              "unrestricted": true,
              "roles": []
            },
            "Config_dc1_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_start": {
              "constraint": "true",
              "display": "",
              "unrestricted": true,
              "roles": []
            },
            "Config_dc1_RoutingPolicy_BLOCK_REIMPORT__Seq10__Line1__match_prefixlist_enable": {
              "constraint": "true",
              "display": "",
              "unrestricted": true,
              "roles": []
            },
            "Config_dc1_RoutingPolicy_ORIGINATE__Seq10__Line1__match_prefixlist_enable": {
              "constraint": "Config_dc1_RoutingPolicy_ORIGINATE__Seq10__Line1__match_prefixlist_enable",
              "display": "Enabled",
              "unrestricted": false,
              "roles": [
                "protect"
              ]
            }
          }
        },
        "dc2": {
          "lines": {
            "Config_dc2_RouteFilterList_TARGET__Line1": {
              "constraint": "((>= Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__length 0) AND (<= Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end 32) AND (not (and (not (and Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__enable (<= Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_start 32) (>= Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end 33) (= (concat #b00000 ((_ extract 26 26) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 24 24) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 18 18) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 16 16) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 10 10) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 8 8) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 2 2) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 0 0) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) (bvand Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__ip Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__action)) (not (and (and (<= Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end 32) (>= Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end 32)) (and Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__enable (<= (+ Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_start (* (- 1) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end)) 0) (= (concat #b00000 ((_ extract 26 26) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 24 24) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 18 18) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 16 16) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 10 10) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 8 8) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 2 2) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 0 0) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) (bvand Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__ip Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__action) (>= Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end 0) (<= Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end 32))))) AND (>= Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_start Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__length)) AND ((>= Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__length 0) AND (<= Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_start 32) AND (>= Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_start Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__length) AND (= (concat #b00000 ((_ extract 26 26) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 24 24) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 18 18) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 16 16) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 10 10) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 8 8) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 2 2) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 0 0) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) (bvand Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__ip Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) AND (= Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__action true) AND (= Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__enable true) AND (= Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end 32))",
              "display": "",
              "unrestricted": false,
              "roles": [
                "protect"
              ]
            },
            "Config_dc2_RoutingPolicy_BLOCK_REIMPORT__Seq10__Line1": {
              "constraint": "true",
              "display": "",
              "unrestricted": true,
              "roles": []
            },
            "Config_dc2_RoutingPolicy_DC2_OUT_TO_R2__Seq10__Line1": {
              "constraint": "Config_dc2_RoutingPolicy_DC2_OUT_TO_R2__Seq10__Line1__match_prefixlist_enable",
              "display": "Enabled",
              "unrestricted": false,
              "roles": [
                "block"
              ]
            },
            "Config_dc2_RoutingPolicy_DC2_OUT_TO_R2__Seq10__Line2": {
              "constraint": "(not (and (not (and Config_dc2_RoutingPolicy_DC2_OUT_TO_R2__Seq10__Line2__add_community_enable (= Config_dc2_RoutingPolicy_DC2_OUT_TO_R2__Seq10__Line2__add_community_65103_10__community #b01))) (not (and Config_dc2_RoutingPolicy_DC2_OUT_TO_R2__Seq10__Line2__add_community_enable (= Config_dc2_RoutingPolicy_DC2_OUT_TO_R2__Seq10__Line2__add_community_65103_10__community #b11)))))",
              "display": "",
              "unrestricted": false,
              "roles": [
                "block"
              ]
            }
          },
          "fields": {
            "Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__action": {
              "constraint": "Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__action",
              "display": "Permit",
              "unrestricted": false,
              "roles": [
                "protect"
              ]
            },
            "Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__enable": {
              "constraint": "Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__enable",
              "display": "Enabled",
              "unrestricted": false,
              "roles": [
                "protect"
              ]
            },
            "Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__ip": {
              "constraint": "(= (concat #b00000 ((_ extract 26 26) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 24 24) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 18 18) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 16 16) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 10 10) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 8 8) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b00000 ((_ extract 2 2) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask) #b0 ((_ extract 0 0) Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask)) (bvand Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__ip Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__mask))",
              "display": "",
              "unrestricted": false,
              "roles": [
                "protect"
              ]
            },
            "Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__length": {
              "constraint": "true",
              "display": "",
              "unrestricted": true,
              "roles": []
            },
            "Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_end": {
              "constraint": "true",
              "display": "",
              "unrestricted": true,
              "roles": []
            },
            "Config_dc2_RouteFilterList_TARGET__Line1__5_5_5_5__prefix_range_start": {
              "constraint": "true",
              "display": "",
              "unrestricted": true,
              "roles": []
            },
            "Config_dc2_RoutingPolicy_BLOCK_REIMPORT__Seq10__Line1__match_prefixlist_enable": {
              "constraint": "true",
              "display": "",
              "unrestricted": true,
              "roles": []
            },
            "Config_dc2_RoutingPolicy_DC2_OUT_TO_R2__Seq10__Line1__match_prefixlist_enable": {
              "constraint": "Config_dc2_RoutingPolicy_DC2_OUT_TO_R2__Seq10__Line1__match_prefixlist_enable",
              "display": "Enabled",
              "unrestricted": false,
              "roles": [
                "block"
              ]
            },
            "Config_dc2_RoutingPolicy_DC2_OUT_TO_R2__Seq10__Line2__add_community_65103_10__community": {
              "constraint": "(not (and (not (= Config_dc2_RoutingPolicy_DC2_OUT_TO_R2__Seq10__Line2__add_community_65103_10__community #b01)) (not (= Config_dc2_RoutingPolicy_DC2_OUT_TO_R2__Seq10__Line2__add_community_65103_10__community #b11))))",
              "display": "",
              "unrestricted": false,
              "roles": [
                "block"
              ]
            },
            "Config_dc2_RoutingPolicy_DC2_OUT_TO_R2__Seq10__Line2__add_community_enable": {
              "constraint": "Config_dc2_RoutingPolicy_DC2_OUT_TO_R2__Seq10__Line2__add_community_enable",
              "display": "Enabled",
              "unrestricted": false,
              "roles": [
                "block"
              ]
            }
          }
        }
      }
    }
  ]
};
