TDV.PlayerAPI.defineScript({ "definitions": [
 {
  "hfov": 360,
  "class": "Panorama",
  "adjacentPanoramas": [
   {
    "class": "AdjacentPanorama",
    "backwardYaw": 39.67,
    "panorama": {
     "hfov": 360,
     "class": "Panorama",
     "adjacentPanoramas": [
      {
       "class": "AdjacentPanorama",
       "backwardYaw": -162.27,
       "panorama": "this.panorama_AB84B3E7_A7B4_F42E_41CD_7A5217583479",
       "yaw": 39.67,
       "distance": 1
      },
      {
       "class": "AdjacentPanorama",
       "backwardYaw": -178.52,
       "panorama": {
        "hfov": 360,
        "class": "Panorama",
        "adjacentPanoramas": [
         {
          "class": "AdjacentPanorama",
          "backwardYaw": -109.15,
          "panorama": "this.panorama_ABFF1D88_A7B4_ECE2_41E3_868F408402F6",
          "yaw": -178.52,
          "distance": 1
         },
         {
          "class": "AdjacentPanorama",
          "backwardYaw": -87.96,
          "panorama": {
           "hfov": 360,
           "class": "Panorama",
           "adjacentPanoramas": [
            {
             "class": "AdjacentPanorama",
             "backwardYaw": 16.8,
             "panorama": {
              "hfov": 360,
              "class": "Panorama",
              "adjacentPanoramas": [
               {
                "class": "AdjacentPanorama",
                "backwardYaw": -127,
                "panorama": {
                 "hfov": 360,
                 "class": "Panorama",
                 "adjacentPanoramas": [
                  {
                   "class": "AdjacentPanorama",
                   "backwardYaw": -30.29,
                   "panorama": "this.panorama_85E5DD92_8E1E_E98E_41C7_5D1CF2BD082D",
                   "yaw": -127,
                   "distance": 1
                  },
                  {
                   "class": "AdjacentPanorama",
                   "backwardYaw": 51.87,
                   "panorama": {
                    "hfov": 360,
                    "class": "Panorama",
                    "adjacentPanoramas": [
                     {
                      "class": "AdjacentPanorama",
                      "backwardYaw": 51.78,
                      "panorama": "this.panorama_87FCBA2B_8E1E_EA9E_41D6_D28C628A83EC",
                      "yaw": 51.87,
                      "distance": 1
                     }
                    ],
                    "id": "panorama_820740A6_8E1E_F796_41B7_13FD8F618DB2",
                    "hfovMin": 60,
                    "partial": false,
                    "frames": [
                     {
                      "class": "SphericPanoramaFrame",
                      "thumbnailUrl": "media/panorama_820740A6_8E1E_F796_41B7_13FD8F618DB2_t.jpg",
                      "overlays": [
                       {
                        "class": "TripodCapPanoramaOverlay",
                        "id": "panorama_820740A6_8E1E_F796_41B7_13FD8F618DB2_tcap0",
                        "hfov": 68.4,
                        "image": {
                         "class": "ImageResource",
                         "levels": [
                          {
                           "class": "ImageResourceLevel",
                           "height": 1024,
                           "width": 1024,
                           "url": "media/panorama_85F6275C_8E1E_3ABA_41E1_69429A81C236_tcap0.png"
                          }
                         ]
                        },
                        "inertia": false,
                        "angle": 0,
                        "rotate": false
                       },
                       {
                        "class": "HotspotPanoramaOverlay",
                        "areas": [
                         {
                          "class": "HotspotPanoramaOverlayArea",
                          "toolTip": "Cafe 1",
                          "click": "this.startPanoramaWithCamera(this.panorama_87FCBA2B_8E1E_EA9E_41D6_D28C628A83EC, this.camera_A64E9A40_AA67_5A53_41A8_E7CF22D2DA03); this.mainPlayList.set('selectedIndex', 9)",
                          "mapColor": "#FF0000",
                          "displayTooltipInTouchScreens": true
                         }
                        ],
                        "id": "overlay_809133CC_8EF7_913B_41E1_7DCB6B6E1106",
                        "maps": [
                         {
                          "class": "HotspotPanoramaOverlayMap",
                          "yaw": 51.87,
                          "image": {
                           "class": "ImageResource",
                           "levels": [
                            {
                             "class": "ImageResourceLevel",
                             "height": 81,
                             "width": 81,
                             "url": "media/panorama_820740A6_8E1E_F796_41B7_13FD8F618DB2_0_HS_1_0_0_map.gif"
                            }
                           ]
                          },
                          "hfov": 7.67,
                          "pitch": -32.33
                         }
                        ],
                        "rollOverDisplay": false,
                        "data": {
                         "label": "Cafe 1"
                        },
                        "enabledInCardboard": true,
                        "useHandCursor": true,
                        "items": [
                         {
                          "yaw": 51.87,
                          "hfov": 7.67,
                          "class": "HotspotPanoramaOverlayImage",
                          "image": {
                           "class": "ImageResource",
                           "levels": [
                            {
                             "class": "ImageResourceLevel",
                             "height": 162,
                             "width": 162,
                             "url": "media/panorama_820740A6_8E1E_F796_41B7_13FD8F618DB2_0_HS_1_0.png"
                            }
                           ]
                          },
                          "pitch": -32.33
                         }
                        ]
                       }
                      ],
                      "sphere": {
                       "class": "ImageResource",
                       "levels": [
                        {
                         "class": "ImageResourceLevel",
                         "height": 3217,
                         "width": 6434,
                         "url": "media/panorama_820740A6_8E1E_F796_41B7_13FD8F618DB2_hq.jpeg"
                        },
                        {
                         "class": "ImageResourceLevel",
                         "height": 2001,
                         "width": 4002,
                         "url": "media/panorama_820740A6_8E1E_F796_41B7_13FD8F618DB2.jpeg"
                        }
                       ]
                      }
                     }
                    ],
                    "pitch": 0,
                    "label": "Cafe 2",
                    "vfov": 180,
                    "hfovMax": 120,
                    "thumbnailUrl": "media/panorama_820740A6_8E1E_F796_41B7_13FD8F618DB2_t.jpg"
                   },
                   "yaw": 51.78,
                   "distance": 1
                  }
                 ],
                 "id": "panorama_87FCBA2B_8E1E_EA9E_41D6_D28C628A83EC",
                 "hfovMin": 60,
                 "partial": false,
                 "frames": [
                  {
                   "class": "SphericPanoramaFrame",
                   "thumbnailUrl": "media/panorama_87FCBA2B_8E1E_EA9E_41D6_D28C628A83EC_t.jpg",
                   "overlays": [
                    {
                     "class": "TripodCapPanoramaOverlay",
                     "id": "panorama_87FCBA2B_8E1E_EA9E_41D6_D28C628A83EC_tcap0",
                     "hfov": 68.4,
                     "image": {
                      "class": "ImageResource",
                      "levels": [
                       {
                        "class": "ImageResourceLevel",
                        "height": 1024,
                        "width": 1024,
                        "url": "media/panorama_85F6275C_8E1E_3ABA_41E1_69429A81C236_tcap0.png"
                       }
                      ]
                     },
                     "inertia": false,
                     "angle": 0,
                     "rotate": false
                    },
                    {
                     "class": "HotspotPanoramaOverlay",
                     "areas": [
                      {
                       "class": "HotspotPanoramaOverlayArea",
                       "toolTip": "Cafe 2",
                       "click": "this.startPanoramaWithCamera(this.panorama_820740A6_8E1E_F796_41B7_13FD8F618DB2, this.camera_A1FC99D0_AA67_4673_41D5_3ED44A78F757); this.mainPlayList.set('selectedIndex', 10)",
                       "mapColor": "#FF0000",
                       "displayTooltipInTouchScreens": true
                      }
                     ],
                     "id": "overlay_80AABF97_8EF4_F155_4181_1F9228EEFA66",
                     "maps": [
                      {
                       "class": "HotspotPanoramaOverlayMap",
                       "yaw": 51.78,
                       "image": {
                        "class": "ImageResource",
                        "levels": [
                         {
                          "class": "ImageResourceLevel",
                          "height": 81,
                          "width": 81,
                          "url": "media/panorama_87FCBA2B_8E1E_EA9E_41D6_D28C628A83EC_0_HS_2_0_0_map.gif"
                         }
                        ]
                       },
                       "hfov": 7.85,
                       "pitch": -30.13
                      }
                     ],
                     "rollOverDisplay": false,
                     "data": {
                      "label": "Cafe 2"
                     },
                     "enabledInCardboard": true,
                     "useHandCursor": true,
                     "items": [
                      {
                       "yaw": 51.78,
                       "hfov": 7.85,
                       "class": "HotspotPanoramaOverlayImage",
                       "image": {
                        "class": "ImageResource",
                        "levels": [
                         {
                          "class": "ImageResourceLevel",
                          "height": 162,
                          "width": 162,
                          "url": "media/panorama_87FCBA2B_8E1E_EA9E_41D6_D28C628A83EC_0_HS_2_0.png"
                         }
                        ]
                       },
                       "pitch": -30.13
                      }
                     ]
                    },
                    {
                     "class": "HotspotPanoramaOverlay",
                     "areas": [
                      {
                       "class": "HotspotPanoramaOverlayArea",
                       "toolTip": "Lobby 1",
                       "click": "this.startPanoramaWithCamera(this.panorama_85E5DD92_8E1E_E98E_41C7_5D1CF2BD082D, this.camera_A1E999D0_AA67_4673_41C8_D02C7A00079D); this.mainPlayList.set('selectedIndex', 8)",
                       "mapColor": "#FF0000",
                       "displayTooltipInTouchScreens": true
                      }
                     ],
                     "id": "overlay_81C697CB_8EFC_F13D_41C3_0BACBF3670E5",
                     "maps": [
                      {
                       "class": "HotspotPanoramaOverlayMap",
                       "yaw": -127,
                       "image": {
                        "class": "ImageResource",
                        "levels": [
                         {
                          "class": "ImageResourceLevel",
                          "height": 81,
                          "width": 81,
                          "url": "media/panorama_87FCBA2B_8E1E_EA9E_41D6_D28C628A83EC_0_HS_3_0_0_map.gif"
                         }
                        ]
                       },
                       "hfov": 7.97,
                       "pitch": -28.52
                      }
                     ],
                     "rollOverDisplay": false,
                     "data": {
                      "label": "Lobby 1"
                     },
                     "enabledInCardboard": true,
                     "useHandCursor": true,
                     "items": [
                      {
                       "yaw": -127,
                       "hfov": 7.97,
                       "class": "HotspotPanoramaOverlayImage",
                       "image": {
                        "class": "ImageResource",
                        "levels": [
                         {
                          "class": "ImageResourceLevel",
                          "height": 162,
                          "width": 162,
                          "url": "media/panorama_87FCBA2B_8E1E_EA9E_41D6_D28C628A83EC_0_HS_3_0.png"
                         }
                        ]
                       },
                       "pitch": -28.52
                      }
                     ]
                    }
                   ],
                   "sphere": {
                    "class": "ImageResource",
                    "levels": [
                     {
                      "class": "ImageResourceLevel",
                      "height": 3217,
                      "width": 6434,
                      "url": "media/panorama_87FCBA2B_8E1E_EA9E_41D6_D28C628A83EC_hq.jpeg"
                     },
                     {
                      "class": "ImageResourceLevel",
                      "height": 2001,
                      "width": 4002,
                      "url": "media/panorama_87FCBA2B_8E1E_EA9E_41D6_D28C628A83EC.jpeg"
                     }
                    ]
                   }
                  }
                 ],
                 "mapLocations": [
                  {
                   "class": "PanoramaMapLocation",
                   "x": 487.61,
                   "y": 752.99,
                   "angle": 174.51,
                   "map": {
                    "fieldOfViewOverlayInsideOpacity": 0.5,
                    "class": "Map",
                    "fieldOfViewOverlayInsideColor": "#66FF00",
                    "width": 1175,
                    "id": "map_B01EDCA9_A3BF_F262_41E1_9F03BF9BE410",
                    "fieldOfViewOverlayOutsideColor": "#000000",
                    "height": 1280,
                    "minimumZoomFactor": 0.5,
                    "image": {
                     "class": "ImageResource",
                     "levels": [
                      {
                       "class": "ImageResourceLevel",
                       "height": 1280,
                       "width": 1175,
                       "url": "media/map_B01EDCA9_A3BF_F262_41E1_9F03BF9BE410.png"
                      },
                      {
                       "class": "ImageResourceLevel",
                       "height": 640,
                       "width": 587,
                       "url": "media/map_B01EDCA9_A3BF_F262_41E1_9F03BF9BE410_lq.png",
                       "grayscale": true
                      }
                     ]
                    },
                    "maximumZoomFactor": 1.2,
                    "label": "Plane",
                    "scaleMode": "fit_inside",
                    "fieldOfViewOverlayOutsideOpacity": 0,
                    "initialZoomFactor": 1,
                    "thumbnailUrl": "media/map_B01EDCA9_A3BF_F262_41E1_9F03BF9BE410_t.jpg",
                    "fieldOfViewOverlayRadiusScale": 0.05,
                    "overlays": [
                     {
                      "class": "AreaHotspotMapOverlay",
                      "areas": [
                       {
                        "class": "HotspotMapOverlayArea",
                        "mapColor": "#FF0000",
                        "toolTip": "Corridor",
                        "click": "this.mainPlayList.set('selectedIndex', 3)"
                       }
                      ],
                      "id": "overlay_AFD29572_A3BC_A671_41D1_5FACE503DF68",
                      "map": {
                       "class": "HotspotMapOverlayMap",
                       "x": 737.19,
                       "offsetY": 0,
                       "width": 85.14,
                       "y": 242.22,
                       "height": 202.03,
                       "offsetX": 0,
                       "image": {
                        "class": "ImageResource",
                        "levels": [
                         {
                          "class": "ImageResourceLevel",
                          "height": 102,
                          "width": 43,
                          "url": "media/map_B01EDCA9_A3BF_F262_41E1_9F03BF9BE410_HS_0_map.gif"
                         }
                        ]
                       }
                      },
                      "rollOverDisplay": false,
                      "data": {
                       "label": "Corridor"
                      },
                      "image": {
                       "class": "HotspotMapOverlayImage",
                       "x": 737.19,
                       "width": 85.14,
                       "y": 242.22,
                       "height": 202.03,
                       "image": {
                        "class": "ImageResource",
                        "levels": [
                         {
                          "class": "ImageResourceLevel",
                          "height": 204,
                          "width": 87,
                          "url": "media/map_B01EDCA9_A3BF_F262_41E1_9F03BF9BE410_HS_0.png"
                         }
                        ]
                       }
                      },
                      "useHandCursor": true
                     },
                     {
                      "class": "AreaHotspotMapOverlay",
                      "areas": [
                       {
                        "class": "HotspotMapOverlayArea",
                        "mapColor": "#FF0000",
                        "toolTip": "Cafe",
                        "click": "this.mainPlayList.set('selectedIndex', 9)"
                       }
                      ],
                      "id": "overlay_AE8FF703_A3C4_6397_41E2_1DDE0DDA3E84",
                      "map": {
                       "class": "HotspotMapOverlayMap",
                       "x": 253.84,
                       "offsetY": 0,
                       "width": 467.55,
                       "y": 471.59,
                       "height": 562.8,
                       "offsetX": 0,
                       "image": {
                        "class": "ImageResource",
                        "levels": [
                         {
                          "class": "ImageResourceLevel",
                          "height": 200,
                          "width": 165,
                          "url": "media/map_B01EDCA9_A3BF_F262_41E1_9F03BF9BE410_HS_1_map.gif"
                         }
                        ]
                       }
                      },
                      "rollOverDisplay": false,
                      "data": {
                       "label": "Cafe"
                      },
                      "image": {
                       "class": "HotspotMapOverlayImage",
                       "x": 253.84,
                       "width": 467.55,
                       "y": 471.59,
                       "height": 562.8,
                       "image": {
                        "class": "ImageResource",
                        "levels": [
                         {
                          "class": "ImageResourceLevel",
                          "height": 564,
                          "width": 469,
                          "url": "media/map_B01EDCA9_A3BF_F262_41E1_9F03BF9BE410_HS_1.png"
                         }
                        ]
                       }
                      },
                      "useHandCursor": true
                     },
                     {
                      "class": "AreaHotspotMapOverlay",
                      "areas": [
                       {
                        "class": "HotspotMapOverlayArea",
                        "mapColor": "#FF0000",
                        "toolTip": "Lobby 2",
                        "click": "this.mainPlayList.set('selectedIndex', 7)"
                       }
                      ],
                      "id": "overlay_AD41CDB9_A3C4_66F3_41BC_470990323657",
                      "map": {
                       "class": "HotspotMapOverlayMap",
                       "x": 608.76,
                       "offsetY": 0,
                       "width": 110.01,
                       "y": 295.72,
                       "height": 154.22,
                       "offsetX": 0,
                       "image": {
                        "class": "ImageResource",
                        "levels": [
                         {
                          "class": "ImageResourceLevel",
                          "height": 78,
                          "width": 56,
                          "url": "media/map_B01EDCA9_A3BF_F262_41E1_9F03BF9BE410_HS_2_map.gif"
                         }
                        ]
                       }
                      },
                      "rollOverDisplay": false,
                      "data": {
                       "label": "Lobby 2"
                      },
                      "image": {
                       "class": "HotspotMapOverlayImage",
                       "x": 608.76,
                       "width": 110.01,
                       "y": 295.72,
                       "height": 154.22,
                       "image": {
                        "class": "ImageResource",
                        "levels": [
                         {
                          "class": "ImageResourceLevel",
                          "height": 156,
                          "width": 112,
                          "url": "media/map_B01EDCA9_A3BF_F262_41E1_9F03BF9BE410_HS_2.png"
                         }
                        ]
                       }
                      },
                      "useHandCursor": true
                     },
                     {
                      "class": "AreaHotspotMapOverlay",
                      "areas": [
                       {
                        "class": "HotspotMapOverlayArea",
                        "mapColor": "#FF0000",
                        "toolTip": "Lobby 1",
                        "click": "this.mainPlayList.set('selectedIndex', 8)"
                       }
                      ],
                      "id": "overlay_AE693E47_A3C7_E59F_41DF_075141226119",
                      "map": {
                       "class": "HotspotMapOverlayMap",
                       "x": 250.88,
                       "offsetY": 0,
                       "width": 346.34,
                       "y": 236.37,
                       "height": 200.59,
                       "offsetX": 0,
                       "image": {
                        "class": "ImageResource",
                        "levels": [
                         {
                          "class": "ImageResourceLevel",
                          "height": 101,
                          "width": 174,
                          "url": "media/map_B01EDCA9_A3BF_F262_41E1_9F03BF9BE410_HS_3_map.gif"
                         }
                        ]
                       }
                      },
                      "rollOverDisplay": false,
                      "data": {
                       "label": "Lobby 1"
                      },
                      "image": {
                       "class": "HotspotMapOverlayImage",
                       "x": 250.88,
                       "width": 346.34,
                       "y": 236.37,
                       "height": 200.59,
                       "image": {
                        "class": "ImageResource",
                        "levels": [
                         {
                          "class": "ImageResourceLevel",
                          "height": 202,
                          "width": 348,
                          "url": "media/map_B01EDCA9_A3BF_F262_41E1_9F03BF9BE410_HS_3.png"
                         }
                        ]
                       }
                      },
                      "useHandCursor": true
                     },
                     {
                      "class": "AreaHotspotMapOverlay",
                      "areas": [
                       {
                        "class": "HotspotMapOverlayArea",
                        "mapColor": "#FF0000",
                        "toolTip": "B2B",
                        "click": "this.mainPlayList.set('selectedIndex', 4)"
                       }
                      ],
                      "id": "overlay_AD827240_A3C4_9D90_41DE_760FD76EF1E4",
                      "map": {
                       "class": "HotspotMapOverlayMap",
                       "x": 839.72,
                       "offsetY": 0,
                       "width": 216.46,
                       "y": 245.1,
                       "height": 207.8,
                       "offsetX": 0,
                       "image": {
                        "class": "ImageResource",
                        "levels": [
                         {
                          "class": "ImageResourceLevel",
                          "height": 104,
                          "width": 109,
                          "url": "media/map_B01EDCA9_A3BF_F262_41E1_9F03BF9BE410_HS_4_map.gif"
                         }
                        ]
                       }
                      },
                      "rollOverDisplay": false,
                      "data": {
                       "label": "B2B"
                      },
                      "image": {
                       "class": "HotspotMapOverlayImage",
                       "x": 839.72,
                       "width": 216.46,
                       "y": 245.1,
                       "height": 207.8,
                       "image": {
                        "class": "ImageResource",
                        "levels": [
                         {
                          "class": "ImageResourceLevel",
                          "height": 209,
                          "width": 218,
                          "url": "media/map_B01EDCA9_A3BF_F262_41E1_9F03BF9BE410_HS_4.png"
                         }
                        ]
                       }
                      },
                      "useHandCursor": true
                     },
                     {
                      "class": "AreaHotspotMapOverlay",
                      "areas": [
                       {
                        "class": "HotspotMapOverlayArea",
                        "mapColor": "#FF0000",
                        "toolTip": "Pitch Deck",
                        "click": "this.mainPlayList.set('selectedIndex', 5)"
                       }
                      ],
                      "id": "overlay_AE14AF40_A3C4_6391_41C9_83BA8DC9FD8F",
                      "map": {
                       "class": "HotspotMapOverlayMap",
                       "x": 737.19,
                       "offsetY": 0,
                       "width": 318.92,
                       "y": 56.14,
                       "height": 167.4,
                       "offsetX": 0,
                       "image": {
                        "class": "ImageResource",
                        "levels": [
                         {
                          "class": "ImageResourceLevel",
                          "height": 84,
                          "width": 160,
                          "url": "media/map_B01EDCA9_A3BF_F262_41E1_9F03BF9BE410_HS_5_map.gif"
                         }
                        ]
                       }
                      },
                      "rollOverDisplay": false,
                      "data": {
                       "label": "Pitch Deck"
                      },
                      "image": {
                       "class": "HotspotMapOverlayImage",
                       "x": 737.19,
                       "width": 318.92,
                       "y": 56.14,
                       "height": 167.4,
                       "image": {
                        "class": "ImageResource",
                        "levels": [
                         {
                          "class": "ImageResourceLevel",
                          "height": 169,
                          "width": 320,
                          "url": "media/map_B01EDCA9_A3BF_F262_41E1_9F03BF9BE410_HS_5.png"
                         }
                        ]
                       }
                      },
                      "useHandCursor": true
                     }
                    ]
                   }
                  }
                 ],
                 "pitch": 0,
                 "label": "Cafe 1",
                 "vfov": 180,
                 "hfovMax": 120,
                 "thumbnailUrl": "media/panorama_87FCBA2B_8E1E_EA9E_41D6_D28C628A83EC_t.jpg"
                },
                "yaw": -30.29,
                "distance": 1
               },
               {
                "class": "AdjacentPanorama",
                "backwardYaw": 31.18,
                "panorama": {
                 "hfov": 360,
                 "class": "Panorama",
                 "adjacentPanoramas": [
                  {
                   "class": "AdjacentPanorama",
                   "backwardYaw": -137.88,
                   "panorama": "this.panorama_85E5DD92_8E1E_E98E_41C7_5D1CF2BD082D",
                   "yaw": 31.18,
                   "distance": 1
                  },
                  {
                   "class": "AdjacentPanorama",
                   "backwardYaw": 93.88,
                   "panorama": {
                    "hfov": 360,
                    "class": "Panorama",
                    "adjacentPanoramas": [
                     {
                      "class": "AdjacentPanorama",
                      "backwardYaw": 11.15,
                      "panorama": {
                       "hfov": 360,
                       "class": "Panorama",
                       "adjacentPanoramas": [
                        {
                         "class": "AdjacentPanorama",
                         "backwardYaw": -174.82,
                         "panorama": "this.panorama_8209C72B_8E1E_FA9D_41BC_550E1BB3BFEA",
                         "yaw": 11.15,
                         "distance": 1
                        },
                        {
                         "class": "AdjacentPanorama",
                         "backwardYaw": -86.15,
                         "panorama": {
                          "hfov": 360,
                          "class": "Panorama",
                          "adjacentPanoramas": [
                           {
                            "class": "AdjacentPanorama",
                            "backwardYaw": -46.25,
                            "panorama": "this.panorama_821B7A7F_8E1E_2B76_41D6_0620B0AA0C97",
                            "yaw": -86.15,
                            "distance": 1
                           }
                          ],
                          "id": "panorama_85FE10EF_8E1E_3795_41D8_1A951F8AB1CC",
                          "hfovMin": 60,
                          "partial": false,
                          "frames": [
                           {
                            "class": "SphericPanoramaFrame",
                            "thumbnailUrl": "media/panorama_85FE10EF_8E1E_3795_41D8_1A951F8AB1CC_t.jpg",
                            "overlays": [
                             {
                              "class": "TripodCapPanoramaOverlay",
                              "id": "panorama_85FE10EF_8E1E_3795_41D8_1A951F8AB1CC_tcap0",
                              "hfov": 68.4,
                              "image": {
                               "class": "ImageResource",
                               "levels": [
                                {
                                 "class": "ImageResourceLevel",
                                 "height": 1024,
                                 "width": 1024,
                                 "url": "media/panorama_85F6275C_8E1E_3ABA_41E1_69429A81C236_tcap0.png"
                                }
                               ]
                              },
                              "inertia": false,
                              "angle": 0,
                              "rotate": false
                             },
                             {
                              "class": "HotspotPanoramaOverlay",
                              "areas": [
                               {
                                "class": "HotspotPanoramaOverlayArea",
                                "toolTip": "Pitch Deck 1",
                                "click": "this.startPanoramaWithCamera(this.panorama_821B7A7F_8E1E_2B76_41D6_0620B0AA0C97, this.camera_A11429C0_AA67_4653_41D8_6E94ECAC0E10); this.mainPlayList.set('selectedIndex', 5)",
                                "mapColor": "#FF0000",
                                "displayTooltipInTouchScreens": true
                               }
                              ],
                              "id": "overlay_80F4FBA1_8F0B_716A_41D9_FFF2AFE21049",
                              "maps": [
                               {
                                "class": "HotspotPanoramaOverlayMap",
                                "yaw": -86.15,
                                "image": {
                                 "class": "ImageResource",
                                 "levels": [
                                  {
                                   "class": "ImageResourceLevel",
                                   "height": 54,
                                   "width": 54,
                                   "url": "media/panorama_85FE10EF_8E1E_3795_41D8_1A951F8AB1CC_0_HS_1_0_0_map.gif"
                                  }
                                 ]
                                },
                                "hfov": 5.05,
                                "pitch": -33.32
                               }
                              ],
                              "rollOverDisplay": false,
                              "data": {
                               "label": "Pitch Deck 1"
                              },
                              "enabledInCardboard": true,
                              "useHandCursor": true,
                              "items": [
                               {
                                "yaw": -86.15,
                                "hfov": 5.05,
                                "class": "HotspotPanoramaOverlayImage",
                                "image": {
                                 "class": "ImageResource",
                                 "levels": [
                                  {
                                   "class": "ImageResourceLevel",
                                   "height": 108,
                                   "width": 108,
                                   "url": "media/panorama_85FE10EF_8E1E_3795_41D8_1A951F8AB1CC_0_HS_1_0.png"
                                  }
                                 ]
                                },
                                "pitch": -33.32
                               }
                              ]
                             },
                             {
                              "class": "HotspotPanoramaOverlay",
                              "areas": [
                               {
                                "class": "HotspotPanoramaOverlayArea",
                                "toolTip": "\u067e\u0627\u0631\u06a9 \u062f\u0631 \u06cc\u06a9 \u0646\u06af\u0627\u0647",
                                "click": "this.showPopupMedia(this.window_A4F7D21B_AA42_14A6_41C9_FB61AEE7CB5E, this.album_A4B0AB16_AA46_14AF_41CD_7C5D1CF32996, this.playList_A0CCF961_AA67_4655_41BD_3110639426FC, '90%', '90%', false, false); this.playList_A0CCF961_AA67_4655_41BD_3110639426FC.set('selectedIndex', 0); ",
                                "mapColor": "#FF0000",
                                "displayTooltipInTouchScreens": true
                               }
                              ],
                              "id": "overlay_A7896341_AA46_74A2_41E2_81C01D024D93",
                              "maps": [
                               {
                                "class": "HotspotPanoramaOverlayMap",
                                "yaw": 88.26,
                                "image": {
                                 "class": "ImageResource",
                                 "levels": [
                                  {
                                   "class": "ImageResourceLevel",
                                   "height": 54,
                                   "width": 54,
                                   "url": "media/panorama_85FE10EF_8E1E_3795_41D8_1A951F8AB1CC_0_HS_2_0_0_map.gif"
                                  }
                                 ]
                                },
                                "hfov": 5.93,
                                "pitch": 11.18
                               }
                              ],
                              "rollOverDisplay": false,
                              "data": {
                               "label": "\u067e\u0627\u0631\u06a9 \u062f\u0631 \u06cc\u06a9 \u0646\u06af\u0627\u0647"
                              },
                              "useHandCursor": true,
                              "items": [
                               {
                                "yaw": 88.26,
                                "hfov": 5.93,
                                "class": "HotspotPanoramaOverlayImage",
                                "image": {
                                 "class": "ImageResource",
                                 "levels": [
                                  {
                                   "class": "ImageResourceLevel",
                                   "height": 108,
                                   "width": 108,
                                   "url": "media/panorama_85FE10EF_8E1E_3795_41D8_1A951F8AB1CC_0_HS_2_0.png"
                                  }
                                 ]
                                },
                                "pitch": 11.18
                               }
                              ]
                             }
                            ],
                            "sphere": {
                             "class": "ImageResource",
                             "levels": [
                              {
                               "class": "ImageResourceLevel",
                               "height": 3217,
                               "width": 6434,
                               "url": "media/panorama_85FE10EF_8E1E_3795_41D8_1A951F8AB1CC_hq.jpeg"
                              },
                              {
                               "class": "ImageResourceLevel",
                               "height": 2001,
                               "width": 4002,
                               "url": "media/panorama_85FE10EF_8E1E_3795_41D8_1A951F8AB1CC.jpeg"
                              }
                             ]
                            }
                           }
                          ],
                          "pitch": 0,
                          "label": "Pitch Deck 2",
                          "vfov": 180,
                          "hfovMax": 120,
                          "thumbnailUrl": "media/panorama_85FE10EF_8E1E_3795_41D8_1A951F8AB1CC_t.jpg"
                         },
                         "yaw": -46.25,
                         "distance": 1
                        }
                       ],
                       "id": "panorama_821B7A7F_8E1E_2B76_41D6_0620B0AA0C97",
                       "hfovMin": 60,
                       "partial": false,
                       "frames": [
                        {
                         "class": "SphericPanoramaFrame",
                         "thumbnailUrl": "media/panorama_821B7A7F_8E1E_2B76_41D6_0620B0AA0C97_t.jpg",
                         "overlays": [
                          {
                           "class": "TripodCapPanoramaOverlay",
                           "id": "panorama_821B7A7F_8E1E_2B76_41D6_0620B0AA0C97_tcap0",
                           "hfov": 66,
                           "image": {
                            "class": "ImageResource",
                            "levels": [
                             {
                              "class": "ImageResourceLevel",
                              "height": 1024,
                              "width": 1024,
                              "url": "media/panorama_85F6275C_8E1E_3ABA_41E1_69429A81C236_tcap0.png"
                             }
                            ]
                           },
                           "inertia": false,
                           "angle": 0,
                           "rotate": false
                          },
                          {
                           "class": "HotspotPanoramaOverlay",
                           "areas": [
                            {
                             "class": "HotspotPanoramaOverlayArea",
                             "toolTip": "Corridor",
                             "click": "this.startPanoramaWithCamera(this.panorama_8209C72B_8E1E_FA9D_41BC_550E1BB3BFEA, this.camera_A14A49A0_AA67_46D4_41DB_0F84383831B3); this.mainPlayList.set('selectedIndex', 3)",
                             "mapColor": "#FF0000",
                             "displayTooltipInTouchScreens": true
                            }
                           ],
                           "id": "overlay_8142BC8F_8ED1_B536_41D3_C71696EBF454",
                           "maps": [
                            {
                             "class": "HotspotPanoramaOverlayMap",
                             "yaw": 11.15,
                             "image": {
                              "class": "ImageResource",
                              "levels": [
                               {
                                "class": "ImageResourceLevel",
                                "height": 81,
                                "width": 81,
                                "url": "media/panorama_821B7A7F_8E1E_2B76_41D6_0620B0AA0C97_0_HS_0_0_0_map.gif"
                               }
                              ]
                             },
                             "hfov": 8.25,
                             "pitch": -24.57
                            }
                           ],
                           "rollOverDisplay": false,
                           "data": {
                            "label": "Corridor"
                           },
                           "enabledInCardboard": true,
                           "useHandCursor": true,
                           "items": [
                            {
                             "yaw": 11.15,
                             "hfov": 8.25,
                             "class": "HotspotPanoramaOverlayImage",
                             "image": {
                              "class": "ImageResource",
                              "levels": [
                               {
                                "class": "ImageResourceLevel",
                                "height": 162,
                                "width": 162,
                                "url": "media/panorama_821B7A7F_8E1E_2B76_41D6_0620B0AA0C97_0_HS_0_0.png"
                               }
                              ]
                             },
                             "pitch": -24.57
                            }
                           ]
                          },
                          {
                           "class": "HotspotPanoramaOverlay",
                           "areas": [
                            {
                             "class": "HotspotPanoramaOverlayArea",
                             "toolTip": "Pitch Deck 2",
                             "click": "this.startPanoramaWithCamera(this.panorama_85FE10EF_8E1E_3795_41D8_1A951F8AB1CC, this.camera_A15DA9B0_AA67_4633_41E4_CB800C1C7514); this.mainPlayList.set('selectedIndex', 6)",
                             "mapColor": "#FF0000",
                             "displayTooltipInTouchScreens": true
                            }
                           ],
                           "id": "overlay_9ED1AC95_8EF5_7755_41B5_97FD0DFE2299",
                           "maps": [
                            {
                             "class": "HotspotPanoramaOverlayMap",
                             "yaw": -46.25,
                             "image": {
                              "class": "ImageResource",
                              "levels": [
                               {
                                "class": "ImageResourceLevel",
                                "height": 54,
                                "width": 54,
                                "url": "media/panorama_821B7A7F_8E1E_2B76_41D6_0620B0AA0C97_0_HS_2_0_0_map.gif"
                               }
                              ]
                             },
                             "hfov": 5.06,
                             "pitch": -33.27
                            }
                           ],
                           "rollOverDisplay": false,
                           "data": {
                            "label": "Pitch Deck 2"
                           },
                           "enabledInCardboard": true,
                           "useHandCursor": true,
                           "items": [
                            {
                             "yaw": -46.25,
                             "hfov": 5.06,
                             "class": "HotspotPanoramaOverlayImage",
                             "image": {
                              "class": "ImageResource",
                              "levels": [
                               {
                                "class": "ImageResourceLevel",
                                "height": 108,
                                "width": 108,
                                "url": "media/panorama_821B7A7F_8E1E_2B76_41D6_0620B0AA0C97_0_HS_2_0.png"
                               }
                              ]
                             },
                             "pitch": -33.27
                            }
                           ]
                          }
                         ],
                         "sphere": {
                          "class": "ImageResource",
                          "levels": [
                           {
                            "class": "ImageResourceLevel",
                            "height": 3217,
                            "width": 6434,
                            "url": "media/panorama_821B7A7F_8E1E_2B76_41D6_0620B0AA0C97_hq.jpeg"
                           },
                           {
                            "class": "ImageResourceLevel",
                            "height": 2001,
                            "width": 4002,
                            "url": "media/panorama_821B7A7F_8E1E_2B76_41D6_0620B0AA0C97.jpeg"
                           }
                          ]
                         }
                        }
                       ],
                       "pitch": 0,
                       "label": "Pitch Deck 1",
                       "vfov": 180,
                       "hfovMax": 120,
                       "thumbnailUrl": "media/panorama_821B7A7F_8E1E_2B76_41D6_0620B0AA0C97_t.jpg"
                      },
                      "yaw": -174.82,
                      "distance": 1
                     },
                     {
                      "class": "AdjacentPanorama",
                      "backwardYaw": 123.92,
                      "panorama": {
                       "hfov": 360,
                       "class": "Panorama",
                       "adjacentPanoramas": [
                        {
                         "class": "AdjacentPanorama",
                         "backwardYaw": -77.81,
                         "panorama": "this.panorama_8209C72B_8E1E_FA9D_41BC_550E1BB3BFEA",
                         "yaw": 123.92,
                         "distance": 1
                        }
                       ],
                       "id": "panorama_8518838D_8E1E_1995_41D8_7A6CDDAB2C2D",
                       "hfovMin": 60,
                       "partial": false,
                       "frames": [
                        {
                         "class": "SphericPanoramaFrame",
                         "thumbnailUrl": "media/panorama_8518838D_8E1E_1995_41D8_7A6CDDAB2C2D_t.jpg",
                         "overlays": [
                          {
                           "class": "TripodCapPanoramaOverlay",
                           "id": "panorama_8518838D_8E1E_1995_41D8_7A6CDDAB2C2D_tcap0",
                           "hfov": 68.4,
                           "image": {
                            "class": "ImageResource",
                            "levels": [
                             {
                              "class": "ImageResourceLevel",
                              "height": 1024,
                              "width": 1024,
                              "url": "media/panorama_85F6275C_8E1E_3ABA_41E1_69429A81C236_tcap0.png"
                             }
                            ]
                           },
                           "inertia": false,
                           "angle": 0,
                           "rotate": false
                          },
                          {
                           "class": "HotspotPanoramaOverlay",
                           "areas": [
                            {
                             "class": "HotspotPanoramaOverlayArea",
                             "toolTip": "Corridor",
                             "click": "this.startPanoramaWithCamera(this.panorama_8209C72B_8E1E_FA9D_41BC_550E1BB3BFEA, this.camera_A16E5990_AA67_46F4_41E0_7700583C1CDC); this.mainPlayList.set('selectedIndex', 3)",
                             "mapColor": "#FF0000",
                             "displayTooltipInTouchScreens": true
                            }
                           ],
                           "id": "overlay_81BF5C24_8ED0_B56B_41DE_5168EA54728D",
                           "maps": [
                            {
                             "class": "HotspotPanoramaOverlayMap",
                             "yaw": 123.92,
                             "image": {
                              "class": "ImageResource",
                              "levels": [
                               {
                                "class": "ImageResourceLevel",
                                "height": 81,
                                "width": 81,
                                "url": "media/panorama_8518838D_8E1E_1995_41D8_7A6CDDAB2C2D_0_HS_0_0_0_map.gif"
                               }
                              ]
                             },
                             "hfov": 8.09,
                             "pitch": -26.95
                            }
                           ],
                           "rollOverDisplay": false,
                           "data": {
                            "label": "Corridor"
                           },
                           "enabledInCardboard": true,
                           "useHandCursor": true,
                           "items": [
                            {
                             "yaw": 123.92,
                             "hfov": 8.09,
                             "class": "HotspotPanoramaOverlayImage",
                             "image": {
                              "class": "ImageResource",
                              "levels": [
                               {
                                "class": "ImageResourceLevel",
                                "height": 162,
                                "width": 162,
                                "url": "media/panorama_8518838D_8E1E_1995_41D8_7A6CDDAB2C2D_0_HS_0_0.png"
                               }
                              ]
                             },
                             "pitch": -26.95
                            }
                           ]
                          }
                         ],
                         "sphere": {
                          "class": "ImageResource",
                          "levels": [
                           {
                            "class": "ImageResourceLevel",
                            "height": 3217,
                            "width": 6434,
                            "url": "media/panorama_8518838D_8E1E_1995_41D8_7A6CDDAB2C2D_hq.jpeg"
                           },
                           {
                            "class": "ImageResourceLevel",
                            "height": 2001,
                            "width": 4002,
                            "url": "media/panorama_8518838D_8E1E_1995_41D8_7A6CDDAB2C2D.jpeg"
                           }
                          ]
                         }
                        }
                       ],
                       "pitch": 0,
                       "label": "B2B",
                       "vfov": 180,
                       "hfovMax": 120,
                       "thumbnailUrl": "media/panorama_8518838D_8E1E_1995_41D8_7A6CDDAB2C2D_t.jpg"
                      },
                      "yaw": -77.81,
                      "distance": 1
                     },
                     {
                      "class": "AdjacentPanorama",
                      "backwardYaw": -139.16,
                      "panorama": "this.panorama_820F840F_8E1E_1E95_41B0_FDA2822ACAF2",
                      "yaw": 93.88,
                      "distance": 1
                     },
                     {
                      "class": "AdjacentPanorama",
                      "backwardYaw": 94.58,
                      "panorama": {
                       "hfov": 360,
                       "class": "Panorama",
                       "adjacentPanoramas": [
                        {
                         "class": "AdjacentPanorama",
                         "backwardYaw": -169.41,
                         "panorama": "this.panorama_ABFF1D88_A7B4_ECE2_41E3_868F408402F6",
                         "yaw": -164.11,
                         "distance": 1
                        },
                        {
                         "class": "AdjacentPanorama",
                         "backwardYaw": 15.9,
                         "panorama": "this.panorama_8209C72B_8E1E_FA9D_41BC_550E1BB3BFEA",
                         "yaw": 94.58,
                         "distance": 1
                        }
                       ],
                       "id": "panorama_85F6275C_8E1E_3ABA_41E1_69429A81C236",
                       "hfovMin": 60,
                       "partial": false,
                       "frames": [
                        {
                         "class": "SphericPanoramaFrame",
                         "thumbnailUrl": "media/panorama_85F6275C_8E1E_3ABA_41E1_69429A81C236_t.jpg",
                         "overlays": [
                          {
                           "class": "TripodCapPanoramaOverlay",
                           "id": "panorama_85F6275C_8E1E_3ABA_41E1_69429A81C236_tcap0",
                           "hfov": 63.6,
                           "image": {
                            "class": "ImageResource",
                            "levels": [
                             {
                              "class": "ImageResourceLevel",
                              "height": 1024,
                              "width": 1024,
                              "url": "media/panorama_85F6275C_8E1E_3ABA_41E1_69429A81C236_tcap0.png"
                             }
                            ]
                           },
                           "inertia": false,
                           "angle": 0,
                           "rotate": false
                          },
                          {
                           "class": "HotspotPanoramaOverlay",
                           "areas": [
                            {
                             "class": "HotspotPanoramaOverlayArea",
                             "toolTip": "Corridor",
                             "click": "this.startPanoramaWithCamera(this.panorama_8209C72B_8E1E_FA9D_41BC_550E1BB3BFEA, this.camera_A17889A0_AA67_46D4_41D3_42554B7C360F); this.mainPlayList.set('selectedIndex', 3)",
                             "mapColor": "#FF0000",
                             "displayTooltipInTouchScreens": true
                            }
                           ],
                           "id": "overlay_83B27F5C_8EC0_D488_41D7_8381250326D8",
                           "maps": [
                            {
                             "class": "HotspotPanoramaOverlayMap",
                             "yaw": 94.58,
                             "image": {
                              "class": "ImageResource",
                              "levels": [
                               {
                                "class": "ImageResourceLevel",
                                "height": 54,
                                "width": 54,
                                "url": "media/panorama_85F6275C_8E1E_3ABA_41E1_69429A81C236_0_HS_0_0_0_map.gif"
                               }
                              ]
                             },
                             "hfov": 5.85,
                             "pitch": -14.75
                            }
                           ],
                           "rollOverDisplay": false,
                           "data": {
                            "label": "Corridor"
                           },
                           "enabledInCardboard": true,
                           "useHandCursor": true,
                           "items": [
                            {
                             "yaw": 94.58,
                             "hfov": 5.85,
                             "class": "HotspotPanoramaOverlayImage",
                             "image": {
                              "class": "ImageResource",
                              "levels": [
                               {
                                "class": "ImageResourceLevel",
                                "height": 108,
                                "width": 108,
                                "url": "media/panorama_85F6275C_8E1E_3ABA_41E1_69429A81C236_0_HS_0_0.png"
                               }
                              ]
                             },
                             "pitch": -14.75
                            }
                           ]
                          },
                          {
                           "class": "HotspotPanoramaOverlay",
                           "areas": [
                            {
                             "class": "HotspotPanoramaOverlayArea",
                             "toolTip": "Street 3",
                             "click": "this.startPanoramaWithCamera(this.panorama_ABFF1D88_A7B4_ECE2_41E3_868F408402F6, this.camera_A173C9A0_AA67_46D4_41DE_85F0E76E9FB5); this.mainPlayList.set('selectedIndex', 1)",
                             "mapColor": "#FF0000",
                             "displayTooltipInTouchScreens": true
                            }
                           ],
                           "id": "overlay_A5DF4051_AA18_0390_41DA_9AEA310FE26D",
                           "maps": [
                            {
                             "class": "HotspotPanoramaOverlayMap",
                             "yaw": -164.11,
                             "image": {
                              "class": "ImageResource",
                              "levels": [
                               {
                                "class": "ImageResourceLevel",
                                "height": 40,
                                "width": 40,
                                "url": "media/panorama_85F6275C_8E1E_3ABA_41E1_69429A81C236_0_HS_2_0_0_map.gif"
                               }
                              ]
                             },
                             "hfov": 4.38,
                             "pitch": -15.01
                            }
                           ],
                           "rollOverDisplay": false,
                           "data": {
                            "label": "Street 3"
                           },
                           "enabledInCardboard": true,
                           "useHandCursor": true,
                           "items": [
                            {
                             "yaw": -164.11,
                             "hfov": 4.38,
                             "class": "HotspotPanoramaOverlayImage",
                             "image": {
                              "class": "ImageResource",
                              "levels": [
                               {
                                "class": "ImageResourceLevel",
                                "height": 81,
                                "width": 81,
                                "url": "media/panorama_85F6275C_8E1E_3ABA_41E1_69429A81C236_0_HS_2_0.png"
                               }
                              ]
                             },
                             "pitch": -15.01
                            }
                           ]
                          },
                          {
                           "class": "HotspotPanoramaOverlay",
                           "areas": [
                            {
                             "class": "HotspotPanoramaOverlayArea",
                             "mapColor": "#FF0000",
                             "toolTip": "\u0644\u06cc\u0633\u062a \u0634\u0631\u06a9\u062a \u0647\u0627",
                             "displayTooltipInTouchScreens": true
                            }
                           ],
                           "id": "overlay_A54A4379_AA28_0591_41DA_C9CC4D5D323C",
                           "maps": [
                            {
                             "class": "HotspotPanoramaOverlayMap",
                             "yaw": 19.79,
                             "image": {
                              "class": "ImageResource",
                              "levels": [
                               {
                                "class": "ImageResourceLevel",
                                "height": 54,
                                "width": 54,
                                "url": "media/panorama_85F6275C_8E1E_3ABA_41E1_69429A81C236_0_HS_3_0_0_map.gif"
                               }
                              ]
                             },
                             "hfov": 6.05,
                             "pitch": -0.13
                            }
                           ],
                           "rollOverDisplay": false,
                           "data": {
                            "label": "\u0644\u06cc\u0633\u062a \u0634\u0631\u06a9\u062a \u0647\u0627"
                           },
                           "enabledInCardboard": true,
                           "useHandCursor": true,
                           "items": [
                            {
                             "yaw": 19.79,
                             "hfov": 6.05,
                             "class": "HotspotPanoramaOverlayImage",
                             "image": {
                              "class": "ImageResource",
                              "levels": [
                               {
                                "class": "ImageResourceLevel",
                                "height": 108,
                                "width": 108,
                                "url": "media/panorama_85F6275C_8E1E_3ABA_41E1_69429A81C236_0_HS_3_0.png"
                               }
                              ]
                             },
                             "pitch": -0.13
                            }
                           ]
                          }
                         ],
                         "sphere": {
                          "class": "ImageResource",
                          "levels": [
                           {
                            "class": "ImageResourceLevel",
                            "height": 3217,
                            "width": 6434,
                            "url": "media/panorama_85F6275C_8E1E_3ABA_41E1_69429A81C236_hq.jpeg"
                           },
                           {
                            "class": "ImageResourceLevel",
                            "height": 2001,
                            "width": 4002,
                            "url": "media/panorama_85F6275C_8E1E_3ABA_41E1_69429A81C236.jpeg"
                           }
                          ]
                         }
                        }
                       ],
                       "pitch": 0,
                       "label": "Voroudi 1",
                       "vfov": 180,
                       "hfovMax": 150,
                       "thumbnailUrl": "media/panorama_85F6275C_8E1E_3ABA_41E1_69429A81C236_t.jpg"
                      },
                      "yaw": 15.9,
                      "distance": 1
                     }
                    ],
                    "id": "panorama_8209C72B_8E1E_FA9D_41BC_550E1BB3BFEA",
                    "hfovMin": 60,
                    "partial": false,
                    "frames": [
                     {
                      "class": "SphericPanoramaFrame",
                      "thumbnailUrl": "media/panorama_8209C72B_8E1E_FA9D_41BC_550E1BB3BFEA_t.jpg",
                      "overlays": [
                       {
                        "class": "TripodCapPanoramaOverlay",
                        "id": "panorama_8209C72B_8E1E_FA9D_41BC_550E1BB3BFEA_tcap0",
                        "hfov": 66,
                        "image": {
                         "class": "ImageResource",
                         "levels": [
                          {
                           "class": "ImageResourceLevel",
                           "height": 1024,
                           "width": 1024,
                           "url": "media/panorama_85F6275C_8E1E_3ABA_41E1_69429A81C236_tcap0.png"
                          }
                         ]
                        },
                        "inertia": false,
                        "angle": 0,
                        "rotate": false
                       },
                       {
                        "class": "HotspotPanoramaOverlay",
                        "areas": [
                         {
                          "class": "HotspotPanoramaOverlayArea",
                          "toolTip": "Voroudi 1",
                          "click": "this.startPanoramaWithCamera(this.panorama_85F6275C_8E1E_3ABA_41E1_69429A81C236, this.camera_A0991990_AA67_46F4_41DA_6D56DC931F8B); this.mainPlayList.set('selectedIndex', 2)",
                          "mapColor": "#FF0000",
                          "displayTooltipInTouchScreens": true
                         }
                        ],
                        "id": "overlay_8033683B_8EC1_BC88_4191_1CCF71B7CF0C",
                        "maps": [
                         {
                          "class": "HotspotPanoramaOverlayMap",
                          "yaw": 15.9,
                          "image": {
                           "class": "ImageResource",
                           "levels": [
                            {
                             "class": "ImageResourceLevel",
                             "height": 54,
                             "width": 54,
                             "url": "media/panorama_8209C72B_8E1E_FA9D_41BC_550E1BB3BFEA_0_HS_0_0_0_map.gif"
                            }
                           ]
                          },
                          "hfov": 5.38,
                          "pitch": -27.22
                         }
                        ],
                        "rollOverDisplay": false,
                        "data": {
                         "label": "Voroudi 1"
                        },
                        "enabledInCardboard": true,
                        "useHandCursor": true,
                        "items": [
                         {
                          "yaw": 15.9,
                          "hfov": 5.38,
                          "class": "HotspotPanoramaOverlayImage",
                          "image": {
                           "class": "ImageResource",
                           "levels": [
                            {
                             "class": "ImageResourceLevel",
                             "height": 108,
                             "width": 108,
                             "url": "media/panorama_8209C72B_8E1E_FA9D_41BC_550E1BB3BFEA_0_HS_0_0.png"
                            }
                           ]
                          },
                          "pitch": -27.22
                         }
                        ]
                       },
                       {
                        "class": "HotspotPanoramaOverlay",
                        "areas": [
                         {
                          "class": "HotspotPanoramaOverlayArea",
                          "toolTip": "Lobby 2",
                          "click": "this.startPanoramaWithCamera(this.panorama_820F840F_8E1E_1E95_41B0_FDA2822ACAF2, this.camera_A0934990_AA67_46F4_419C_069A80CC10BC); this.mainPlayList.set('selectedIndex', 7)",
                          "mapColor": "#FF0000",
                          "displayTooltipInTouchScreens": true
                         }
                        ],
                        "id": "overlay_8222995A_8ED0_9FDF_41C5_82ADD206B256",
                        "maps": [
                         {
                          "class": "HotspotPanoramaOverlayMap",
                          "yaw": 93.88,
                          "image": {
                           "class": "ImageResource",
                           "levels": [
                            {
                             "class": "ImageResourceLevel",
                             "height": 81,
                             "width": 81,
                             "url": "media/panorama_8209C72B_8E1E_FA9D_41BC_550E1BB3BFEA_0_HS_1_0_0_map.gif"
                            }
                           ]
                          },
                          "hfov": 6.72,
                          "pitch": -42.25
                         }
                        ],
                        "rollOverDisplay": false,
                        "data": {
                         "label": "Lobby 2"
                        },
                        "enabledInCardboard": true,
                        "useHandCursor": true,
                        "items": [
                         {
                          "yaw": 93.88,
                          "hfov": 6.72,
                          "class": "HotspotPanoramaOverlayImage",
                          "image": {
                           "class": "ImageResource",
                           "levels": [
                            {
                             "class": "ImageResourceLevel",
                             "height": 162,
                             "width": 162,
                             "url": "media/panorama_8209C72B_8E1E_FA9D_41BC_550E1BB3BFEA_0_HS_1_0.png"
                            }
                           ]
                          },
                          "pitch": -42.25
                         }
                        ]
                       },
                       {
                        "class": "HotspotPanoramaOverlay",
                        "areas": [
                         {
                          "class": "HotspotPanoramaOverlayArea",
                          "toolTip": "B2B",
                          "click": "this.startPanoramaWithCamera(this.panorama_8518838D_8E1E_1995_41D8_7A6CDDAB2C2D, this.camera_A08EB981_AA67_46D5_41D6_A51E025EDC50); this.mainPlayList.set('selectedIndex', 4)",
                          "mapColor": "#FF0000",
                          "displayTooltipInTouchScreens": true
                         }
                        ],
                        "id": "overlay_80ADAD7B_8ED0_97DD_4193_EE7519005D96",
                        "maps": [
                         {
                          "class": "HotspotPanoramaOverlayMap",
                          "yaw": -77.81,
                          "image": {
                           "class": "ImageResource",
                           "levels": [
                            {
                             "class": "ImageResourceLevel",
                             "height": 54,
                             "width": 54,
                             "url": "media/panorama_8209C72B_8E1E_FA9D_41BC_550E1BB3BFEA_0_HS_2_0_0_map.gif"
                            }
                           ]
                          },
                          "hfov": 4.89,
                          "pitch": -36
                         }
                        ],
                        "rollOverDisplay": false,
                        "data": {
                         "label": "B2B"
                        },
                        "enabledInCardboard": true,
                        "useHandCursor": true,
                        "items": [
                         {
                          "yaw": -77.81,
                          "hfov": 4.89,
                          "class": "HotspotPanoramaOverlayImage",
                          "image": {
                           "class": "ImageResource",
                           "levels": [
                            {
                             "class": "ImageResourceLevel",
                             "height": 108,
                             "width": 108,
                             "url": "media/panorama_8209C72B_8E1E_FA9D_41BC_550E1BB3BFEA_0_HS_2_0.png"
                            }
                           ]
                          },
                          "pitch": -36
                         }
                        ]
                       },
                       {
                        "class": "HotspotPanoramaOverlay",
                        "areas": [
                         {
                          "class": "HotspotPanoramaOverlayArea",
                          "toolTip": "Pitch Deck 1",
                          "click": "this.startPanoramaWithCamera(this.panorama_821B7A7F_8E1E_2B76_41D6_0620B0AA0C97, this.camera_A0872981_AA67_46D5_41D1_823F718C5CE7); this.mainPlayList.set('selectedIndex', 5)",
                          "mapColor": "#FF0000",
                          "displayTooltipInTouchScreens": true
                         }
                        ],
                        "id": "overlay_80A2AB74_8ED1_B3EA_41BF_7469267AF4A4",
                        "maps": [
                         {
                          "class": "HotspotPanoramaOverlayMap",
                          "yaw": -174.82,
                          "image": {
                           "class": "ImageResource",
                           "levels": [
                            {
                             "class": "ImageResourceLevel",
                             "height": 54,
                             "width": 54,
                             "url": "media/panorama_8209C72B_8E1E_FA9D_41BC_550E1BB3BFEA_0_HS_3_0_0_map.gif"
                            }
                           ]
                          },
                          "hfov": 5.18,
                          "pitch": -31.02
                         }
                        ],
                        "rollOverDisplay": false,
                        "data": {
                         "label": "Pitch Deck 1"
                        },
                        "enabledInCardboard": true,
                        "useHandCursor": true,
                        "items": [
                         {
                          "yaw": -174.82,
                          "hfov": 5.18,
                          "class": "HotspotPanoramaOverlayImage",
                          "image": {
                           "class": "ImageResource",
                           "levels": [
                            {
                             "class": "ImageResourceLevel",
                             "height": 108,
                             "width": 108,
                             "url": "media/panorama_8209C72B_8E1E_FA9D_41BC_550E1BB3BFEA_0_HS_3_0.png"
                            }
                           ]
                          },
                          "pitch": -31.02
                         }
                        ]
                       },
                       {
                        "class": "HotspotPanoramaOverlay",
                        "areas": [
                         {
                          "class": "HotspotPanoramaOverlayArea",
                          "mapColor": "#FF0000",
                          "toolTip": "B2B \u0627\u062a\u0627\u0642 \u062c\u0644\u0633\u0627\u062a",
                          "displayTooltipInTouchScreens": true
                         }
                        ],
                        "id": "overlay_BE70FF5F_AA35_07CC_41E4_2D476E02CA92",
                        "maps": [
                         {
                          "class": "HotspotPanoramaOverlayMap",
                          "yaw": -20.43,
                          "image": {
                           "class": "ImageResource",
                           "levels": [
                            {
                             "class": "ImageResourceLevel",
                             "height": 54,
                             "width": 54,
                             "url": "media/panorama_8209C72B_8E1E_FA9D_41BC_550E1BB3BFEA_0_HS_4_0_0_map.gif"
                            }
                           ]
                          },
                          "hfov": 5.83,
                          "pitch": 15.45
                         }
                        ],
                        "rollOverDisplay": false,
                        "data": {
                         "label": "B2B \u0627\u062a\u0627\u0642 \u062c\u0644\u0633\u0627\u062a"
                        },
                        "enabledInCardboard": true,
                        "useHandCursor": true,
                        "items": [
                         {
                          "yaw": -20.43,
                          "hfov": 5.83,
                          "class": "HotspotPanoramaOverlayImage",
                          "image": {
                           "class": "ImageResource",
                           "levels": [
                            {
                             "class": "ImageResourceLevel",
                             "height": 108,
                             "width": 108,
                             "url": "media/panorama_8209C72B_8E1E_FA9D_41BC_550E1BB3BFEA_0_HS_4_0.png"
                            }
                           ]
                          },
                          "pitch": 15.45
                         }
                        ]
                       },
                       {
                        "class": "HotspotPanoramaOverlay",
                        "areas": [
                         {
                          "class": "HotspotPanoramaOverlayArea",
                          "mapColor": "#FF0000",
                          "toolTip": "\u0627\u062a\u0627\u0642 \u0633\u0631\u0645\u0627\u06cc\u0647 \u06af\u0630\u0644\u0631\u06cc",
                          "displayTooltipInTouchScreens": true
                         }
                        ],
                        "id": "overlay_A69D6CA0_AA3D_3265_4176_07E0E340AF64",
                        "maps": [
                         {
                          "class": "HotspotPanoramaOverlayMap",
                          "yaw": -157.29,
                          "image": {
                           "class": "ImageResource",
                           "levels": [
                            {
                             "class": "ImageResourceLevel",
                             "height": 54,
                             "width": 54,
                             "url": "media/panorama_8209C72B_8E1E_FA9D_41BC_550E1BB3BFEA_0_HS_5_0_0_map.gif"
                            }
                           ]
                          },
                          "hfov": 6.04,
                          "pitch": 3.53
                         }
                        ],
                        "rollOverDisplay": false,
                        "data": {
                         "label": "\u0627\u062a\u0627\u0642 \u0633\u0631\u0645\u0627\u06cc\u0647 \u06af\u0630\u0644\u0631\u06cc"
                        },
                        "enabledInCardboard": true,
                        "useHandCursor": true,
                        "items": [
                         {
                          "yaw": -157.29,
                          "hfov": 6.04,
                          "class": "HotspotPanoramaOverlayImage",
                          "image": {
                           "class": "ImageResource",
                           "levels": [
                            {
                             "class": "ImageResourceLevel",
                             "height": 108,
                             "width": 108,
                             "url": "media/panorama_8209C72B_8E1E_FA9D_41BC_550E1BB3BFEA_0_HS_5_0.png"
                            }
                           ]
                          },
                          "pitch": 3.53
                         }
                        ]
                       }
                      ],
                      "sphere": {
                       "class": "ImageResource",
                       "levels": [
                        {
                         "class": "ImageResourceLevel",
                         "height": 3217,
                         "width": 6434,
                         "url": "media/panorama_8209C72B_8E1E_FA9D_41BC_550E1BB3BFEA_hq.jpeg"
                        },
                        {
                         "class": "ImageResourceLevel",
                         "height": 2001,
                         "width": 4002,
                         "url": "media/panorama_8209C72B_8E1E_FA9D_41BC_550E1BB3BFEA.jpeg"
                        }
                       ]
                      }
                     }
                    ],
                    "mapLocations": [
                     {
                      "class": "PanoramaMapLocation",
                      "x": 779.76,
                      "y": 343.23,
                      "angle": 168.48,
                      "map": "this.map_B01EDCA9_A3BF_F262_41E1_9F03BF9BE410"
                     }
                    ],
                    "pitch": 0,
                    "label": "Corridor",
                    "vfov": 180,
                    "hfovMax": 120,
                    "thumbnailUrl": "media/panorama_8209C72B_8E1E_FA9D_41BC_550E1BB3BFEA_t.jpg"
                   },
                   "yaw": -139.16,
                   "distance": 1
                  }
                 ],
                 "id": "panorama_820F840F_8E1E_1E95_41B0_FDA2822ACAF2",
                 "hfovMin": 60,
                 "partial": false,
                 "frames": [
                  {
                   "class": "SphericPanoramaFrame",
                   "thumbnailUrl": "media/panorama_820F840F_8E1E_1E95_41B0_FDA2822ACAF2_t.jpg",
                   "overlays": [
                    {
                     "class": "TripodCapPanoramaOverlay",
                     "id": "panorama_820F840F_8E1E_1E95_41B0_FDA2822ACAF2_tcap0",
                     "hfov": 68.4,
                     "image": {
                      "class": "ImageResource",
                      "levels": [
                       {
                        "class": "ImageResourceLevel",
                        "height": 1024,
                        "width": 1024,
                        "url": "media/panorama_85F6275C_8E1E_3ABA_41E1_69429A81C236_tcap0.png"
                       }
                      ]
                     },
                     "inertia": false,
                     "angle": 0,
                     "rotate": false
                    },
                    {
                     "class": "HotspotPanoramaOverlay",
                     "areas": [
                      {
                       "class": "HotspotPanoramaOverlayArea",
                       "toolTip": "Lobby 1",
                       "click": "this.startPanoramaWithCamera(this.panorama_85E5DD92_8E1E_E98E_41C7_5D1CF2BD082D, this.camera_A66A0A30_AA67_5A33_4166_6A6ED4791E80); this.mainPlayList.set('selectedIndex', 8)",
                       "mapColor": "#FF0000",
                       "displayTooltipInTouchScreens": true
                      }
                     ],
                     "id": "overlay_9F1B8381_8ED0_932D_41CC_63AA500C48CE",
                     "maps": [
                      {
                       "class": "HotspotPanoramaOverlayMap",
                       "yaw": 31.18,
                       "image": {
                        "class": "ImageResource",
                        "levels": [
                         {
                          "class": "ImageResourceLevel",
                          "height": 54,
                          "width": 54,
                          "url": "media/panorama_820F840F_8E1E_1E95_41B0_FDA2822ACAF2_0_HS_1_0_0_map.gif"
                         }
                        ]
                       },
                       "hfov": 4.84,
                       "pitch": -36.87
                      }
                     ],
                     "rollOverDisplay": false,
                     "data": {
                      "label": "Lobby 1"
                     },
                     "enabledInCardboard": true,
                     "useHandCursor": true,
                     "items": [
                      {
                       "yaw": 31.18,
                       "hfov": 4.84,
                       "class": "HotspotPanoramaOverlayImage",
                       "image": {
                        "class": "ImageResource",
                        "levels": [
                         {
                          "class": "ImageResourceLevel",
                          "height": 108,
                          "width": 108,
                          "url": "media/panorama_820F840F_8E1E_1E95_41B0_FDA2822ACAF2_0_HS_1_0.png"
                         }
                        ]
                       },
                       "pitch": -36.87
                      }
                     ]
                    },
                    {
                     "class": "HotspotPanoramaOverlay",
                     "areas": [
                      {
                       "class": "HotspotPanoramaOverlayArea",
                       "toolTip": "Corridor",
                       "click": "this.startPanoramaWithCamera(this.panorama_8209C72B_8E1E_FA9D_41BC_550E1BB3BFEA, this.camera_A67D5A30_AA67_5A33_41B6_FD861965003B); this.mainPlayList.set('selectedIndex', 3)",
                       "mapColor": "#FF0000",
                       "displayTooltipInTouchScreens": true
                      }
                     ],
                     "id": "overlay_9F00FB4E_8F17_B136_41C0_E259438C294C",
                     "maps": [
                      {
                       "class": "HotspotPanoramaOverlayMap",
                       "yaw": -139.16,
                       "image": {
                        "class": "ImageResource",
                        "levels": [
                         {
                          "class": "ImageResourceLevel",
                          "height": 81,
                          "width": 81,
                          "url": "media/panorama_820F840F_8E1E_1E95_41B0_FDA2822ACAF2_0_HS_2_0_0_map.gif"
                         }
                        ]
                       },
                       "hfov": 7.22,
                       "pitch": -37.28
                      }
                     ],
                     "rollOverDisplay": false,
                     "data": {
                      "label": "Corridor"
                     },
                     "enabledInCardboard": true,
                     "useHandCursor": true,
                     "items": [
                      {
                       "yaw": -139.16,
                       "hfov": 7.22,
                       "class": "HotspotPanoramaOverlayImage",
                       "image": {
                        "class": "ImageResource",
                        "levels": [
                         {
                          "class": "ImageResourceLevel",
                          "height": 162,
                          "width": 162,
                          "url": "media/panorama_820F840F_8E1E_1E95_41B0_FDA2822ACAF2_0_HS_2_0.png"
                         }
                        ]
                       },
                       "pitch": -37.28
                      }
                     ]
                    }
                   ],
                   "sphere": {
                    "class": "ImageResource",
                    "levels": [
                     {
                      "class": "ImageResourceLevel",
                      "height": 3217,
                      "width": 6434,
                      "url": "media/panorama_820F840F_8E1E_1E95_41B0_FDA2822ACAF2_hq.jpeg"
                     },
                     {
                      "class": "ImageResourceLevel",
                      "height": 2001,
                      "width": 4002,
                      "url": "media/panorama_820F840F_8E1E_1E95_41B0_FDA2822ACAF2.jpeg"
                     }
                    ]
                   }
                  }
                 ],
                 "mapLocations": [
                  {
                   "class": "PanoramaMapLocation",
                   "x": 663.76,
                   "y": 372.84,
                   "angle": 230.87,
                   "map": "this.map_B01EDCA9_A3BF_F262_41E1_9F03BF9BE410"
                  }
                 ],
                 "pitch": 0,
                 "label": "Lobby 2",
                 "vfov": 180,
                 "hfovMax": 120,
                 "thumbnailUrl": "media/panorama_820F840F_8E1E_1E95_41B0_FDA2822ACAF2_t.jpg"
                },
                "yaw": -137.88,
                "distance": 1
               },
               {
                "class": "AdjacentPanorama",
                "backwardYaw": -30.09,
                "panorama": "this.panorama_ABF50718_A7B4_DDE2_41CA_092B9A9CD5B6",
                "yaw": 16.8,
                "distance": 1
               }
              ],
              "id": "panorama_85E5DD92_8E1E_E98E_41C7_5D1CF2BD082D",
              "hfovMin": 60,
              "partial": false,
              "frames": [
               {
                "class": "SphericPanoramaFrame",
                "thumbnailUrl": "media/panorama_85E5DD92_8E1E_E98E_41C7_5D1CF2BD082D_t.jpg",
                "overlays": [
                 {
                  "class": "TripodCapPanoramaOverlay",
                  "id": "panorama_85E5DD92_8E1E_E98E_41C7_5D1CF2BD082D_tcap0",
                  "hfov": 68.4,
                  "image": {
                   "class": "ImageResource",
                   "levels": [
                    {
                     "class": "ImageResourceLevel",
                     "height": 1024,
                     "width": 1024,
                     "url": "media/panorama_85F6275C_8E1E_3ABA_41E1_69429A81C236_tcap0.png"
                    }
                   ]
                  },
                  "inertia": false,
                  "angle": 0,
                  "rotate": false
                 },
                 {
                  "class": "HotspotPanoramaOverlay",
                  "areas": [
                   {
                    "class": "HotspotPanoramaOverlayArea",
                    "toolTip": "Lobby 2",
                    "click": "this.startPanoramaWithCamera(this.panorama_820F840F_8E1E_1E95_41B0_FDA2822ACAF2, this.camera_A1B23A00_AA67_45D3_41E3_3697C945D774); this.mainPlayList.set('selectedIndex', 7)",
                    "mapColor": "#FF0000",
                    "displayTooltipInTouchScreens": true
                   }
                  ],
                  "id": "overlay_9E58CD4A_8ED0_973E_4196_E251342C9436",
                  "maps": [
                   {
                    "class": "HotspotPanoramaOverlayMap",
                    "yaw": -137.88,
                    "image": {
                     "class": "ImageResource",
                     "levels": [
                      {
                       "class": "ImageResourceLevel",
                       "height": 108,
                       "width": 108,
                       "url": "media/panorama_85E5DD92_8E1E_E98E_41C7_5D1CF2BD082D_0_HS_0_0_0_map.gif"
                      }
                     ]
                    },
                    "hfov": 8.92,
                    "pitch": -42.52
                   }
                  ],
                  "rollOverDisplay": false,
                  "data": {
                   "label": "Lobby 2"
                  },
                  "enabledInCardboard": true,
                  "useHandCursor": true,
                  "items": [
                   {
                    "yaw": -137.88,
                    "hfov": 8.92,
                    "class": "HotspotPanoramaOverlayImage",
                    "image": {
                     "class": "ImageResource",
                     "levels": [
                      {
                       "class": "ImageResourceLevel",
                       "height": 216,
                       "width": 216,
                       "url": "media/panorama_85E5DD92_8E1E_E98E_41C7_5D1CF2BD082D_0_HS_0_0.png"
                      }
                     ]
                    },
                    "pitch": -42.52
                   }
                  ]
                 },
                 {
                  "class": "HotspotPanoramaOverlay",
                  "areas": [
                   {
                    "class": "HotspotPanoramaOverlayArea",
                    "toolTip": "Cafe 1",
                    "click": "this.startPanoramaWithCamera(this.panorama_87FCBA2B_8E1E_EA9E_41D6_D28C628A83EC, this.camera_A1A179F0_AA67_4633_41C8_A1F0A3F0DB6E); this.mainPlayList.set('selectedIndex', 9)",
                    "mapColor": "#FF0000",
                    "displayTooltipInTouchScreens": true
                   }
                  ],
                  "id": "overlay_9EB4E2AE_8ED0_8D76_41A6_E3F19544B308",
                  "maps": [
                   {
                    "class": "HotspotPanoramaOverlayMap",
                    "yaw": -30.29,
                    "image": {
                     "class": "ImageResource",
                     "levels": [
                      {
                       "class": "ImageResourceLevel",
                       "height": 108,
                       "width": 108,
                       "url": "media/panorama_85E5DD92_8E1E_E98E_41C7_5D1CF2BD082D_0_HS_1_0_0_map.gif"
                      }
                     ]
                    },
                    "hfov": 10.05,
                    "pitch": -33.81
                   }
                  ],
                  "rollOverDisplay": false,
                  "data": {
                   "label": "Cafe 1"
                  },
                  "enabledInCardboard": true,
                  "useHandCursor": true,
                  "items": [
                   {
                    "yaw": -30.29,
                    "hfov": 10.05,
                    "class": "HotspotPanoramaOverlayImage",
                    "image": {
                     "class": "ImageResource",
                     "levels": [
                      {
                       "class": "ImageResourceLevel",
                       "height": 216,
                       "width": 216,
                       "url": "media/panorama_85E5DD92_8E1E_E98E_41C7_5D1CF2BD082D_0_HS_1_0.png"
                      }
                     ]
                    },
                    "pitch": -33.81
                   }
                  ]
                 },
                 {
                  "class": "HotspotPanoramaOverlay",
                  "areas": [
                   {
                    "class": "HotspotPanoramaOverlayArea",
                    "toolTip": "Voroudi 2",
                    "click": "this.startPanoramaWithCamera(this.panorama_ABF50718_A7B4_DDE2_41CA_092B9A9CD5B6, this.camera_A1857A10_AA67_45F3_41C1_BB0B67D4387F); this.mainPlayList.set('selectedIndex', 11)",
                    "mapColor": "#FF0000",
                    "displayTooltipInTouchScreens": true
                   }
                  ],
                  "id": "overlay_9C845D1D_8ED3_9755_41B2_D0029269AE07",
                  "maps": [
                   {
                    "class": "HotspotPanoramaOverlayMap",
                    "yaw": 16.8,
                    "image": {
                     "class": "ImageResource",
                     "levels": [
                      {
                       "class": "ImageResourceLevel",
                       "height": 108,
                       "width": 108,
                       "url": "media/panorama_85E5DD92_8E1E_E98E_41C7_5D1CF2BD082D_0_HS_2_0_0_map.gif"
                      }
                     ]
                    },
                    "hfov": 12.07,
                    "pitch": -3.51
                   }
                  ],
                  "rollOverDisplay": false,
                  "data": {
                   "label": "Voroudi 2"
                  },
                  "enabledInCardboard": true,
                  "useHandCursor": true,
                  "items": [
                   {
                    "yaw": 16.8,
                    "hfov": 12.07,
                    "class": "HotspotPanoramaOverlayImage",
                    "image": {
                     "class": "ImageResource",
                     "levels": [
                      {
                       "class": "ImageResourceLevel",
                       "height": 216,
                       "width": 216,
                       "url": "media/panorama_85E5DD92_8E1E_E98E_41C7_5D1CF2BD082D_0_HS_2_0.png"
                      }
                     ]
                    },
                    "pitch": -3.51
                   }
                  ]
                 },
                 {
                  "class": "HotspotPanoramaOverlay",
                  "areas": [
                   {
                    "class": "HotspotPanoramaOverlayArea",
                    "mapColor": "#FF0000",
                    "toolTip": "\u0641\u0636\u0627\u06cc \u06a9\u0627\u0631\u06cc \u0627\u0634\u062a\u0631\u0627\u06a9\u06cc",
                    "displayTooltipInTouchScreens": true
                   }
                  ],
                  "id": "overlay_A7E7B83A_AA3F_7265_41D9_CC67C609D37E",
                  "maps": [
                   {
                    "class": "HotspotPanoramaOverlayMap",
                    "yaw": -54.07,
                    "image": {
                     "class": "ImageResource",
                     "levels": [
                      {
                       "class": "ImageResourceLevel",
                       "height": 40,
                       "width": 40,
                       "url": "media/panorama_85E5DD92_8E1E_E98E_41C7_5D1CF2BD082D_0_HS_3_0_0_map.gif"
                      }
                     ]
                    },
                    "hfov": 4.45,
                    "pitch": 11.25
                   }
                  ],
                  "rollOverDisplay": false,
                  "data": {
                   "label": "\u0641\u0636\u0627\u06cc \u06a9\u0627\u0631\u06cc \u0627\u0634\u062a\u0631\u0627\u06a9\u06cc"
                  },
                  "enabledInCardboard": true,
                  "useHandCursor": true,
                  "items": [
                   {
                    "yaw": -54.07,
                    "hfov": 4.45,
                    "class": "HotspotPanoramaOverlayImage",
                    "image": {
                     "class": "ImageResource",
                     "levels": [
                      {
                       "class": "ImageResourceLevel",
                       "height": 81,
                       "width": 81,
                       "url": "media/panorama_85E5DD92_8E1E_E98E_41C7_5D1CF2BD082D_0_HS_3_0.png"
                      }
                     ]
                    },
                    "pitch": 11.25
                   }
                  ]
                 }
                ],
                "sphere": {
                 "class": "ImageResource",
                 "levels": [
                  {
                   "class": "ImageResourceLevel",
                   "height": 3217,
                   "width": 6434,
                   "url": "media/panorama_85E5DD92_8E1E_E98E_41C7_5D1CF2BD082D_hq.jpeg"
                  },
                  {
                   "class": "ImageResourceLevel",
                   "height": 2001,
                   "width": 4002,
                   "url": "media/panorama_85E5DD92_8E1E_E98E_41C7_5D1CF2BD082D.jpeg"
                  }
                 ]
                }
               }
              ],
              "mapLocations": [
               {
                "class": "PanoramaMapLocation",
                "x": 424.05,
                "y": 336.67,
                "angle": -135.89,
                "map": "this.map_B01EDCA9_A3BF_F262_41E1_9F03BF9BE410"
               }
              ],
              "pitch": 0,
              "label": "Lobby 1",
              "vfov": 180,
              "hfovMax": 120,
              "thumbnailUrl": "media/panorama_85E5DD92_8E1E_E98E_41C7_5D1CF2BD082D_t.jpg"
             },
             "yaw": -30.09,
             "distance": 1
            },
            {
             "class": "AdjacentPanorama",
             "backwardYaw": -114.95,
             "panorama": "this.panorama_AB9AF827_A7B4_B42E_41A8_F48C4A30E9AF",
             "yaw": -87.96,
             "distance": 1
            }
           ],
           "id": "panorama_ABF50718_A7B4_DDE2_41CA_092B9A9CD5B6",
           "hfovMin": 60,
           "partial": false,
           "frames": [
            {
             "class": "SphericPanoramaFrame",
             "thumbnailUrl": "media/panorama_ABF50718_A7B4_DDE2_41CA_092B9A9CD5B6_t.jpg",
             "overlays": [
              {
               "class": "HotspotPanoramaOverlay",
               "areas": [
                {
                 "class": "HotspotPanoramaOverlayArea",
                 "toolTip": "Lobby 1",
                 "click": "this.startPanoramaWithCamera(this.panorama_85E5DD92_8E1E_E98E_41C7_5D1CF2BD082D, this.camera_A1CD49E0_AA67_4653_41CF_8993460F8BB1); this.mainPlayList.set('selectedIndex', 8)",
                 "mapColor": "#FF0000",
                 "displayTooltipInTouchScreens": true
                }
               ],
               "id": "overlay_A872690D_A7D9_D1E1_41E4_51DED2BD4AD3",
               "maps": [
                {
                 "class": "HotspotPanoramaOverlayMap",
                 "yaw": -30.09,
                 "image": {
                  "class": "ImageResource",
                  "levels": [
                   {
                    "class": "ImageResourceLevel",
                    "height": 54,
                    "width": 54,
                    "url": "media/panorama_ABF50718_A7B4_DDE2_41CA_092B9A9CD5B6_0_HS_0_0_0_map.gif"
                   }
                  ]
                 },
                 "hfov": 5.89,
                 "pitch": 13.16
                }
               ],
               "rollOverDisplay": false,
               "data": {
                "label": "Lobby 1"
               },
               "enabledInCardboard": true,
               "useHandCursor": true,
               "items": [
                {
                 "yaw": -30.09,
                 "hfov": 5.89,
                 "class": "HotspotPanoramaOverlayImage",
                 "image": {
                  "class": "ImageResource",
                  "levels": [
                   {
                    "class": "ImageResourceLevel",
                    "height": 108,
                    "width": 108,
                    "url": "media/panorama_ABF50718_A7B4_DDE2_41CA_092B9A9CD5B6_0_HS_0_0.png"
                   }
                  ]
                 },
                 "pitch": 13.16
                }
               ]
              },
              {
               "class": "TripodCapPanoramaOverlay",
               "id": "panorama_ABF50718_A7B4_DDE2_41CA_092B9A9CD5B6_tcap0",
               "hfov": 68.4,
               "image": {
                "class": "ImageResource",
                "levels": [
                 {
                  "class": "ImageResourceLevel",
                  "height": 1024,
                  "width": 1024,
                  "url": "media/panorama_85F6275C_8E1E_3ABA_41E1_69429A81C236_tcap0.png"
                 }
                ]
               },
               "inertia": false,
               "angle": 0,
               "rotate": false
              },
              {
               "class": "HotspotPanoramaOverlay",
               "areas": [
                {
                 "class": "HotspotPanoramaOverlayArea",
                 "toolTip": "Street 1",
                 "click": "this.startPanoramaWithCamera(this.panorama_AB9AF827_A7B4_B42E_41A8_F48C4A30E9AF, this.camera_A1D089E0_AA67_4653_41DA_253DEDD37573); this.mainPlayList.set('selectedIndex', 12)",
                 "mapColor": "#FF0000",
                 "displayTooltipInTouchScreens": true
                }
               ],
               "id": "overlay_BA8275C6_AA28_0CF3_41D3_83F6E7CD1B90",
               "maps": [
                {
                 "class": "HotspotPanoramaOverlayMap",
                 "yaw": -87.96,
                 "image": {
                  "class": "ImageResource",
                  "levels": [
                   {
                    "class": "ImageResourceLevel",
                    "height": 40,
                    "width": 40,
                    "url": "media/panorama_ABF50718_A7B4_DDE2_41CA_092B9A9CD5B6_0_HS_1_0_0_map.gif"
                   }
                  ]
                 },
                 "hfov": 4.49,
                 "pitch": -8.6
                }
               ],
               "rollOverDisplay": false,
               "data": {
                "label": "Street 1"
               },
               "enabledInCardboard": true,
               "useHandCursor": true,
               "items": [
                {
                 "yaw": -87.96,
                 "hfov": 4.49,
                 "class": "HotspotPanoramaOverlayImage",
                 "image": {
                  "class": "ImageResource",
                  "levels": [
                   {
                    "class": "ImageResourceLevel",
                    "height": 81,
                    "width": 81,
                    "url": "media/panorama_ABF50718_A7B4_DDE2_41CA_092B9A9CD5B6_0_HS_1_0.png"
                   }
                  ]
                 },
                 "pitch": -8.6
                }
               ]
              }
             ],
             "sphere": {
              "class": "ImageResource",
              "levels": [
               {
                "class": "ImageResourceLevel",
                "height": 3217,
                "width": 6434,
                "url": "media/panorama_ABF50718_A7B4_DDE2_41CA_092B9A9CD5B6_hq.jpeg"
               },
               {
                "class": "ImageResourceLevel",
                "height": 2001,
                "width": 4002,
                "url": "media/panorama_ABF50718_A7B4_DDE2_41CA_092B9A9CD5B6.jpeg"
               }
              ]
             }
            }
           ],
           "pitch": 0,
           "label": "Voroudi 2",
           "vfov": 180,
           "hfovMax": 120,
           "thumbnailUrl": "media/panorama_ABF50718_A7B4_DDE2_41CA_092B9A9CD5B6_t.jpg"
          },
          "yaw": -114.95,
          "distance": 1
         }
        ],
        "id": "panorama_AB9AF827_A7B4_B42E_41A8_F48C4A30E9AF",
        "hfovMin": 60,
        "partial": false,
        "frames": [
         {
          "class": "SphericPanoramaFrame",
          "thumbnailUrl": "media/panorama_AB9AF827_A7B4_B42E_41A8_F48C4A30E9AF_t.jpg",
          "overlays": [
           {
            "class": "TripodCapPanoramaOverlay",
            "id": "panorama_AB9AF827_A7B4_B42E_41A8_F48C4A30E9AF_tcap0",
            "hfov": 68.4,
            "image": {
             "class": "ImageResource",
             "levels": [
              {
               "class": "ImageResourceLevel",
               "height": 1024,
               "width": 1024,
               "url": "media/panorama_85F6275C_8E1E_3ABA_41E1_69429A81C236_tcap0.png"
              }
             ]
            },
            "inertia": false,
            "angle": 0,
            "rotate": false
           },
           {
            "class": "HotspotPanoramaOverlay",
            "areas": [
             {
              "class": "HotspotPanoramaOverlayArea",
              "toolTip": "Voroudi 2",
              "click": "this.startPanoramaWithCamera(this.panorama_ABF50718_A7B4_DDE2_41CA_092B9A9CD5B6, this.camera_A1991A20_AA67_45D3_41D1_EA37119A85E6); this.mainPlayList.set('selectedIndex', 11)",
              "mapColor": "#FF0000",
              "displayTooltipInTouchScreens": true
             }
            ],
            "id": "overlay_BF088F07_AA3D_073C_41E0_3A112EA68C2E",
            "maps": [
             {
              "class": "HotspotPanoramaOverlayMap",
              "yaw": -114.95,
              "image": {
               "class": "ImageResource",
               "levels": [
                {
                 "class": "ImageResourceLevel",
                 "height": 32,
                 "width": 31,
                 "url": "media/panorama_AB9AF827_A7B4_B42E_41A8_F48C4A30E9AF_0_HS_1_0_0_map.gif"
                }
               ]
              },
              "hfov": 3.56,
              "pitch": -4.98
             }
            ],
            "rollOverDisplay": false,
            "data": {
             "label": "Voroudi 2"
            },
            "enabledInCardboard": true,
            "useHandCursor": true,
            "items": [
             {
              "yaw": -114.95,
              "hfov": 3.56,
              "class": "HotspotPanoramaOverlayImage",
              "image": {
               "class": "ImageResource",
               "levels": [
                {
                 "class": "ImageResourceLevel",
                 "height": 64,
                 "width": 63,
                 "url": "media/panorama_AB9AF827_A7B4_B42E_41A8_F48C4A30E9AF_0_HS_1_0.png"
                }
               ]
              },
              "pitch": -4.98
             }
            ]
           },
           {
            "class": "HotspotPanoramaOverlay",
            "areas": [
             {
              "class": "HotspotPanoramaOverlayArea",
              "toolTip": "Street 3",
              "click": "this.startPanoramaWithCamera(this.panorama_ABFF1D88_A7B4_ECE2_41E3_868F408402F6, this.camera_A197CA10_AA67_45F3_41D1_E87240A0C4BE); this.mainPlayList.set('selectedIndex', 1)",
              "mapColor": "#FF0000",
              "displayTooltipInTouchScreens": true
             }
            ],
            "id": "overlay_BED529A7_AA37_0B7D_41D7_D89857D71F27",
            "maps": [
             {
              "class": "HotspotPanoramaOverlayMap",
              "yaw": -178.52,
              "image": {
               "class": "ImageResource",
               "levels": [
                {
                 "class": "ImageResourceLevel",
                 "height": 27,
                 "width": 27,
                 "url": "media/panorama_AB9AF827_A7B4_B42E_41A8_F48C4A30E9AF_0_HS_2_0_0_map.gif"
                }
               ]
              },
              "hfov": 3.02,
              "pitch": -4.11
             }
            ],
            "rollOverDisplay": false,
            "data": {
             "label": "Street 3"
            },
            "enabledInCardboard": true,
            "useHandCursor": true,
            "items": [
             {
              "yaw": -178.52,
              "hfov": 3.02,
              "class": "HotspotPanoramaOverlayImage",
              "image": {
               "class": "ImageResource",
               "levels": [
                {
                 "class": "ImageResourceLevel",
                 "height": 54,
                 "width": 54,
                 "url": "media/panorama_AB9AF827_A7B4_B42E_41A8_F48C4A30E9AF_0_HS_2_0.png"
                }
               ]
              },
              "pitch": -4.11
             }
            ]
           }
          ],
          "sphere": {
           "class": "ImageResource",
           "levels": [
            {
             "class": "ImageResourceLevel",
             "height": 3217,
             "width": 6434,
             "url": "media/panorama_AB9AF827_A7B4_B42E_41A8_F48C4A30E9AF_hq.jpeg"
            },
            {
             "class": "ImageResourceLevel",
             "height": 2001,
             "width": 4002,
             "url": "media/panorama_AB9AF827_A7B4_B42E_41A8_F48C4A30E9AF.jpeg"
            }
           ]
          }
         }
        ],
        "pitch": 0,
        "label": "Street 1",
        "vfov": 180,
        "hfovMax": 120,
        "thumbnailUrl": "media/panorama_AB9AF827_A7B4_B42E_41A8_F48C4A30E9AF_t.jpg"
       },
       "yaw": -109.15,
       "distance": 1
      },
      {
       "class": "AdjacentPanorama",
       "backwardYaw": -164.11,
       "panorama": "this.panorama_85F6275C_8E1E_3ABA_41E1_69429A81C236",
       "yaw": -169.41,
       "distance": 1
      }
     ],
     "id": "panorama_ABFF1D88_A7B4_ECE2_41E3_868F408402F6",
     "hfovMin": 30,
     "partial": false,
     "frames": [
      {
       "class": "SphericPanoramaFrame",
       "thumbnailUrl": "media/panorama_ABFF1D88_A7B4_ECE2_41E3_868F408402F6_t.jpg",
       "overlays": [
        {
         "class": "TripodCapPanoramaOverlay",
         "id": "panorama_ABFF1D88_A7B4_ECE2_41E3_868F408402F6_tcap0",
         "hfov": 66,
         "image": {
          "class": "ImageResource",
          "levels": [
           {
            "class": "ImageResourceLevel",
            "height": 1024,
            "width": 1024,
            "url": "media/panorama_ABFF1D88_A7B4_ECE2_41E3_868F408402F6_tcap0.png"
           }
          ]
         },
         "inertia": false,
         "angle": 0,
         "rotate": false
        },
        {
         "class": "HotspotPanoramaOverlay",
         "areas": [
          {
           "class": "HotspotPanoramaOverlayArea",
           "toolTip": "Street 2",
           "click": "this.startPanoramaWithCamera(this.panorama_AB84B3E7_A7B4_F42E_41CD_7A5217583479, this.camera_A12FD9B0_AA67_4633_41DE_7790EFC2893D); this.mainPlayList.set('selectedIndex', 0)",
           "mapColor": "#FF0000",
           "displayTooltipInTouchScreens": true
          }
         ],
         "id": "overlay_A71C5D1E_AA18_7D93_41E3_95144E649E4C",
         "maps": [
          {
           "class": "HotspotPanoramaOverlayMap",
           "yaw": 39.67,
           "image": {
            "class": "ImageResource",
            "levels": [
             {
              "class": "ImageResourceLevel",
              "height": 54,
              "width": 54,
              "url": "media/panorama_ABFF1D88_A7B4_ECE2_41E3_868F408402F6_0_HS_2_0_0_map.gif"
             }
            ]
           },
           "hfov": 6,
           "pitch": -7.13
          }
         ],
         "rollOverDisplay": false,
         "data": {
          "label": "Street 2"
         },
         "enabledInCardboard": true,
         "useHandCursor": true,
         "items": [
          {
           "yaw": 39.67,
           "hfov": 6,
           "class": "HotspotPanoramaOverlayImage",
           "image": {
            "class": "ImageResource",
            "levels": [
             {
              "class": "ImageResourceLevel",
              "height": 108,
              "width": 108,
              "url": "media/panorama_ABFF1D88_A7B4_ECE2_41E3_868F408402F6_0_HS_2_0.png"
             }
            ]
           },
           "pitch": -7.13
          }
         ]
        },
        {
         "class": "HotspotPanoramaOverlay",
         "areas": [
          {
           "class": "HotspotPanoramaOverlayArea",
           "toolTip": "Voroudi 1",
           "click": "this.startPanoramaWithCamera(this.panorama_85F6275C_8E1E_3ABA_41E1_69429A81C236, this.camera_A10359C0_AA67_4653_41E3_DA2EC13E00B0); this.mainPlayList.set('selectedIndex', 2)",
           "mapColor": "#FF0000",
           "displayTooltipInTouchScreens": true
          }
         ],
         "id": "overlay_A4245659_AA18_0F91_41C6_196B47B4B092",
         "maps": [
          {
           "class": "HotspotPanoramaOverlayMap",
           "yaw": -169.41,
           "image": {
            "class": "ImageResource",
            "levels": [
             {
              "class": "ImageResourceLevel",
              "height": 54,
              "width": 54,
              "url": "media/panorama_ABFF1D88_A7B4_ECE2_41E3_868F408402F6_0_HS_3_0_0_map.gif"
             }
            ]
           },
           "hfov": 6.02,
           "pitch": -5.77
          }
         ],
         "rollOverDisplay": false,
         "data": {
          "label": "Voroudi 1"
         },
         "enabledInCardboard": true,
         "useHandCursor": true,
         "items": [
          {
           "yaw": -169.41,
           "hfov": 6.02,
           "class": "HotspotPanoramaOverlayImage",
           "image": {
            "class": "ImageResource",
            "levels": [
             {
              "class": "ImageResourceLevel",
              "height": 108,
              "width": 108,
              "url": "media/panorama_ABFF1D88_A7B4_ECE2_41E3_868F408402F6_0_HS_3_0.png"
             }
            ]
           },
           "pitch": -5.77
          }
         ]
        },
        {
         "class": "HotspotPanoramaOverlay",
         "areas": [
          {
           "class": "HotspotPanoramaOverlayArea",
           "toolTip": "\u0627\u0639\u0636\u0627",
           "click": "this.showPopupMedia(this.window_BAFA255D_AA35_7BCC_41DC_02D1D10694B9, this.album_A787B16C_AA35_FBCC_41DF_338CF7A43E18, this.playList_A67D9951_AA67_4675_41DF_CA666362D6B2, '90%', '90%', false, false); this.playList_A67D9951_AA67_4675_41DF_CA666362D6B2.set('selectedIndex', 0); ",
           "mapColor": "#FF0000",
           "displayTooltipInTouchScreens": true
          }
         ],
         "id": "overlay_A4DC1DE0_AA33_0AF4_41CA_CF1D45F52386",
         "maps": [
          {
           "class": "HotspotPanoramaOverlayMap",
           "yaw": -145.02,
           "image": {
            "class": "ImageResource",
            "levels": [
             {
              "class": "ImageResourceLevel",
              "height": 54,
              "width": 54,
              "url": "media/panorama_ABFF1D88_A7B4_ECE2_41E3_868F408402F6_0_HS_4_0_0_map.gif"
             }
            ]
           },
           "hfov": 5.11,
           "pitch": 32.28
          }
         ],
         "rollOverDisplay": false,
         "data": {
          "label": "\u0627\u0639\u0636\u0627"
         },
         "useHandCursor": true,
         "items": [
          {
           "yaw": -145.02,
           "hfov": 5.11,
           "class": "HotspotPanoramaOverlayImage",
           "image": {
            "class": "ImageResource",
            "levels": [
             {
              "class": "ImageResourceLevel",
              "height": 108,
              "width": 108,
              "url": "media/panorama_ABFF1D88_A7B4_ECE2_41E3_868F408402F6_0_HS_4_0.png"
             }
            ]
           },
           "pitch": 32.28
          }
         ]
        },
        {
         "class": "HotspotPanoramaOverlay",
         "areas": [
          {
           "class": "HotspotPanoramaOverlayArea",
           "toolTip": "Street 1",
           "click": "this.startPanoramaWithCamera(this.panorama_AB9AF827_A7B4_B42E_41A8_F48C4A30E9AF, this.camera_A132E9B0_AA67_4633_41C4_0EB5E3E57C22); this.mainPlayList.set('selectedIndex', 12)",
           "mapColor": "#FF0000",
           "displayTooltipInTouchScreens": true
          }
         ],
         "id": "overlay_BAEC18F8_AA35_0AD3_41DD_171A72BB2DDE",
         "maps": [
          {
           "class": "HotspotPanoramaOverlayMap",
           "yaw": -109.15,
           "image": {
            "class": "ImageResource",
            "levels": [
             {
              "class": "ImageResourceLevel",
              "height": 27,
              "width": 27,
              "url": "media/panorama_ABFF1D88_A7B4_ECE2_41E3_868F408402F6_0_HS_5_0_0_map.gif"
             }
            ]
           },
           "hfov": 3.01,
           "pitch": -5.59
          }
         ],
         "rollOverDisplay": false,
         "data": {
          "label": "Street 1"
         },
         "enabledInCardboard": true,
         "useHandCursor": true,
         "items": [
          {
           "yaw": -109.15,
           "hfov": 3.01,
           "class": "HotspotPanoramaOverlayImage",
           "image": {
            "class": "ImageResource",
            "levels": [
             {
              "class": "ImageResourceLevel",
              "height": 54,
              "width": 54,
              "url": "media/panorama_ABFF1D88_A7B4_ECE2_41E3_868F408402F6_0_HS_5_0.png"
             }
            ]
           },
           "pitch": -5.59
          }
         ]
        }
       ],
       "sphere": {
        "class": "ImageResource",
        "levels": [
         {
          "class": "ImageResourceLevel",
          "height": 3217,
          "width": 6434,
          "url": "media/panorama_ABFF1D88_A7B4_ECE2_41E3_868F408402F6_hq.jpeg"
         },
         {
          "class": "ImageResourceLevel",
          "height": 2001,
          "width": 4002,
          "url": "media/panorama_ABFF1D88_A7B4_ECE2_41E3_868F408402F6.jpeg"
         }
        ]
       }
      }
     ],
     "pitch": 0,
     "label": "Street 3",
     "vfov": 180,
     "hfovMax": 130,
     "thumbnailUrl": "media/panorama_ABFF1D88_A7B4_ECE2_41E3_868F408402F6_t.jpg"
    },
    "yaw": -162.27,
    "distance": 1
   }
  ],
  "id": "panorama_AB84B3E7_A7B4_F42E_41CD_7A5217583479",
  "hfovMin": 30,
  "partial": false,
  "frames": [
   {
    "class": "SphericPanoramaFrame",
    "thumbnailUrl": "media/panorama_AB84B3E7_A7B4_F42E_41CD_7A5217583479_t.jpg",
    "overlays": [
     {
      "class": "TripodCapPanoramaOverlay",
      "id": "panorama_AB84B3E7_A7B4_F42E_41CD_7A5217583479_tcap0",
      "hfov": 68.4,
      "image": {
       "class": "ImageResource",
       "levels": [
        {
         "class": "ImageResourceLevel",
         "height": 1024,
         "width": 1024,
         "url": "media/panorama_85F6275C_8E1E_3ABA_41E1_69429A81C236_tcap0.png"
        }
       ]
      },
      "inertia": false,
      "angle": 0,
      "rotate": false
     },
     {
      "class": "HotspotPanoramaOverlay",
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "toolTip": "Street 3",
        "click": "this.startPanoramaWithCamera(this.panorama_ABFF1D88_A7B4_ECE2_41E3_868F408402F6, this.camera_A1E719D0_AA67_4673_41C1_52BC9B30C9D1); this.mainPlayList.set('selectedIndex', 1)",
        "mapColor": "#FF0000",
        "displayTooltipInTouchScreens": true
       }
      ],
      "id": "overlay_A4BF76AA_AA18_0CB0_41B2_829CE2EF3599",
      "maps": [
       {
        "class": "HotspotPanoramaOverlayMap",
        "yaw": -162.27,
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "class": "ImageResourceLevel",
           "height": 54,
           "width": 54,
           "url": "media/panorama_AB84B3E7_A7B4_F42E_41CD_7A5217583479_0_HS_1_0_0_map.gif"
          }
         ]
        },
        "hfov": 6.02,
        "pitch": -5.04
       }
      ],
      "rollOverDisplay": false,
      "data": {
       "label": "Street 3"
      },
      "enabledInCardboard": true,
      "useHandCursor": true,
      "items": [
       {
        "yaw": -162.27,
        "hfov": 6.02,
        "class": "HotspotPanoramaOverlayImage",
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "class": "ImageResourceLevel",
           "height": 108,
           "width": 108,
           "url": "media/panorama_AB84B3E7_A7B4_F42E_41CD_7A5217583479_0_HS_1_0.png"
          }
         ]
        },
        "pitch": -5.04
       }
      ]
     }
    ],
    "sphere": {
     "class": "ImageResource",
     "levels": [
      {
       "class": "ImageResourceLevel",
       "height": 3217,
       "width": 6434,
       "url": "media/panorama_AB84B3E7_A7B4_F42E_41CD_7A5217583479_hq.jpeg"
      },
      {
       "class": "ImageResourceLevel",
       "height": 2001,
       "width": 4002,
       "url": "media/panorama_AB84B3E7_A7B4_F42E_41CD_7A5217583479.jpeg"
      }
     ]
    }
   }
  ],
  "pitch": 0,
  "label": "Street 2",
  "vfov": 180,
  "hfovMax": 130,
  "thumbnailUrl": "media/panorama_AB84B3E7_A7B4_F42E_41CD_7A5217583479_t.jpg"
 },
 {
  "buttonZoomOut": {
   "paddingLeft": 0,
   "borderRadius": 0,
   "class": "IconButton",
   "mode": "push",
   "width": 32,
   "paddingRight": 0,
   "height": 32,
   "horizontalAlign": "center",
   "backgroundOpacity": 0,
   "minWidth": 0,
   "cursor": "hand",
   "shadow": false,
   "paddingBottom": 0,
   "minHeight": 0,
   "id": "IconButton_A851E662_A3B1_1EE6_41D9_51B3B5FF3E8F",
   "data": {
    "name": "Button27662"
   },
   "iconURL": "skin/IconButton_A851E662_A3B1_1EE6_41D9_51B3B5FF3E8F.png",
   "transparencyActive": false,
   "verticalAlign": "middle",
   "rollOverIconURL": "skin/IconButton_A851E662_A3B1_1EE6_41D9_51B3B5FF3E8F_rollover.png",
   "pressedIconURL": "skin/IconButton_A851E662_A3B1_1EE6_41D9_51B3B5FF3E8F_pressed.png",
   "paddingTop": 0,
   "borderSize": 0
  },
  "buttonMoveDown": {
   "paddingLeft": 0,
   "borderRadius": 0,
   "class": "IconButton",
   "mode": "push",
   "width": 32,
   "paddingRight": 0,
   "height": 32,
   "horizontalAlign": "center",
   "backgroundOpacity": 0,
   "minWidth": 0,
   "cursor": "hand",
   "shadow": false,
   "paddingBottom": 0,
   "minHeight": 0,
   "id": "IconButton_A8516662_A3B1_1EE6_41D5_C466AEA1C9C2",
   "data": {
    "name": "Button27669"
   },
   "iconURL": "skin/IconButton_A8516662_A3B1_1EE6_41D5_C466AEA1C9C2.png",
   "transparencyActive": false,
   "verticalAlign": "middle",
   "rollOverIconURL": "skin/IconButton_A8516662_A3B1_1EE6_41D5_C466AEA1C9C2_rollover.png",
   "pressedIconURL": "skin/IconButton_A8516662_A3B1_1EE6_41D5_C466AEA1C9C2_pressed.png",
   "paddingTop": 0,
   "borderSize": 0
  },
  "mouseControlMode": "drag_acceleration",
  "displayPlaybackBar": true,
  "viewerArea": "this.MainViewer",
  "buttonMoveRight": {
   "paddingLeft": 0,
   "borderRadius": 0,
   "class": "IconButton",
   "mode": "push",
   "width": 32,
   "paddingRight": 0,
   "height": 32,
   "horizontalAlign": "center",
   "backgroundOpacity": 0,
   "minWidth": 0,
   "cursor": "hand",
   "shadow": false,
   "paddingBottom": 0,
   "minHeight": 0,
   "id": "IconButton_A8509662_A3B1_1EE6_41E0_8AE8732758E0",
   "data": {
    "name": "Button27670"
   },
   "iconURL": "skin/IconButton_A8509662_A3B1_1EE6_41E0_8AE8732758E0.png",
   "transparencyActive": false,
   "verticalAlign": "middle",
   "rollOverIconURL": "skin/IconButton_A8509662_A3B1_1EE6_41E0_8AE8732758E0_rollover.png",
   "pressedIconURL": "skin/IconButton_A8509662_A3B1_1EE6_41E0_8AE8732758E0_pressed.png",
   "paddingTop": 0,
   "borderSize": 0
  },
  "buttonPlayRight": {
   "paddingLeft": 0,
   "borderRadius": 0,
   "class": "IconButton",
   "mode": "push",
   "width": 40,
   "paddingRight": 0,
   "height": 40,
   "horizontalAlign": "center",
   "backgroundOpacity": 0,
   "minWidth": 0,
   "cursor": "hand",
   "shadow": false,
   "paddingBottom": 0,
   "minHeight": 0,
   "id": "IconButton_A8508662_A3B1_1EE6_4192_1347D57363EA",
   "data": {
    "name": "Button27671"
   },
   "iconURL": "skin/IconButton_A8508662_A3B1_1EE6_4192_1347D57363EA.png",
   "transparencyActive": false,
   "verticalAlign": "middle",
   "rollOverIconURL": "skin/IconButton_A8508662_A3B1_1EE6_4192_1347D57363EA_rollover.png",
   "pressedIconURL": "skin/IconButton_A8508662_A3B1_1EE6_4192_1347D57363EA_pressed.png",
   "paddingTop": 0,
   "borderSize": 0
  },
  "class": "PanoramaPlayer",
  "buttonPlayLeft": {
   "paddingLeft": 0,
   "borderRadius": 0,
   "class": "IconButton",
   "mode": "push",
   "width": 40,
   "paddingRight": 0,
   "height": 40,
   "horizontalAlign": "center",
   "backgroundOpacity": 0,
   "minWidth": 0,
   "cursor": "hand",
   "shadow": false,
   "paddingBottom": 0,
   "minHeight": 0,
   "id": "IconButton_A8510662_A3B1_1EE6_41B0_21DA8EF207CE",
   "data": {
    "name": "Button27664"
   },
   "iconURL": "skin/IconButton_A8510662_A3B1_1EE6_41B0_21DA8EF207CE.png",
   "transparencyActive": false,
   "verticalAlign": "middle",
   "rollOverIconURL": "skin/IconButton_A8510662_A3B1_1EE6_41B0_21DA8EF207CE_rollover.png",
   "pressedIconURL": "skin/IconButton_A8510662_A3B1_1EE6_41B0_21DA8EF207CE_pressed.png",
   "paddingTop": 0,
   "borderSize": 0
  },
  "gyroscopeVerticalDraggingEnabled": true,
  "id": "MainViewerPanoramaPlayer",
  "buttonMoveLeft": {
   "paddingLeft": 0,
   "borderRadius": 0,
   "class": "IconButton",
   "mode": "push",
   "width": 32,
   "paddingRight": 0,
   "height": 32,
   "horizontalAlign": "center",
   "backgroundOpacity": 0,
   "minWidth": 0,
   "cursor": "hand",
   "shadow": false,
   "paddingBottom": 0,
   "minHeight": 0,
   "id": "IconButton_A8513662_A3B1_1EE6_41D2_3EA76C81BAB0",
   "data": {
    "name": "Button27665"
   },
   "iconURL": "skin/IconButton_A8513662_A3B1_1EE6_41D2_3EA76C81BAB0.png",
   "transparencyActive": false,
   "verticalAlign": "middle",
   "rollOverIconURL": "skin/IconButton_A8513662_A3B1_1EE6_41D2_3EA76C81BAB0_rollover.png",
   "pressedIconURL": "skin/IconButton_A8513662_A3B1_1EE6_41D2_3EA76C81BAB0_pressed.png",
   "paddingTop": 0,
   "borderSize": 0
  },
  "buttonMoveUp": {
   "paddingLeft": 0,
   "borderRadius": 0,
   "class": "IconButton",
   "mode": "push",
   "width": 32,
   "paddingRight": 0,
   "height": 32,
   "horizontalAlign": "center",
   "backgroundOpacity": 0,
   "minWidth": 0,
   "cursor": "hand",
   "shadow": false,
   "paddingBottom": 0,
   "minHeight": 0,
   "id": "IconButton_A8515662_A3B1_1EE6_41DC_07BC57E5C1B0",
   "data": {
    "name": "Button27667"
   },
   "iconURL": "skin/IconButton_A8515662_A3B1_1EE6_41DC_07BC57E5C1B0.png",
   "transparencyActive": false,
   "verticalAlign": "middle",
   "rollOverIconURL": "skin/IconButton_A8515662_A3B1_1EE6_41DC_07BC57E5C1B0_rollover.png",
   "pressedIconURL": "skin/IconButton_A8515662_A3B1_1EE6_41DC_07BC57E5C1B0_pressed.png",
   "paddingTop": 0,
   "borderSize": 0
  },
  "buttonPause": {
   "paddingLeft": 0,
   "borderRadius": 0,
   "class": "IconButton",
   "mode": "toggle",
   "width": 40,
   "paddingRight": 0,
   "height": 40,
   "horizontalAlign": "center",
   "backgroundOpacity": 0,
   "minWidth": 0,
   "cursor": "hand",
   "shadow": false,
   "paddingBottom": 0,
   "minHeight": 0,
   "id": "IconButton_A8514662_A3B1_1EE6_41D7_6CCD164CF7DF",
   "data": {
    "name": "Button27668"
   },
   "iconURL": "skin/IconButton_A8514662_A3B1_1EE6_41D7_6CCD164CF7DF.png",
   "transparencyActive": false,
   "verticalAlign": "middle",
   "pressedIconURL": "skin/IconButton_A8514662_A3B1_1EE6_41D7_6CCD164CF7DF_pressed.png",
   "paddingTop": 0,
   "borderSize": 0
  },
  "buttonZoomIn": {
   "paddingLeft": 0,
   "borderRadius": 0,
   "class": "IconButton",
   "mode": "push",
   "width": 32,
   "paddingRight": 0,
   "height": 32,
   "horizontalAlign": "center",
   "backgroundOpacity": 0,
   "minWidth": 0,
   "cursor": "hand",
   "shadow": false,
   "paddingBottom": 0,
   "minHeight": 0,
   "id": "IconButton_A850A662_A3B1_1EE6_41C6_5E9FEA4249EE",
   "data": {
    "name": "Button27673"
   },
   "iconURL": "skin/IconButton_A850A662_A3B1_1EE6_41C6_5E9FEA4249EE.png",
   "transparencyActive": false,
   "verticalAlign": "middle",
   "rollOverIconURL": "skin/IconButton_A850A662_A3B1_1EE6_41C6_5E9FEA4249EE_rollover.png",
   "pressedIconURL": "skin/IconButton_A850A662_A3B1_1EE6_41C6_5E9FEA4249EE_pressed.png",
   "paddingTop": 0,
   "borderSize": 0
  },
  "preloadEnabled": false,
  "touchControlMode": "drag_rotation",
  "buttonRestart": {
   "paddingLeft": 0,
   "borderRadius": 0,
   "class": "IconButton",
   "mode": "push",
   "width": 40,
   "paddingRight": 0,
   "height": 40,
   "horizontalAlign": "center",
   "backgroundOpacity": 0,
   "minWidth": 0,
   "cursor": "hand",
   "shadow": false,
   "paddingBottom": 0,
   "minHeight": 0,
   "id": "IconButton_A8511662_A3B1_1EE6_41A7_364B7E322BA9",
   "data": {
    "name": "Button27663"
   },
   "iconURL": "skin/IconButton_A8511662_A3B1_1EE6_41A7_364B7E322BA9.png",
   "transparencyActive": false,
   "verticalAlign": "middle",
   "rollOverIconURL": "skin/IconButton_A8511662_A3B1_1EE6_41A7_364B7E322BA9_rollover.png",
   "pressedIconURL": "skin/IconButton_A8511662_A3B1_1EE6_41A7_364B7E322BA9_pressed.png",
   "paddingTop": 0,
   "borderSize": 0
  }
 },
 {
  "class": "PanoramaCamera",
  "id": "panorama_AB84B3E7_A7B4_F42E_41CD_7A5217583479_camera",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "yaw": -176.8,
   "hfov": 120,
   "pitch": -0.75
  },
  "automaticZoomSpeed": 10,
  "initialSequence": {
   "movements": [
    {
     "class": "DistancePanoramaCameraMovement",
     "yawDelta": 18.5,
     "easing": "cubic_in",
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "yawDelta": 323,
     "easing": "linear",
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "yawDelta": 18.5,
     "easing": "cubic_out",
     "yawSpeed": 7.96
    }
   ],
   "restartMovementOnUserInteraction": false,
   "class": "PanoramaCameraSequence"
  }
 },
 "this.panorama_ABFF1D88_A7B4_ECE2_41E3_868F408402F6",
 {
  "class": "PanoramaCamera",
  "id": "panorama_ABFF1D88_A7B4_ECE2_41E3_868F408402F6_camera",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "yaw": -175.32,
   "hfov": 120,
   "pitch": -6.96
  },
  "automaticZoomSpeed": 10,
  "initialSequence": {
   "movements": [
    {
     "class": "DistancePanoramaCameraMovement",
     "yawDelta": 18.5,
     "easing": "cubic_in",
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "yawDelta": 323,
     "easing": "linear",
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "yawDelta": 18.5,
     "easing": "cubic_out",
     "yawSpeed": 7.96
    }
   ],
   "restartMovementOnUserInteraction": false,
   "class": "PanoramaCameraSequence"
  }
 },
 "this.panorama_85F6275C_8E1E_3ABA_41E1_69429A81C236",
 {
  "class": "PanoramaCamera",
  "id": "panorama_85F6275C_8E1E_3ABA_41E1_69429A81C236_camera",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "yaw": 89.66,
   "hfov": 120,
   "pitch": -5.81
  },
  "automaticZoomSpeed": 10,
  "initialSequence": {
   "movements": [
    {
     "class": "DistancePanoramaCameraMovement",
     "yawDelta": 18.5,
     "easing": "cubic_in",
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "yawDelta": 323,
     "easing": "linear",
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "yawDelta": 18.5,
     "easing": "cubic_out",
     "yawSpeed": 7.96
    }
   ],
   "restartMovementOnUserInteraction": false,
   "class": "PanoramaCameraSequence"
  }
 },
 "this.panorama_8209C72B_8E1E_FA9D_41BC_550E1BB3BFEA",
 {
  "class": "MapPlayer",
  "id": "MapViewerMapPlayer",
  "movementMode": "constrained",
  "buttonZoomOut": "this.IconButton_A851E662_A3B1_1EE6_41D9_51B3B5FF3E8F",
  "viewerArea": "this.MapViewer",
  "buttonZoomIn": "this.IconButton_A850A662_A3B1_1EE6_41C6_5E9FEA4249EE"
 },
 {
  "class": "PanoramaCamera",
  "id": "panorama_8209C72B_8E1E_FA9D_41BC_550E1BB3BFEA_camera",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "yaw": 0,
   "pitch": 0
  },
  "automaticZoomSpeed": 10,
  "initialSequence": {
   "movements": [
    {
     "class": "DistancePanoramaCameraMovement",
     "yawDelta": 18.5,
     "easing": "cubic_in",
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "yawDelta": 323,
     "easing": "linear",
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "yawDelta": 18.5,
     "easing": "cubic_out",
     "yawSpeed": 7.96
    }
   ],
   "restartMovementOnUserInteraction": false,
   "class": "PanoramaCameraSequence"
  }
 },
 "this.panorama_8518838D_8E1E_1995_41D8_7A6CDDAB2C2D",
 {
  "class": "PanoramaCamera",
  "id": "panorama_8518838D_8E1E_1995_41D8_7A6CDDAB2C2D_camera",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "yaw": 0,
   "pitch": 0
  },
  "automaticZoomSpeed": 10,
  "initialSequence": {
   "movements": [
    {
     "class": "DistancePanoramaCameraMovement",
     "yawDelta": 18.5,
     "easing": "cubic_in",
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "yawDelta": 323,
     "easing": "linear",
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "yawDelta": 18.5,
     "easing": "cubic_out",
     "yawSpeed": 7.96
    }
   ],
   "restartMovementOnUserInteraction": false,
   "class": "PanoramaCameraSequence"
  }
 },
 "this.panorama_821B7A7F_8E1E_2B76_41D6_0620B0AA0C97",
 {
  "class": "PanoramaCamera",
  "id": "panorama_821B7A7F_8E1E_2B76_41D6_0620B0AA0C97_camera",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "yaw": 0,
   "pitch": 0
  },
  "automaticZoomSpeed": 10,
  "initialSequence": {
   "movements": [
    {
     "class": "DistancePanoramaCameraMovement",
     "yawDelta": 18.5,
     "easing": "cubic_in",
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "yawDelta": 323,
     "easing": "linear",
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "yawDelta": 18.5,
     "easing": "cubic_out",
     "yawSpeed": 7.96
    }
   ],
   "restartMovementOnUserInteraction": false,
   "class": "PanoramaCameraSequence"
  }
 },
 "this.panorama_85FE10EF_8E1E_3795_41D8_1A951F8AB1CC",
 {
  "class": "PanoramaCamera",
  "id": "panorama_85FE10EF_8E1E_3795_41D8_1A951F8AB1CC_camera",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "yaw": 0,
   "pitch": 0
  },
  "automaticZoomSpeed": 10,
  "initialSequence": {
   "movements": [
    {
     "class": "DistancePanoramaCameraMovement",
     "yawDelta": 18.5,
     "easing": "cubic_in",
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "yawDelta": 323,
     "easing": "linear",
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "yawDelta": 18.5,
     "easing": "cubic_out",
     "yawSpeed": 7.96
    }
   ],
   "restartMovementOnUserInteraction": false,
   "class": "PanoramaCameraSequence"
  }
 },
 "this.panorama_820F840F_8E1E_1E95_41B0_FDA2822ACAF2",
 {
  "class": "PanoramaCamera",
  "id": "panorama_820F840F_8E1E_1E95_41B0_FDA2822ACAF2_camera",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "yaw": 0,
   "pitch": 0
  },
  "automaticZoomSpeed": 10,
  "initialSequence": {
   "movements": [
    {
     "class": "DistancePanoramaCameraMovement",
     "yawDelta": 18.5,
     "easing": "cubic_in",
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "yawDelta": 323,
     "easing": "linear",
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "yawDelta": 18.5,
     "easing": "cubic_out",
     "yawSpeed": 7.96
    }
   ],
   "restartMovementOnUserInteraction": false,
   "class": "PanoramaCameraSequence"
  }
 },
 "this.panorama_85E5DD92_8E1E_E98E_41C7_5D1CF2BD082D",
 {
  "class": "PanoramaCamera",
  "id": "panorama_85E5DD92_8E1E_E98E_41C7_5D1CF2BD082D_camera",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "yaw": 0,
   "pitch": 0
  },
  "automaticZoomSpeed": 10,
  "initialSequence": {
   "movements": [
    {
     "class": "DistancePanoramaCameraMovement",
     "yawDelta": 18.5,
     "easing": "cubic_in",
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "yawDelta": 323,
     "easing": "linear",
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "yawDelta": 18.5,
     "easing": "cubic_out",
     "yawSpeed": 7.96
    }
   ],
   "restartMovementOnUserInteraction": false,
   "class": "PanoramaCameraSequence"
  }
 },
 "this.panorama_87FCBA2B_8E1E_EA9E_41D6_D28C628A83EC",
 {
  "class": "PanoramaCamera",
  "id": "panorama_87FCBA2B_8E1E_EA9E_41D6_D28C628A83EC_camera",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "yaw": 0,
   "pitch": 0
  },
  "automaticZoomSpeed": 10,
  "initialSequence": {
   "movements": [
    {
     "class": "DistancePanoramaCameraMovement",
     "yawDelta": 18.5,
     "easing": "cubic_in",
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "yawDelta": 323,
     "easing": "linear",
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "yawDelta": 18.5,
     "easing": "cubic_out",
     "yawSpeed": 7.96
    }
   ],
   "restartMovementOnUserInteraction": false,
   "class": "PanoramaCameraSequence"
  }
 },
 "this.panorama_820740A6_8E1E_F796_41B7_13FD8F618DB2",
 {
  "class": "PanoramaCamera",
  "id": "panorama_820740A6_8E1E_F796_41B7_13FD8F618DB2_camera",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "yaw": 0,
   "pitch": 0
  },
  "automaticZoomSpeed": 10,
  "initialSequence": {
   "movements": [
    {
     "class": "DistancePanoramaCameraMovement",
     "yawDelta": 18.5,
     "easing": "cubic_in",
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "yawDelta": 323,
     "easing": "linear",
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "yawDelta": 18.5,
     "easing": "cubic_out",
     "yawSpeed": 7.96
    }
   ],
   "restartMovementOnUserInteraction": false,
   "class": "PanoramaCameraSequence"
  }
 },
 "this.panorama_ABF50718_A7B4_DDE2_41CA_092B9A9CD5B6",
 {
  "class": "PanoramaCamera",
  "id": "panorama_ABF50718_A7B4_DDE2_41CA_092B9A9CD5B6_camera",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "yaw": 0,
   "pitch": 0
  },
  "automaticZoomSpeed": 10,
  "initialSequence": {
   "movements": [
    {
     "class": "DistancePanoramaCameraMovement",
     "yawDelta": 18.5,
     "easing": "cubic_in",
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "yawDelta": 323,
     "easing": "linear",
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "yawDelta": 18.5,
     "easing": "cubic_out",
     "yawSpeed": 7.96
    }
   ],
   "restartMovementOnUserInteraction": false,
   "class": "PanoramaCameraSequence"
  }
 },
 "this.panorama_AB9AF827_A7B4_B42E_41A8_F48C4A30E9AF",
 {
  "class": "PanoramaCamera",
  "id": "panorama_AB9AF827_A7B4_B42E_41A8_F48C4A30E9AF_camera",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "yaw": 0,
   "pitch": 0
  },
  "automaticZoomSpeed": 10,
  "initialSequence": {
   "movements": [
    {
     "class": "DistancePanoramaCameraMovement",
     "yawDelta": 18.5,
     "easing": "cubic_in",
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "yawDelta": 323,
     "easing": "linear",
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "yawDelta": 18.5,
     "easing": "cubic_out",
     "yawSpeed": 7.96
    }
   ],
   "restartMovementOnUserInteraction": false,
   "class": "PanoramaCameraSequence"
  }
 },
 {
  "class": "PlayList",
  "id": "mainPlayList",
  "items": [
   {
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer",
    "media": "this.panorama_AB84B3E7_A7B4_F42E_41CD_7A5217583479",
    "begin": "this.setEndToItemIndex(this.mainPlayList, 0, 1)",
    "camera": "this.panorama_AB84B3E7_A7B4_F42E_41CD_7A5217583479_camera"
   },
   {
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer",
    "media": "this.panorama_ABFF1D88_A7B4_ECE2_41E3_868F408402F6",
    "begin": "this.setEndToItemIndex(this.mainPlayList, 1, 2)",
    "camera": "this.panorama_ABFF1D88_A7B4_ECE2_41E3_868F408402F6_camera"
   },
   {
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer",
    "media": "this.panorama_85F6275C_8E1E_3ABA_41E1_69429A81C236",
    "begin": "this.setEndToItemIndex(this.mainPlayList, 2, 3)",
    "camera": "this.panorama_85F6275C_8E1E_3ABA_41E1_69429A81C236_camera"
   },
   {
    "class": "PanoramaPlayListItem",
    "id": "PanoramaPlayListItem_A0D99961_AA67_4655_41D3_49730AAB8623",
    "media": "this.panorama_8209C72B_8E1E_FA9D_41BC_550E1BB3BFEA",
    "start": "this.setMapLocation(this.PanoramaPlayListItem_A0D99961_AA67_4655_41D3_49730AAB8623, this.MapViewerMapPlayer)",
    "player": "this.MainViewerPanoramaPlayer",
    "camera": "this.panorama_8209C72B_8E1E_FA9D_41BC_550E1BB3BFEA_camera",
    "begin": "this.setEndToItemIndex(this.mainPlayList, 3, 4)"
   },
   {
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer",
    "media": "this.panorama_8518838D_8E1E_1995_41D8_7A6CDDAB2C2D",
    "begin": "this.setEndToItemIndex(this.mainPlayList, 4, 5)",
    "camera": "this.panorama_8518838D_8E1E_1995_41D8_7A6CDDAB2C2D_camera"
   },
   {
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer",
    "media": "this.panorama_821B7A7F_8E1E_2B76_41D6_0620B0AA0C97",
    "begin": "this.setEndToItemIndex(this.mainPlayList, 5, 6)",
    "camera": "this.panorama_821B7A7F_8E1E_2B76_41D6_0620B0AA0C97_camera"
   },
   {
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer",
    "media": "this.panorama_85FE10EF_8E1E_3795_41D8_1A951F8AB1CC",
    "begin": "this.setEndToItemIndex(this.mainPlayList, 6, 7)",
    "camera": "this.panorama_85FE10EF_8E1E_3795_41D8_1A951F8AB1CC_camera"
   },
   {
    "class": "PanoramaPlayListItem",
    "id": "PanoramaPlayListItem_A0D8D961_AA67_4655_41E0_561FE730156E",
    "media": "this.panorama_820F840F_8E1E_1E95_41B0_FDA2822ACAF2",
    "start": "this.setMapLocation(this.PanoramaPlayListItem_A0D8D961_AA67_4655_41E0_561FE730156E, this.MapViewerMapPlayer)",
    "player": "this.MainViewerPanoramaPlayer",
    "camera": "this.panorama_820F840F_8E1E_1E95_41B0_FDA2822ACAF2_camera",
    "begin": "this.setEndToItemIndex(this.mainPlayList, 7, 8)"
   },
   {
    "class": "PanoramaPlayListItem",
    "id": "PanoramaPlayListItem_A0A76971_AA67_4635_41D6_B1BC6D847397",
    "media": "this.panorama_85E5DD92_8E1E_E98E_41C7_5D1CF2BD082D",
    "start": "this.setMapLocation(this.PanoramaPlayListItem_A0A76971_AA67_4635_41D6_B1BC6D847397, this.MapViewerMapPlayer)",
    "player": "this.MainViewerPanoramaPlayer",
    "camera": "this.panorama_85E5DD92_8E1E_E98E_41C7_5D1CF2BD082D_camera",
    "begin": "this.setEndToItemIndex(this.mainPlayList, 8, 9)"
   },
   {
    "class": "PanoramaPlayListItem",
    "id": "PanoramaPlayListItem_A0A7B971_AA67_4635_41CA_EC02420C07C6",
    "media": "this.panorama_87FCBA2B_8E1E_EA9E_41D6_D28C628A83EC",
    "start": "this.setMapLocation(this.PanoramaPlayListItem_A0A7B971_AA67_4635_41CA_EC02420C07C6, this.MapViewerMapPlayer)",
    "player": "this.MainViewerPanoramaPlayer",
    "camera": "this.panorama_87FCBA2B_8E1E_EA9E_41D6_D28C628A83EC_camera",
    "begin": "this.setEndToItemIndex(this.mainPlayList, 9, 10)"
   },
   {
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer",
    "media": "this.panorama_820740A6_8E1E_F796_41B7_13FD8F618DB2",
    "begin": "this.setEndToItemIndex(this.mainPlayList, 10, 11)",
    "camera": "this.panorama_820740A6_8E1E_F796_41B7_13FD8F618DB2_camera"
   },
   {
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer",
    "media": "this.panorama_ABF50718_A7B4_DDE2_41CA_092B9A9CD5B6",
    "begin": "this.setEndToItemIndex(this.mainPlayList, 11, 12)",
    "camera": "this.panorama_ABF50718_A7B4_DDE2_41CA_092B9A9CD5B6_camera"
   },
   {
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer",
    "media": "this.panorama_AB9AF827_A7B4_B42E_41A8_F48C4A30E9AF",
    "begin": "this.setEndToItemIndex(this.mainPlayList, 12, 0)",
    "camera": "this.panorama_AB9AF827_A7B4_B42E_41A8_F48C4A30E9AF_camera",
    "end": "this.trigger('tourEnded')"
   }
  ]
 },
 {
  "playList": {
   "class": "PhotoPlayList",
   "id": "album_A787B16C_AA35_FBCC_41DF_338CF7A43E18_AlbumPlayList",
   "items": [
    {
     "class": "PhotoPlayListItem",
     "media": {
      "label": "\u0627\u0639\u0636\u0627",
      "class": "Photo",
      "width": 2481,
      "id": "album_A787B16C_AA35_FBCC_41DF_338CF7A43E18_0",
      "height": 2651,
      "thumbnailUrl": "media/album_A787B16C_AA35_FBCC_41DF_338CF7A43E18_0_t.png",
      "image": {
       "class": "ImageResource",
       "levels": [
        {
         "class": "ImageResourceLevel",
         "url": "media/album_A787B16C_AA35_FBCC_41DF_338CF7A43E18_0.png"
        }
       ]
      },
      "duration": 5000
     },
     "camera": {
      "class": "MovementPhotoCamera",
      "scaleMode": "fit_inside",
      "initialPosition": {
       "class": "PhotoCameraPosition",
       "x": "0.50",
       "y": "0.50",
       "zoomFactor": 1
      },
      "easing": "linear",
      "targetPosition": {
       "class": "PhotoCameraPosition",
       "x": "0.60",
       "y": "0.37",
       "zoomFactor": 1
      },
      "duration": 5000
     }
    }
   ]
  },
  "thumbnailUrl": "media/album_A787B16C_AA35_FBCC_41DF_338CF7A43E18_t.png",
  "label": "Photo Album new chart mode",
  "class": "PhotoAlbum",
  "id": "album_A787B16C_AA35_FBCC_41DF_338CF7A43E18"
 },
 "this.album_A787B16C_AA35_FBCC_41DF_338CF7A43E18_0",
 {
  "class": "PlayList",
  "id": "playList_A67D9951_AA67_4675_41DF_CA666362D6B2",
  "change": "this.showComponentsWhileMouseOver(this.container_A679E951_AA67_4675_41E0_1B03778B7CAB, [this.htmltext_A0C45961_AA67_4655_41E4_FC2F1AE3CC93,this.component_A0CFD961_AA67_4655_41D4_6D72F3BF895E,this.component_A0CE2961_AA67_4655_41DA_E1F4956875C5], 2000)",
  "items": [
   {
    "class": "PhotoAlbumPlayListItem",
    "begin": "this.updateMediaLabelFromPlayList(this.album_A787B16C_AA35_FBCC_41DF_338CF7A43E18_AlbumPlayList, this.htmltext_A0C45961_AA67_4655_41E4_FC2F1AE3CC93, this.albumitem_A6797951_AA67_4675_41C5_2439D73EF2CC); this.loopAlbum(this.playList_A67D9951_AA67_4675_41DF_CA666362D6B2, 0)",
    "media": "this.album_A787B16C_AA35_FBCC_41DF_338CF7A43E18",
    "id": "albumitem_A6797951_AA67_4675_41C5_2439D73EF2CC",
    "player": {
     "class": "PhotoAlbumPlayer",
     "buttonPause": "this.IconButton_A8514662_A3B1_1EE6_41D7_6CCD164CF7DF",
     "viewerArea": {
      "progressBarBackgroundColorRatios": [
       0
      ],
      "playbackBarOpacity": 1,
      "toolTipShadowBlurRadius": 3,
      "toolTipShadowColor": "#333333",
      "class": "ViewerArea",
      "playbackBarBorderSize": 0,
      "playbackBarHeight": 10,
      "playbackBarBackgroundColor": [
       "#FFFFFF"
      ],
      "playbackBarBackgroundOpacity": 1,
      "progressBackgroundOpacity": 1,
      "playbackBarProgressOpacity": 1,
      "playbackBarHeadOpacity": 1,
      "playbackBarHeadShadow": true,
      "playbackBarHeadBackgroundColorDirection": "vertical",
      "progressBackgroundColor": [
       "#FFFFFF"
      ],
      "playbackBarHeadShadowVerticalLength": 0,
      "progressBarBackgroundColor": [
       "#3399FF"
      ],
      "playbackBarProgressBackgroundColorRatios": [
       0
      ],
      "toolTipPaddingBottom": 4,
      "toolTipFontFamily": "Arial",
      "shadow": false,
      "progressLeft": 0,
      "playbackBarProgressBackgroundColorDirection": "vertical",
      "toolTipBorderColor": "#767676",
      "minHeight": 50,
      "toolTipFontWeight": "normal",
      "toolTipFontStyle": "normal",
      "playbackBarProgressBorderColor": "#000000",
      "toolTipOpacity": 1,
      "toolTipBorderRadius": 3,
      "progressBorderColor": "#000000",
      "progressBottom": 2,
      "toolTipBorderSize": 1,
      "toolTipPaddingLeft": 6,
      "toolTipDisplayTime": 600,
      "toolTipPaddingRight": 6,
      "progressHeight": 10,
      "progressBorderRadius": 0,
      "toolTipTextShadowBlurRadius": 3,
      "progressBarBackgroundColorDirection": "vertical",
      "toolTipPaddingTop": 4,
      "borderSize": 0,
      "toolTipTextShadowOpacity": 0,
      "borderRadius": 0,
      "playbackBarHeadBorderColor": "#000000",
      "transitionMode": "blending",
      "playbackBarBorderRadius": 0,
      "toolTipShadowSpread": 0,
      "playbackBarHeadBorderRadius": 0,
      "playbackBarHeadShadowHorizontalLength": 0,
      "paddingRight": 0,
      "height": "100%",
      "toolTipBackgroundColor": "#F6F6F6",
      "playbackBarHeadBackgroundColor": [
       "#111111",
       "#666666"
      ],
      "progressBarBorderRadius": 0,
      "toolTipShadowOpacity": 1,
      "playbackBarProgressBorderSize": 0,
      "playbackBarProgressBorderRadius": 0,
      "playbackBarBottom": 0,
      "progressBarBorderSize": 0,
      "progressOpacity": 1,
      "width": "100%",
      "progressRight": 0,
      "transitionDuration": 500,
      "minWidth": 100,
      "toolTipShadowVerticalLength": 0,
      "progressBorderSize": 0,
      "progressBackgroundColorDirection": "vertical",
      "playbackBarHeadShadowColor": "#000000",
      "paddingBottom": 0,
      "playbackBarBorderColor": "#FFFFFF",
      "toolTipShadowHorizontalLength": 0,
      "id": "viewer_uidA67CC951_AA67_4675_41DE_8F396F76194B",
      "toolTipFontSize": 12,
      "toolTipFontColor": "#606060",
      "playbackBarHeadBorderSize": 0,
      "progressBackgroundColorRatios": [
       0
      ],
      "playbackBarHeadBackgroundColorRatios": [
       0,
       1
      ],
      "playbackBarLeft": 0,
      "progressBarOpacity": 1,
      "playbackBarHeadShadowBlurRadius": 3,
      "playbackBarHeadWidth": 6,
      "playbackBarBackgroundColorDirection": "vertical",
      "playbackBarRight": 0,
      "playbackBarHeadHeight": 15,
      "playbackBarProgressBackgroundColor": [
       "#3399FF"
      ],
      "toolTipTextShadowColor": "#000000",
      "playbackBarHeadShadowOpacity": 0.7,
      "paddingLeft": 0,
      "paddingTop": 0,
      "progressBarBorderColor": "#000000"
     },
     "id": "viewer_uidA67CC951_AA67_4675_41DE_8F396F76194BPhotoAlbumPlayer",
     "buttonRestart": "this.IconButton_A8511662_A3B1_1EE6_41A7_364B7E322BA9"
    }
   }
  ]
 },
 {
  "playList": {
   "class": "PhotoPlayList",
   "id": "album_A4B0AB16_AA46_14AF_41CD_7C5D1CF32996_AlbumPlayList",
   "items": [
    {
     "class": "PhotoPlayListItem",
     "media": {
      "label": "\u067e\u0627\u0631\u06a9 \u062f\u0631 \u06cc\u06a9 \u0646\u06af\u0627\u0647",
      "class": "Photo",
      "width": 1211,
      "id": "album_A4B0AB16_AA46_14AF_41CD_7C5D1CF32996_0",
      "height": 857,
      "thumbnailUrl": "media/album_A4B0AB16_AA46_14AF_41CD_7C5D1CF32996_0_t.png",
      "image": {
       "class": "ImageResource",
       "levels": [
        {
         "class": "ImageResourceLevel",
         "url": "media/album_A4B0AB16_AA46_14AF_41CD_7C5D1CF32996_0.png"
        }
       ]
      },
      "duration": 5000
     },
     "camera": {
      "class": "MovementPhotoCamera",
      "scaleMode": "fit_inside",
      "initialPosition": {
       "class": "PhotoCameraPosition",
       "x": "0.50",
       "y": "0.50",
       "zoomFactor": 1
      },
      "easing": "linear",
      "targetPosition": {
       "class": "PhotoCameraPosition",
       "x": "0.46",
       "y": "0.65",
       "zoomFactor": 1
      },
      "duration": 5000
     }
    }
   ]
  },
  "thumbnailUrl": "media/album_A4B0AB16_AA46_14AF_41CD_7C5D1CF32996_t.png",
  "label": "Photo Album \u067e\u0627\u0631\u06a9 \u062f\u0631 \u06cc\u06a9 \u0646\u06af\u0627\u0647 2",
  "class": "PhotoAlbum",
  "id": "album_A4B0AB16_AA46_14AF_41CD_7C5D1CF32996"
 },
 "this.album_A4B0AB16_AA46_14AF_41CD_7C5D1CF32996_0",
 {
  "class": "PlayList",
  "id": "playList_A0CCF961_AA67_4655_41BD_3110639426FC",
  "change": "this.showComponentsWhileMouseOver(this.container_A0CAF961_AA67_4655_4195_D428B11F2F3D, [this.htmltext_A0C93961_AA67_4655_41BF_37147011086F,this.component_A0C96961_AA67_4655_41D4_983530674434,this.component_A0C97961_AA67_4655_41E0_36537DAC7107], 2000)",
  "items": [
   {
    "class": "PhotoAlbumPlayListItem",
    "begin": "this.updateMediaLabelFromPlayList(this.album_A4B0AB16_AA46_14AF_41CD_7C5D1CF32996_AlbumPlayList, this.htmltext_A0C93961_AA67_4655_41BF_37147011086F, this.albumitem_A0CB3961_AA67_4655_41C6_142BA2C717E7); this.loopAlbum(this.playList_A0CCF961_AA67_4655_41BD_3110639426FC, 0)",
    "media": "this.album_A4B0AB16_AA46_14AF_41CD_7C5D1CF32996",
    "id": "albumitem_A0CB3961_AA67_4655_41C6_142BA2C717E7",
    "player": {
     "class": "PhotoAlbumPlayer",
     "buttonPause": "this.IconButton_A8514662_A3B1_1EE6_41D7_6CCD164CF7DF",
     "viewerArea": {
      "progressBarBackgroundColorRatios": [
       0
      ],
      "playbackBarOpacity": 1,
      "toolTipShadowBlurRadius": 3,
      "toolTipShadowColor": "#333333",
      "class": "ViewerArea",
      "playbackBarBorderSize": 0,
      "playbackBarHeight": 10,
      "playbackBarBackgroundColor": [
       "#FFFFFF"
      ],
      "playbackBarBackgroundOpacity": 1,
      "progressBackgroundOpacity": 1,
      "playbackBarProgressOpacity": 1,
      "playbackBarHeadOpacity": 1,
      "playbackBarHeadShadow": true,
      "playbackBarHeadBackgroundColorDirection": "vertical",
      "progressBackgroundColor": [
       "#FFFFFF"
      ],
      "playbackBarHeadShadowVerticalLength": 0,
      "progressBarBackgroundColor": [
       "#3399FF"
      ],
      "playbackBarProgressBackgroundColorRatios": [
       0
      ],
      "toolTipPaddingBottom": 4,
      "toolTipFontFamily": "Arial",
      "shadow": false,
      "progressLeft": 0,
      "playbackBarProgressBackgroundColorDirection": "vertical",
      "toolTipBorderColor": "#767676",
      "minHeight": 50,
      "toolTipFontWeight": "normal",
      "toolTipFontStyle": "normal",
      "playbackBarProgressBorderColor": "#000000",
      "toolTipOpacity": 1,
      "toolTipBorderRadius": 3,
      "progressBorderColor": "#000000",
      "progressBottom": 2,
      "toolTipBorderSize": 1,
      "toolTipPaddingLeft": 6,
      "toolTipDisplayTime": 600,
      "toolTipPaddingRight": 6,
      "progressHeight": 10,
      "progressBorderRadius": 0,
      "toolTipTextShadowBlurRadius": 3,
      "progressBarBackgroundColorDirection": "vertical",
      "toolTipPaddingTop": 4,
      "borderSize": 0,
      "toolTipTextShadowOpacity": 0,
      "borderRadius": 0,
      "playbackBarHeadBorderColor": "#000000",
      "transitionMode": "blending",
      "playbackBarBorderRadius": 0,
      "toolTipShadowSpread": 0,
      "playbackBarHeadBorderRadius": 0,
      "playbackBarHeadShadowHorizontalLength": 0,
      "paddingRight": 0,
      "height": "100%",
      "toolTipBackgroundColor": "#F6F6F6",
      "playbackBarHeadBackgroundColor": [
       "#111111",
       "#666666"
      ],
      "progressBarBorderRadius": 0,
      "toolTipShadowOpacity": 1,
      "playbackBarProgressBorderSize": 0,
      "playbackBarProgressBorderRadius": 0,
      "playbackBarBottom": 0,
      "progressBarBorderSize": 0,
      "progressOpacity": 1,
      "width": "100%",
      "progressRight": 0,
      "transitionDuration": 500,
      "minWidth": 100,
      "toolTipShadowVerticalLength": 0,
      "progressBorderSize": 0,
      "progressBackgroundColorDirection": "vertical",
      "playbackBarHeadShadowColor": "#000000",
      "paddingBottom": 0,
      "playbackBarBorderColor": "#FFFFFF",
      "toolTipShadowHorizontalLength": 0,
      "id": "viewer_uidA0CB2961_AA67_4655_41DE_31F37793BDC7",
      "toolTipFontSize": 12,
      "toolTipFontColor": "#606060",
      "playbackBarHeadBorderSize": 0,
      "progressBackgroundColorRatios": [
       0
      ],
      "playbackBarHeadBackgroundColorRatios": [
       0,
       1
      ],
      "playbackBarLeft": 0,
      "progressBarOpacity": 1,
      "playbackBarHeadShadowBlurRadius": 3,
      "playbackBarHeadWidth": 6,
      "playbackBarBackgroundColorDirection": "vertical",
      "playbackBarRight": 0,
      "playbackBarHeadHeight": 15,
      "playbackBarProgressBackgroundColor": [
       "#3399FF"
      ],
      "toolTipTextShadowColor": "#000000",
      "playbackBarHeadShadowOpacity": 0.7,
      "paddingLeft": 0,
      "paddingTop": 0,
      "progressBarBorderColor": "#000000"
     },
     "id": "viewer_uidA0CB2961_AA67_4655_41DE_31F37793BDC7PhotoAlbumPlayer",
     "buttonRestart": "this.IconButton_A8511662_A3B1_1EE6_41A7_364B7E322BA9"
    }
   }
  ]
 },
 "this.map_B01EDCA9_A3BF_F262_41E1_9F03BF9BE410",
 {
  "class": "PlayList",
  "id": "playList_A0D69961_AA67_4655_41DF_5E2C158B34D8",
  "items": [
   {
    "class": "MapPlayListItem",
    "player": "this.MapViewerMapPlayer",
    "media": "this.map_B01EDCA9_A3BF_F262_41E1_9F03BF9BE410",
    "begin": "this.MapViewerMapPlayer.set('movementMode', 'constrained')"
   }
  ]
 },
 {
  "class": "PlayList",
  "id": "playList_A0D6C961_AA67_4655_41D2_F4039B068945",
  "items": [
   {
    "class": "MapPlayListItem",
    "player": "this.MapViewerMapPlayer",
    "media": "this.map_B01EDCA9_A3BF_F262_41E1_9F03BF9BE410",
    "begin": "this.MapViewerMapPlayer.set('movementMode', 'constrained')"
   }
  ]
 },
 {
  "class": "PhotoAlbumPlayer",
  "buttonPause": "this.IconButton_A8514662_A3B1_1EE6_41D7_6CCD164CF7DF",
  "viewerArea": "this.MainViewer",
  "id": "MainViewerPhotoAlbumPlayer",
  "buttonRestart": "this.IconButton_A8511662_A3B1_1EE6_41A7_364B7E322BA9"
 },
 {
  "class": "PlayList",
  "id": "playList_A0D50961_AA67_4655_41A0_16B5206AE36B",
  "items": [
   {
    "class": "PhotoAlbumPlayListItem",
    "player": "this.MainViewerPhotoAlbumPlayer",
    "media": "this.album_A787B16C_AA35_FBCC_41DF_338CF7A43E18"
   }
  ]
 },
 {
  "class": "PlayList",
  "id": "playList_A0D51961_AA67_4655_41DB_3DEE3C7AB951",
  "items": [
   {
    "class": "PhotoAlbumPlayListItem",
    "player": "this.MainViewerPhotoAlbumPlayer",
    "media": "this.album_A4B0AB16_AA46_14AF_41CD_7C5D1CF32996"
   }
  ]
 },
 {
  "paddingLeft": 0,
  "closeButtonRollOverBackgroundColorRatios": [
   0
  ],
  "headerPaddingBottom": 5,
  "backgroundColor": [],
  "creationPolicy": "delayed",
  "class": "Window",
  "closeButtonIconLineWidth": 2,
  "scrollBarMargin": 2,
  "modal": true,
  "bodyBackgroundOpacity": 0,
  "headerBorderSize": 0,
  "bodyBackgroundColorRatios": [
   0,
   0.5,
   1
  ],
  "headerVerticalAlign": "middle",
  "footerBackgroundOpacity": 0,
  "headerBackgroundColorDirection": "vertical",
  "titleTextDecoration": "none",
  "bodyPaddingBottom": 0,
  "titleFontSize": 14,
  "layout": "vertical",
  "closeButtonRollOverBackgroundColor": [],
  "veilColorRatios": [
   0,
   1
  ],
  "scrollBarOpacity": 0.5,
  "title": "",
  "shadow": true,
  "titleFontWeight": "normal",
  "titleFontColor": "#000000",
  "titlePaddingTop": 5,
  "headerBorderColor": "#000000",
  "closeButtonPressedBackgroundColor": [],
  "closeButtonIconColor": "#B2B2B2",
  "scrollBarVisible": "rollOver",
  "minHeight": 20,
  "footerHeight": 5,
  "veilColor": [
   "#000000",
   "#000000"
  ],
  "bodyPaddingRight": 0,
  "shadowColor": "#000000",
  "hideEffect": {
   "class": "FadeOutEffect",
   "duration": 500,
   "easing": "cubic_in_out"
  },
  "verticalAlign": "middle",
  "closeButtonBackgroundColor": [],
  "closeButtonIconWidth": 20,
  "shadowBlurRadius": 6,
  "headerPaddingRight": 0,
  "borderSize": 0,
  "shadowOpacity": 0.5,
  "gap": 10,
  "children": [
   {
    "children": [
     "this.viewer_uidA67CC951_AA67_4675_41DE_8F396F76194B",
     {
      "children": [
       {
        "paddingLeft": 10,
        "borderRadius": 0,
        "backgroundColor": [
         "#000000"
        ],
        "backgroundColorDirection": "vertical",
        "class": "HTMLText",
        "backgroundColorRatios": [
         0
        ],
        "scrollBarMargin": 2,
        "paddingRight": 10,
        "width": "100%",
        "scrollBarOpacity": 0.5,
        "backgroundOpacity": 0.7,
        "minWidth": 0,
        "shadow": false,
        "visible": false,
        "scrollBarVisible": "rollOver",
        "paddingBottom": 5,
        "scrollBarColor": "#000000",
        "minHeight": 0,
        "id": "htmltext_A0C45961_AA67_4655_41E4_FC2F1AE3CC93",
        "html": "",
        "data": {
         "name": "HTMLText1040"
        },
        "hideEffect": {
         "class": "FadeOutEffect",
         "duration": 250,
         "easing": "cubic_in_out"
        },
        "showEffect": {
         "class": "FadeInEffect",
         "duration": 250,
         "easing": "cubic_in_out"
        },
        "scrollBarWidth": 10,
        "paddingTop": 5,
        "borderSize": 0
       }
      ],
      "paddingLeft": 0,
      "creationPolicy": "delayed",
      "borderRadius": 0,
      "gap": 10,
      "backgroundColor": [],
      "backgroundColorDirection": "vertical",
      "class": "Container",
      "scrollBarMargin": 2,
      "paddingRight": 0,
      "height": "30%",
      "horizontalAlign": "left",
      "backgroundColorRatios": [],
      "verticalAlign": "bottom",
      "layout": "vertical",
      "scrollBarOpacity": 0.5,
      "contentOpaque": true,
      "backgroundOpacity": 0.3,
      "minWidth": 20,
      "shadow": false,
      "bottom": 0,
      "scrollBarVisible": "rollOver",
      "overflow": "scroll",
      "paddingBottom": 0,
      "scrollBarColor": "#FFFFFF",
      "minHeight": 20,
      "data": {
       "name": "Container1039"
      },
      "left": 0,
      "paddingTop": 0,
      "scrollBarWidth": 7,
      "borderSize": 0,
      "right": 0
     },
     {
      "paddingLeft": 0,
      "borderRadius": 0,
      "class": "IconButton",
      "mode": "push",
      "paddingRight": 0,
      "horizontalAlign": "center",
      "click": "this.loadFromCurrentMediaPlayList(this.album_A787B16C_AA35_FBCC_41DF_338CF7A43E18_AlbumPlayList, -1)",
      "backgroundOpacity": 0,
      "minWidth": 0,
      "top": "45%",
      "cursor": "hand",
      "shadow": false,
      "visible": false,
      "paddingBottom": 0,
      "minHeight": 0,
      "id": "component_A0CFD961_AA67_4655_41D4_6D72F3BF895E",
      "data": {
       "name": "IconButton1041"
      },
      "iconURL": "skin/album_left.png",
      "hideEffect": {
       "class": "FadeOutEffect",
       "duration": 250,
       "easing": "cubic_in_out"
      },
      "verticalAlign": "middle",
      "showEffect": {
       "class": "FadeInEffect",
       "duration": 250,
       "easing": "cubic_in_out"
      },
      "left": 10,
      "transparencyActive": false,
      "paddingTop": 0,
      "borderSize": 0
     },
     {
      "paddingLeft": 0,
      "borderRadius": 0,
      "class": "IconButton",
      "mode": "push",
      "paddingRight": 0,
      "horizontalAlign": "center",
      "click": "this.loadFromCurrentMediaPlayList(this.album_A787B16C_AA35_FBCC_41DF_338CF7A43E18_AlbumPlayList, 1)",
      "backgroundOpacity": 0,
      "minWidth": 0,
      "top": "45%",
      "cursor": "hand",
      "shadow": false,
      "visible": false,
      "paddingBottom": 0,
      "minHeight": 0,
      "id": "component_A0CE2961_AA67_4655_41DA_E1F4956875C5",
      "data": {
       "name": "IconButton1042"
      },
      "iconURL": "skin/album_right.png",
      "hideEffect": {
       "class": "FadeOutEffect",
       "duration": 250,
       "easing": "cubic_in_out"
      },
      "verticalAlign": "middle",
      "showEffect": {
       "class": "FadeInEffect",
       "duration": 250,
       "easing": "cubic_in_out"
      },
      "transparencyActive": false,
      "paddingTop": 0,
      "borderSize": 0,
      "right": 10
     }
    ],
    "paddingLeft": 0,
    "creationPolicy": "delayed",
    "borderRadius": 0,
    "gap": 10,
    "backgroundColor": [],
    "backgroundColorDirection": "vertical",
    "class": "Container",
    "backgroundColorRatios": [],
    "scrollBarMargin": 2,
    "paddingRight": 0,
    "height": "100%",
    "horizontalAlign": "left",
    "width": "100%",
    "layout": "absolute",
    "scrollBarOpacity": 0.5,
    "contentOpaque": false,
    "backgroundOpacity": 0.3,
    "minWidth": 20,
    "shadow": false,
    "scrollBarVisible": "rollOver",
    "overflow": "scroll",
    "paddingBottom": 0,
    "scrollBarColor": "#000000",
    "minHeight": 20,
    "id": "container_A679E951_AA67_4675_41E0_1B03778B7CAB",
    "data": {
     "name": "Container1038"
    },
    "verticalAlign": "top",
    "paddingTop": 0,
    "scrollBarWidth": 10,
    "borderSize": 0
   }
  ],
  "closeButtonIconHeight": 20,
  "veilShowEffect": {
   "class": "FadeInEffect",
   "duration": 500,
   "easing": "cubic_in_out"
  },
  "bodyPaddingLeft": 0,
  "bodyBackgroundColor": [
   "#FFFFFF",
   "#DDDDDD",
   "#FFFFFF"
  ],
  "veilHideEffect": {
   "class": "FadeOutEffect",
   "duration": 500,
   "easing": "cubic_in_out"
  },
  "closeButtonPressedIconLineWidth": 3,
  "borderRadius": 5,
  "veilColorDirection": "horizontal",
  "backgroundColorDirection": "vertical",
  "horizontalAlign": "center",
  "shadowSpread": 1,
  "backgroundColorRatios": [],
  "width": 400,
  "headerBackgroundOpacity": 0,
  "paddingRight": 0,
  "height": 600,
  "closeButtonBorderRadius": 11,
  "headerPaddingTop": 10,
  "titlePaddingLeft": 5,
  "headerBackgroundColorRatios": [
   0,
   0.1,
   1
  ],
  "veilOpacity": 0.4,
  "shadowVerticalLength": 0,
  "titleFontFamily": "Arial",
  "closeButtonRollOverIconColor": "#FFFFFF",
  "contentOpaque": false,
  "backgroundOpacity": 1,
  "minWidth": 20,
  "overflow": "scroll",
  "headerBackgroundColor": [
   "#DDDDDD",
   "#EEEEEE",
   "#FFFFFF"
  ],
  "titleFontStyle": "normal",
  "paddingBottom": 0,
  "scrollBarColor": "#000000",
  "showEffect": {
   "class": "FadeInEffect",
   "duration": 500,
   "easing": "cubic_in_out"
  },
  "closeButtonPressedBackgroundColorRatios": [
   0
  ],
  "id": "window_BAFA255D_AA35_7BCC_41DC_02D1D10694B9",
  "close": "this.playList_A67D9951_AA67_4675_41DF_CA666362D6B2.set('selectedIndex', -1);",
  "closeButtonPressedIconColor": "#FFFFFF",
  "data": {
   "name": "Window3523"
  },
  "footerBackgroundColor": [
   "#FFFFFF",
   "#EEEEEE",
   "#DDDDDD"
  ],
  "headerPaddingLeft": 10,
  "bodyPaddingTop": 0,
  "footerBackgroundColorDirection": "vertical",
  "shadowHorizontalLength": 3,
  "titlePaddingRight": 5,
  "footerBackgroundColorRatios": [
   0,
   0.9,
   1
  ],
  "titlePaddingBottom": 5,
  "scrollBarWidth": 10,
  "paddingTop": 0,
  "closeButtonBackgroundColorRatios": [],
  "bodyBackgroundColorDirection": "vertical"
 },
 {
  "paddingLeft": 0,
  "closeButtonRollOverBackgroundColorRatios": [
   0
  ],
  "headerPaddingBottom": 5,
  "backgroundColor": [],
  "creationPolicy": "delayed",
  "class": "Window",
  "closeButtonIconLineWidth": 2,
  "scrollBarMargin": 2,
  "modal": true,
  "bodyBackgroundOpacity": 0,
  "headerBorderSize": 0,
  "bodyBackgroundColorRatios": [
   0,
   0.5,
   1
  ],
  "headerVerticalAlign": "middle",
  "footerBackgroundOpacity": 0,
  "headerBackgroundColorDirection": "vertical",
  "titleTextDecoration": "none",
  "bodyPaddingBottom": 0,
  "titleFontSize": 14,
  "layout": "vertical",
  "closeButtonRollOverBackgroundColor": [],
  "veilColorRatios": [
   0,
   1
  ],
  "scrollBarOpacity": 0.5,
  "title": "",
  "shadow": true,
  "titleFontWeight": "normal",
  "titleFontColor": "#000000",
  "titlePaddingTop": 5,
  "headerBorderColor": "#000000",
  "closeButtonPressedBackgroundColor": [],
  "closeButtonIconColor": "#B2B2B2",
  "scrollBarVisible": "rollOver",
  "minHeight": 20,
  "footerHeight": 5,
  "veilColor": [
   "#000000",
   "#000000"
  ],
  "bodyPaddingRight": 0,
  "shadowColor": "#000000",
  "hideEffect": {
   "class": "FadeOutEffect",
   "duration": 500,
   "easing": "cubic_in_out"
  },
  "verticalAlign": "middle",
  "closeButtonBackgroundColor": [],
  "closeButtonIconWidth": 20,
  "shadowBlurRadius": 6,
  "headerPaddingRight": 0,
  "borderSize": 0,
  "shadowOpacity": 0.5,
  "gap": 10,
  "children": [
   {
    "children": [
     "this.viewer_uidA0CB2961_AA67_4655_41DE_31F37793BDC7",
     {
      "children": [
       {
        "paddingLeft": 10,
        "borderRadius": 0,
        "backgroundColor": [
         "#000000"
        ],
        "backgroundColorDirection": "vertical",
        "class": "HTMLText",
        "backgroundColorRatios": [
         0
        ],
        "scrollBarMargin": 2,
        "paddingRight": 10,
        "width": "100%",
        "scrollBarOpacity": 0.5,
        "backgroundOpacity": 0.7,
        "minWidth": 0,
        "shadow": false,
        "visible": false,
        "scrollBarVisible": "rollOver",
        "paddingBottom": 5,
        "scrollBarColor": "#000000",
        "minHeight": 0,
        "id": "htmltext_A0C93961_AA67_4655_41BF_37147011086F",
        "html": "",
        "data": {
         "name": "HTMLText1046"
        },
        "hideEffect": {
         "class": "FadeOutEffect",
         "duration": 250,
         "easing": "cubic_in_out"
        },
        "showEffect": {
         "class": "FadeInEffect",
         "duration": 250,
         "easing": "cubic_in_out"
        },
        "scrollBarWidth": 10,
        "paddingTop": 5,
        "borderSize": 0
       }
      ],
      "paddingLeft": 0,
      "creationPolicy": "delayed",
      "borderRadius": 0,
      "gap": 10,
      "backgroundColor": [],
      "backgroundColorDirection": "vertical",
      "class": "Container",
      "scrollBarMargin": 2,
      "paddingRight": 0,
      "height": "30%",
      "horizontalAlign": "left",
      "backgroundColorRatios": [],
      "verticalAlign": "bottom",
      "layout": "vertical",
      "scrollBarOpacity": 0.5,
      "contentOpaque": true,
      "backgroundOpacity": 0.3,
      "minWidth": 20,
      "shadow": false,
      "bottom": 0,
      "scrollBarVisible": "rollOver",
      "overflow": "scroll",
      "paddingBottom": 0,
      "scrollBarColor": "#FFFFFF",
      "minHeight": 20,
      "data": {
       "name": "Container1045"
      },
      "left": 0,
      "paddingTop": 0,
      "scrollBarWidth": 7,
      "borderSize": 0,
      "right": 0
     },
     {
      "paddingLeft": 0,
      "borderRadius": 0,
      "class": "IconButton",
      "mode": "push",
      "paddingRight": 0,
      "horizontalAlign": "center",
      "click": "this.loadFromCurrentMediaPlayList(this.album_A4B0AB16_AA46_14AF_41CD_7C5D1CF32996_AlbumPlayList, -1)",
      "backgroundOpacity": 0,
      "minWidth": 0,
      "top": "45%",
      "cursor": "hand",
      "shadow": false,
      "visible": false,
      "paddingBottom": 0,
      "minHeight": 0,
      "id": "component_A0C96961_AA67_4655_41D4_983530674434",
      "data": {
       "name": "IconButton1047"
      },
      "iconURL": "skin/album_left.png",
      "hideEffect": {
       "class": "FadeOutEffect",
       "duration": 250,
       "easing": "cubic_in_out"
      },
      "verticalAlign": "middle",
      "showEffect": {
       "class": "FadeInEffect",
       "duration": 250,
       "easing": "cubic_in_out"
      },
      "left": 10,
      "transparencyActive": false,
      "paddingTop": 0,
      "borderSize": 0
     },
     {
      "paddingLeft": 0,
      "borderRadius": 0,
      "class": "IconButton",
      "mode": "push",
      "paddingRight": 0,
      "horizontalAlign": "center",
      "click": "this.loadFromCurrentMediaPlayList(this.album_A4B0AB16_AA46_14AF_41CD_7C5D1CF32996_AlbumPlayList, 1)",
      "backgroundOpacity": 0,
      "minWidth": 0,
      "top": "45%",
      "cursor": "hand",
      "shadow": false,
      "visible": false,
      "paddingBottom": 0,
      "minHeight": 0,
      "id": "component_A0C97961_AA67_4655_41E0_36537DAC7107",
      "data": {
       "name": "IconButton1048"
      },
      "iconURL": "skin/album_right.png",
      "hideEffect": {
       "class": "FadeOutEffect",
       "duration": 250,
       "easing": "cubic_in_out"
      },
      "verticalAlign": "middle",
      "showEffect": {
       "class": "FadeInEffect",
       "duration": 250,
       "easing": "cubic_in_out"
      },
      "transparencyActive": false,
      "paddingTop": 0,
      "borderSize": 0,
      "right": 10
     }
    ],
    "paddingLeft": 0,
    "creationPolicy": "delayed",
    "borderRadius": 0,
    "gap": 10,
    "backgroundColor": [],
    "backgroundColorDirection": "vertical",
    "class": "Container",
    "backgroundColorRatios": [],
    "scrollBarMargin": 2,
    "paddingRight": 0,
    "height": "100%",
    "horizontalAlign": "left",
    "width": "100%",
    "layout": "absolute",
    "scrollBarOpacity": 0.5,
    "contentOpaque": false,
    "backgroundOpacity": 0.3,
    "minWidth": 20,
    "shadow": false,
    "scrollBarVisible": "rollOver",
    "overflow": "scroll",
    "paddingBottom": 0,
    "scrollBarColor": "#000000",
    "minHeight": 20,
    "id": "container_A0CAF961_AA67_4655_4195_D428B11F2F3D",
    "data": {
     "name": "Container1044"
    },
    "verticalAlign": "top",
    "paddingTop": 0,
    "scrollBarWidth": 10,
    "borderSize": 0
   }
  ],
  "closeButtonIconHeight": 20,
  "veilShowEffect": {
   "class": "FadeInEffect",
   "duration": 500,
   "easing": "cubic_in_out"
  },
  "bodyPaddingLeft": 0,
  "bodyBackgroundColor": [
   "#FFFFFF",
   "#DDDDDD",
   "#FFFFFF"
  ],
  "veilHideEffect": {
   "class": "FadeOutEffect",
   "duration": 500,
   "easing": "cubic_in_out"
  },
  "closeButtonPressedIconLineWidth": 3,
  "borderRadius": 5,
  "veilColorDirection": "horizontal",
  "backgroundColorDirection": "vertical",
  "horizontalAlign": "center",
  "shadowSpread": 1,
  "backgroundColorRatios": [],
  "width": 400,
  "headerBackgroundOpacity": 0,
  "paddingRight": 0,
  "height": 600,
  "closeButtonBorderRadius": 11,
  "headerPaddingTop": 10,
  "titlePaddingLeft": 5,
  "headerBackgroundColorRatios": [
   0,
   0.1,
   1
  ],
  "veilOpacity": 0.4,
  "shadowVerticalLength": 0,
  "titleFontFamily": "Arial",
  "closeButtonRollOverIconColor": "#FFFFFF",
  "contentOpaque": false,
  "backgroundOpacity": 1,
  "minWidth": 20,
  "overflow": "scroll",
  "headerBackgroundColor": [
   "#DDDDDD",
   "#EEEEEE",
   "#FFFFFF"
  ],
  "titleFontStyle": "normal",
  "paddingBottom": 0,
  "scrollBarColor": "#000000",
  "showEffect": {
   "class": "FadeInEffect",
   "duration": 500,
   "easing": "cubic_in_out"
  },
  "closeButtonPressedBackgroundColorRatios": [
   0
  ],
  "id": "window_A4F7D21B_AA42_14A6_41C9_FB61AEE7CB5E",
  "close": "this.playList_A0CCF961_AA67_4655_41BD_3110639426FC.set('selectedIndex', -1);",
  "closeButtonPressedIconColor": "#FFFFFF",
  "data": {
   "name": "Window4250"
  },
  "footerBackgroundColor": [
   "#FFFFFF",
   "#EEEEEE",
   "#DDDDDD"
  ],
  "headerPaddingLeft": 10,
  "bodyPaddingTop": 0,
  "footerBackgroundColorDirection": "vertical",
  "shadowHorizontalLength": 3,
  "titlePaddingRight": 5,
  "footerBackgroundColorRatios": [
   0,
   0.9,
   1
  ],
  "titlePaddingBottom": 5,
  "scrollBarWidth": 10,
  "paddingTop": 0,
  "closeButtonBackgroundColorRatios": [],
  "bodyBackgroundColorDirection": "vertical"
 },
 {
  "class": "PanoramaCamera",
  "id": "camera_A0872981_AA67_46D5_41D1_823F718C5CE7",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "yaw": -168.85,
   "pitch": 0
  },
  "automaticZoomSpeed": 10,
  "initialSequence": {
   "movements": [
    {
     "class": "DistancePanoramaCameraMovement",
     "yawDelta": 18.5,
     "easing": "cubic_in",
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "yawDelta": 323,
     "easing": "linear",
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "yawDelta": 18.5,
     "easing": "cubic_out",
     "yawSpeed": 7.96
    }
   ],
   "restartMovementOnUserInteraction": false,
   "class": "PanoramaCameraSequence"
  }
 },
 {
  "class": "PanoramaCamera",
  "id": "camera_A08EB981_AA67_46D5_41D6_A51E025EDC50",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "yaw": -56.08,
   "pitch": 0
  },
  "automaticZoomSpeed": 10,
  "initialSequence": {
   "movements": [
    {
     "class": "DistancePanoramaCameraMovement",
     "yawDelta": 18.5,
     "easing": "cubic_in",
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "yawDelta": 323,
     "easing": "linear",
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "yawDelta": 18.5,
     "easing": "cubic_out",
     "yawSpeed": 7.96
    }
   ],
   "restartMovementOnUserInteraction": false,
   "class": "PanoramaCameraSequence"
  }
 },
 {
  "class": "PanoramaCamera",
  "id": "camera_A0934990_AA67_46F4_419C_069A80CC10BC",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "yaw": 40.84,
   "pitch": 0
  },
  "automaticZoomSpeed": 10,
  "initialSequence": {
   "movements": [
    {
     "class": "DistancePanoramaCameraMovement",
     "yawDelta": 18.5,
     "easing": "cubic_in",
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "yawDelta": 323,
     "easing": "linear",
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "yawDelta": 18.5,
     "easing": "cubic_out",
     "yawSpeed": 7.96
    }
   ],
   "restartMovementOnUserInteraction": false,
   "class": "PanoramaCameraSequence"
  }
 },
 {
  "class": "PanoramaCamera",
  "id": "camera_A0991990_AA67_46F4_41DA_6D56DC931F8B",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "yaw": -85.42,
   "hfov": 120,
   "pitch": 0
  },
  "automaticZoomSpeed": 10,
  "initialSequence": {
   "movements": [
    {
     "class": "DistancePanoramaCameraMovement",
     "yawDelta": 18.5,
     "easing": "cubic_in",
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "yawDelta": 323,
     "easing": "linear",
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "yawDelta": 18.5,
     "easing": "cubic_out",
     "yawSpeed": 7.96
    }
   ],
   "restartMovementOnUserInteraction": false,
   "class": "PanoramaCameraSequence"
  }
 },
 {
  "class": "PanoramaCamera",
  "id": "camera_A16E5990_AA67_46F4_41E0_7700583C1CDC",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "yaw": 102.19,
   "pitch": 0
  },
  "automaticZoomSpeed": 10,
  "initialSequence": {
   "movements": [
    {
     "class": "DistancePanoramaCameraMovement",
     "yawDelta": 18.5,
     "easing": "cubic_in",
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "yawDelta": 323,
     "easing": "linear",
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "yawDelta": 18.5,
     "easing": "cubic_out",
     "yawSpeed": 7.96
    }
   ],
   "restartMovementOnUserInteraction": false,
   "class": "PanoramaCameraSequence"
  }
 },
 {
  "class": "PanoramaCamera",
  "id": "camera_A173C9A0_AA67_46D4_41DE_85F0E76E9FB5",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "yaw": 10.59,
   "hfov": 120,
   "pitch": 0
  },
  "automaticZoomSpeed": 10,
  "initialSequence": {
   "movements": [
    {
     "class": "DistancePanoramaCameraMovement",
     "yawDelta": 18.5,
     "easing": "cubic_in",
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "yawDelta": 323,
     "easing": "linear",
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "yawDelta": 18.5,
     "easing": "cubic_out",
     "yawSpeed": 7.96
    }
   ],
   "restartMovementOnUserInteraction": false,
   "class": "PanoramaCameraSequence"
  }
 },
 {
  "class": "PanoramaCamera",
  "id": "camera_A17889A0_AA67_46D4_41D3_42554B7C360F",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "yaw": -164.1,
   "pitch": 0
  },
  "automaticZoomSpeed": 10,
  "initialSequence": {
   "movements": [
    {
     "class": "DistancePanoramaCameraMovement",
     "yawDelta": 18.5,
     "easing": "cubic_in",
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "yawDelta": 323,
     "easing": "linear",
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "yawDelta": 18.5,
     "easing": "cubic_out",
     "yawSpeed": 7.96
    }
   ],
   "restartMovementOnUserInteraction": false,
   "class": "PanoramaCameraSequence"
  }
 },
 {
  "class": "PanoramaCamera",
  "id": "camera_A14A49A0_AA67_46D4_41DB_0F84383831B3",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "yaw": 5.18,
   "pitch": 0
  },
  "automaticZoomSpeed": 10,
  "initialSequence": {
   "movements": [
    {
     "class": "DistancePanoramaCameraMovement",
     "yawDelta": 18.5,
     "easing": "cubic_in",
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "yawDelta": 323,
     "easing": "linear",
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "yawDelta": 18.5,
     "easing": "cubic_out",
     "yawSpeed": 7.96
    }
   ],
   "restartMovementOnUserInteraction": false,
   "class": "PanoramaCameraSequence"
  }
 },
 {
  "class": "PanoramaCamera",
  "id": "camera_A15DA9B0_AA67_4633_41E4_CB800C1C7514",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "yaw": 93.85,
   "pitch": 0
  },
  "automaticZoomSpeed": 10,
  "initialSequence": {
   "movements": [
    {
     "class": "DistancePanoramaCameraMovement",
     "yawDelta": 18.5,
     "easing": "cubic_in",
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "yawDelta": 323,
     "easing": "linear",
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "yawDelta": 18.5,
     "easing": "cubic_out",
     "yawSpeed": 7.96
    }
   ],
   "restartMovementOnUserInteraction": false,
   "class": "PanoramaCameraSequence"
  }
 },
 {
  "class": "PanoramaCamera",
  "id": "camera_A12FD9B0_AA67_4633_41DE_7790EFC2893D",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "yaw": 17.73,
   "hfov": 120,
   "pitch": 0
  },
  "automaticZoomSpeed": 10,
  "initialSequence": {
   "movements": [
    {
     "class": "DistancePanoramaCameraMovement",
     "yawDelta": 18.5,
     "easing": "cubic_in",
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "yawDelta": 323,
     "easing": "linear",
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "yawDelta": 18.5,
     "easing": "cubic_out",
     "yawSpeed": 7.96
    }
   ],
   "restartMovementOnUserInteraction": false,
   "class": "PanoramaCameraSequence"
  }
 },
 {
  "class": "PanoramaCamera",
  "id": "camera_A132E9B0_AA67_4633_41C4_0EB5E3E57C22",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "yaw": 1.48,
   "pitch": 0
  },
  "automaticZoomSpeed": 10,
  "initialSequence": {
   "movements": [
    {
     "class": "DistancePanoramaCameraMovement",
     "yawDelta": 18.5,
     "easing": "cubic_in",
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "yawDelta": 323,
     "easing": "linear",
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "yawDelta": 18.5,
     "easing": "cubic_out",
     "yawSpeed": 7.96
    }
   ],
   "restartMovementOnUserInteraction": false,
   "class": "PanoramaCameraSequence"
  }
 },
 {
  "class": "PanoramaCamera",
  "id": "camera_A10359C0_AA67_4653_41E3_DA2EC13E00B0",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "yaw": 15.89,
   "hfov": 120,
   "pitch": 0
  },
  "automaticZoomSpeed": 10,
  "initialSequence": {
   "movements": [
    {
     "class": "DistancePanoramaCameraMovement",
     "yawDelta": 18.5,
     "easing": "cubic_in",
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "yawDelta": 323,
     "easing": "linear",
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "yawDelta": 18.5,
     "easing": "cubic_out",
     "yawSpeed": 7.96
    }
   ],
   "restartMovementOnUserInteraction": false,
   "class": "PanoramaCameraSequence"
  }
 },
 {
  "class": "PanoramaCamera",
  "id": "camera_A11429C0_AA67_4653_41D8_6E94ECAC0E10",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "yaw": 133.75,
   "pitch": 0
  },
  "automaticZoomSpeed": 10,
  "initialSequence": {
   "movements": [
    {
     "class": "DistancePanoramaCameraMovement",
     "yawDelta": 18.5,
     "easing": "cubic_in",
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "yawDelta": 323,
     "easing": "linear",
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "yawDelta": 18.5,
     "easing": "cubic_out",
     "yawSpeed": 7.96
    }
   ],
   "restartMovementOnUserInteraction": false,
   "class": "PanoramaCameraSequence"
  }
 },
 {
  "class": "PanoramaCamera",
  "id": "camera_A1E719D0_AA67_4673_41C1_52BC9B30C9D1",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "yaw": -140.33,
   "hfov": 120,
   "pitch": 0
  },
  "automaticZoomSpeed": 10,
  "initialSequence": {
   "movements": [
    {
     "class": "DistancePanoramaCameraMovement",
     "yawDelta": 18.5,
     "easing": "cubic_in",
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "yawDelta": 323,
     "easing": "linear",
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "yawDelta": 18.5,
     "easing": "cubic_out",
     "yawSpeed": 7.96
    }
   ],
   "restartMovementOnUserInteraction": false,
   "class": "PanoramaCameraSequence"
  }
 },
 {
  "class": "PanoramaCamera",
  "id": "camera_A1E999D0_AA67_4673_41C8_D02C7A00079D",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "yaw": 149.71,
   "pitch": 0
  },
  "automaticZoomSpeed": 10,
  "initialSequence": {
   "movements": [
    {
     "class": "DistancePanoramaCameraMovement",
     "yawDelta": 18.5,
     "easing": "cubic_in",
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "yawDelta": 323,
     "easing": "linear",
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "yawDelta": 18.5,
     "easing": "cubic_out",
     "yawSpeed": 7.96
    }
   ],
   "restartMovementOnUserInteraction": false,
   "class": "PanoramaCameraSequence"
  }
 },
 {
  "class": "PanoramaCamera",
  "id": "camera_A1FC99D0_AA67_4673_41D5_3ED44A78F757",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "yaw": -128.13,
   "pitch": 0
  },
  "automaticZoomSpeed": 10,
  "initialSequence": {
   "movements": [
    {
     "class": "DistancePanoramaCameraMovement",
     "yawDelta": 18.5,
     "easing": "cubic_in",
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "yawDelta": 323,
     "easing": "linear",
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "yawDelta": 18.5,
     "easing": "cubic_out",
     "yawSpeed": 7.96
    }
   ],
   "restartMovementOnUserInteraction": false,
   "class": "PanoramaCameraSequence"
  }
 },
 {
  "class": "PanoramaCamera",
  "id": "camera_A1CD49E0_AA67_4653_41CF_8993460F8BB1",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "yaw": -163.2,
   "pitch": 0
  },
  "automaticZoomSpeed": 10,
  "initialSequence": {
   "movements": [
    {
     "class": "DistancePanoramaCameraMovement",
     "yawDelta": 18.5,
     "easing": "cubic_in",
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "yawDelta": 323,
     "easing": "linear",
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "yawDelta": 18.5,
     "easing": "cubic_out",
     "yawSpeed": 7.96
    }
   ],
   "restartMovementOnUserInteraction": false,
   "class": "PanoramaCameraSequence"
  }
 },
 {
  "class": "PanoramaCamera",
  "id": "camera_A1D089E0_AA67_4653_41DA_253DEDD37573",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "yaw": 65.05,
   "pitch": 0
  },
  "automaticZoomSpeed": 10,
  "initialSequence": {
   "movements": [
    {
     "class": "DistancePanoramaCameraMovement",
     "yawDelta": 18.5,
     "easing": "cubic_in",
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "yawDelta": 323,
     "easing": "linear",
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "yawDelta": 18.5,
     "easing": "cubic_out",
     "yawSpeed": 7.96
    }
   ],
   "restartMovementOnUserInteraction": false,
   "class": "PanoramaCameraSequence"
  }
 },
 {
  "class": "PanoramaCamera",
  "id": "camera_A1A179F0_AA67_4633_41C8_A1F0A3F0DB6E",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "yaw": 53,
   "pitch": 0
  },
  "automaticZoomSpeed": 10,
  "initialSequence": {
   "movements": [
    {
     "class": "DistancePanoramaCameraMovement",
     "yawDelta": 18.5,
     "easing": "cubic_in",
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "yawDelta": 323,
     "easing": "linear",
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "yawDelta": 18.5,
     "easing": "cubic_out",
     "yawSpeed": 7.96
    }
   ],
   "restartMovementOnUserInteraction": false,
   "class": "PanoramaCameraSequence"
  }
 },
 {
  "class": "PanoramaCamera",
  "id": "camera_A1B23A00_AA67_45D3_41E3_3697C945D774",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "yaw": -148.82,
   "pitch": 0
  },
  "automaticZoomSpeed": 10,
  "initialSequence": {
   "movements": [
    {
     "class": "DistancePanoramaCameraMovement",
     "yawDelta": 18.5,
     "easing": "cubic_in",
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "yawDelta": 323,
     "easing": "linear",
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "yawDelta": 18.5,
     "easing": "cubic_out",
     "yawSpeed": 7.96
    }
   ],
   "restartMovementOnUserInteraction": false,
   "class": "PanoramaCameraSequence"
  }
 },
 {
  "class": "PanoramaCamera",
  "id": "camera_A1857A10_AA67_45F3_41C1_BB0B67D4387F",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "yaw": 149.91,
   "pitch": 0
  },
  "automaticZoomSpeed": 10,
  "initialSequence": {
   "movements": [
    {
     "class": "DistancePanoramaCameraMovement",
     "yawDelta": 18.5,
     "easing": "cubic_in",
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "yawDelta": 323,
     "easing": "linear",
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "yawDelta": 18.5,
     "easing": "cubic_out",
     "yawSpeed": 7.96
    }
   ],
   "restartMovementOnUserInteraction": false,
   "class": "PanoramaCameraSequence"
  }
 },
 {
  "class": "PanoramaCamera",
  "id": "camera_A197CA10_AA67_45F3_41D1_E87240A0C4BE",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "yaw": 70.85,
   "hfov": 120,
   "pitch": 0
  },
  "automaticZoomSpeed": 10,
  "initialSequence": {
   "movements": [
    {
     "class": "DistancePanoramaCameraMovement",
     "yawDelta": 18.5,
     "easing": "cubic_in",
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "yawDelta": 323,
     "easing": "linear",
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "yawDelta": 18.5,
     "easing": "cubic_out",
     "yawSpeed": 7.96
    }
   ],
   "restartMovementOnUserInteraction": false,
   "class": "PanoramaCameraSequence"
  }
 },
 {
  "class": "PanoramaCamera",
  "id": "camera_A1991A20_AA67_45D3_41D1_EA37119A85E6",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "yaw": 92.04,
   "pitch": 0
  },
  "automaticZoomSpeed": 10,
  "initialSequence": {
   "movements": [
    {
     "class": "DistancePanoramaCameraMovement",
     "yawDelta": 18.5,
     "easing": "cubic_in",
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "yawDelta": 323,
     "easing": "linear",
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "yawDelta": 18.5,
     "easing": "cubic_out",
     "yawSpeed": 7.96
    }
   ],
   "restartMovementOnUserInteraction": false,
   "class": "PanoramaCameraSequence"
  }
 },
 {
  "class": "PanoramaCamera",
  "id": "camera_A66A0A30_AA67_5A33_4166_6A6ED4791E80",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "yaw": 42.12,
   "pitch": 0
  },
  "automaticZoomSpeed": 10,
  "initialSequence": {
   "movements": [
    {
     "class": "DistancePanoramaCameraMovement",
     "yawDelta": 18.5,
     "easing": "cubic_in",
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "yawDelta": 323,
     "easing": "linear",
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "yawDelta": 18.5,
     "easing": "cubic_out",
     "yawSpeed": 7.96
    }
   ],
   "restartMovementOnUserInteraction": false,
   "class": "PanoramaCameraSequence"
  }
 },
 {
  "class": "PanoramaCamera",
  "id": "camera_A67D5A30_AA67_5A33_41B6_FD861965003B",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "yaw": -86.12,
   "pitch": 0
  },
  "automaticZoomSpeed": 10,
  "initialSequence": {
   "movements": [
    {
     "class": "DistancePanoramaCameraMovement",
     "yawDelta": 18.5,
     "easing": "cubic_in",
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "yawDelta": 323,
     "easing": "linear",
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "yawDelta": 18.5,
     "easing": "cubic_out",
     "yawSpeed": 7.96
    }
   ],
   "restartMovementOnUserInteraction": false,
   "class": "PanoramaCameraSequence"
  }
 },
 {
  "class": "PanoramaCamera",
  "id": "camera_A64E9A40_AA67_5A53_41A8_E7CF22D2DA03",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "yaw": -128.22,
   "pitch": 0
  },
  "automaticZoomSpeed": 10,
  "initialSequence": {
   "movements": [
    {
     "class": "DistancePanoramaCameraMovement",
     "yawDelta": 18.5,
     "easing": "cubic_in",
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "yawDelta": 323,
     "easing": "linear",
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "yawDelta": 18.5,
     "easing": "cubic_out",
     "yawSpeed": 7.96
    }
   ],
   "restartMovementOnUserInteraction": false,
   "class": "PanoramaCameraSequence"
  }
 }
], "children": [
 {
  "progressBarBackgroundColorRatios": [
   0
  ],
  "playbackBarOpacity": 1,
  "toolTipShadowBlurRadius": 3,
  "toolTipShadowColor": "#333333",
  "class": "ViewerArea",
  "playbackBarBorderSize": 0,
  "playbackBarHeight": 10,
  "playbackBarBackgroundColor": [
   "#FFFFFF"
  ],
  "playbackBarBackgroundOpacity": 1,
  "progressBackgroundOpacity": 1,
  "playbackBarProgressOpacity": 1,
  "playbackBarHeadOpacity": 1,
  "playbackBarHeadShadow": true,
  "playbackBarHeadBackgroundColorDirection": "vertical",
  "progressBackgroundColor": [
   "#FFFFFF"
  ],
  "playbackBarHeadShadowVerticalLength": 0,
  "progressBarBackgroundColor": [
   "#3399FF"
  ],
  "playbackBarProgressBackgroundColorRatios": [
   0
  ],
  "toolTipPaddingBottom": 4,
  "toolTipFontFamily": "Arial",
  "shadow": false,
  "progressLeft": 0,
  "playbackBarProgressBackgroundColorDirection": "vertical",
  "toolTipBorderColor": "#767676",
  "minHeight": 50,
  "toolTipFontWeight": "normal",
  "toolTipFontStyle": "normal",
  "playbackBarProgressBorderColor": "#000000",
  "toolTipOpacity": 1,
  "toolTipBorderRadius": 3,
  "progressBorderColor": "#000000",
  "progressBottom": 0,
  "toolTipBorderSize": 1,
  "toolTipPaddingLeft": 6,
  "toolTipDisplayTime": 600,
  "toolTipPaddingRight": 6,
  "progressHeight": 10,
  "progressBorderRadius": 0,
  "toolTipTextShadowBlurRadius": 3,
  "progressBarBackgroundColorDirection": "vertical",
  "toolTipPaddingTop": 4,
  "borderSize": 0,
  "toolTipTextShadowOpacity": 0,
  "borderRadius": 0,
  "playbackBarHeadBorderColor": "#000000",
  "transitionMode": "blending",
  "playbackBarBorderRadius": 0,
  "toolTipShadowSpread": 0,
  "playbackBarHeadBorderRadius": 0,
  "playbackBarHeadShadowHorizontalLength": 0,
  "paddingRight": 0,
  "height": "100%",
  "toolTipBackgroundColor": "#F6F6F6",
  "playbackBarHeadBackgroundColor": [
   "#111111",
   "#666666"
  ],
  "progressBarBorderRadius": 0,
  "toolTipShadowOpacity": 1,
  "playbackBarProgressBorderSize": 0,
  "playbackBarProgressBorderRadius": 0,
  "playbackBarBottom": 5,
  "progressBarBorderSize": 0,
  "progressOpacity": 1,
  "width": "100%",
  "progressRight": 0,
  "transitionDuration": 500,
  "minWidth": 100,
  "toolTipShadowVerticalLength": 0,
  "progressBorderSize": 0,
  "progressBackgroundColorDirection": "vertical",
  "top": 0,
  "playbackBarHeadShadowColor": "#000000",
  "paddingBottom": 0,
  "playbackBarBorderColor": "#FFFFFF",
  "toolTipShadowHorizontalLength": 0,
  "id": "MainViewer",
  "toolTipFontSize": 12,
  "toolTipFontColor": "#606060",
  "playbackBarHeadBorderSize": 0,
  "progressBackgroundColorRatios": [
   0
  ],
  "playbackBarHeadBackgroundColorRatios": [
   0,
   1
  ],
  "playbackBarLeft": 0,
  "progressBarOpacity": 1,
  "playbackBarHeadShadowBlurRadius": 3,
  "playbackBarHeadWidth": 6,
  "playbackBarBackgroundColorDirection": "vertical",
  "left": 0,
  "playbackBarRight": 0,
  "playbackBarHeadHeight": 15,
  "playbackBarProgressBackgroundColor": [
   "#3399FF"
  ],
  "toolTipTextShadowColor": "#000000",
  "playbackBarHeadShadowOpacity": 0.7,
  "paddingLeft": 0,
  "paddingTop": 0,
  "progressBarBorderColor": "#000000"
 },
 {
  "children": [
   "this.IconButton_A851E662_A3B1_1EE6_41D9_51B3B5FF3E8F",
   "this.IconButton_A8511662_A3B1_1EE6_41A7_364B7E322BA9",
   "this.IconButton_A8510662_A3B1_1EE6_41B0_21DA8EF207CE",
   "this.IconButton_A8513662_A3B1_1EE6_41D2_3EA76C81BAB0",
   {
    "children": [
     "this.IconButton_A8515662_A3B1_1EE6_41DC_07BC57E5C1B0",
     "this.IconButton_A8514662_A3B1_1EE6_41D7_6CCD164CF7DF",
     "this.IconButton_A8516662_A3B1_1EE6_41D5_C466AEA1C9C2"
    ],
    "paddingLeft": 0,
    "creationPolicy": "delayed",
    "borderRadius": 0,
    "class": "Container",
    "width": 40,
    "scrollBarMargin": 2,
    "paddingRight": 0,
    "height": "100%",
    "horizontalAlign": "center",
    "layout": "vertical",
    "scrollBarOpacity": 0.5,
    "contentOpaque": false,
    "backgroundOpacity": 0,
    "minWidth": 20,
    "shadow": false,
    "scrollBarVisible": "rollOver",
    "overflow": "hidden",
    "paddingBottom": 0,
    "scrollBarColor": "#000000",
    "minHeight": 20,
    "id": "Container_A8512662_A3B1_1EE6_41D2_4750D8873077",
    "data": {
     "name": "Container27666"
    },
    "verticalAlign": "middle",
    "scrollBarWidth": 10,
    "paddingTop": 0,
    "gap": 4,
    "borderSize": 0
   },
   "this.IconButton_A8509662_A3B1_1EE6_41E0_8AE8732758E0",
   "this.IconButton_A8508662_A3B1_1EE6_4192_1347D57363EA",
   {
    "paddingLeft": 0,
    "borderRadius": 0,
    "class": "IconButton",
    "mode": "toggle",
    "width": 40,
    "paddingRight": 0,
    "height": 40,
    "horizontalAlign": "center",
    "backgroundOpacity": 0,
    "minWidth": 0,
    "cursor": "hand",
    "shadow": false,
    "paddingBottom": 0,
    "minHeight": 0,
    "id": "IconButton_A850B662_A3B1_1EE6_41E2_FE15D30C2606",
    "data": {
     "name": "Button27672"
    },
    "iconURL": "skin/IconButton_A850B662_A3B1_1EE6_41E2_FE15D30C2606.png",
    "transparencyActive": false,
    "verticalAlign": "middle",
    "pressedIconURL": "skin/IconButton_A850B662_A3B1_1EE6_41E2_FE15D30C2606_pressed.png",
    "paddingTop": 0,
    "borderSize": 0
   },
   "this.IconButton_A850A662_A3B1_1EE6_41C6_5E9FEA4249EE"
  ],
  "creationPolicy": "delayed",
  "borderRadius": 0,
  "verticalAlign": "middle",
  "class": "Container",
  "scrollBarMargin": 2,
  "paddingRight": 0,
  "height": 137,
  "horizontalAlign": "center",
  "layout": "horizontal",
  "scrollBarOpacity": 0.5,
  "contentOpaque": false,
  "backgroundOpacity": 0,
  "minWidth": 20,
  "shadow": false,
  "bottom": "0%",
  "scrollBarVisible": "rollOver",
  "overflow": "hidden",
  "paddingBottom": 0,
  "scrollBarColor": "#000000",
  "id": "Container_A850D662_A3B1_1EE6_41DE_6A5BE7A0EC5A",
  "data": {
   "name": "Container27661"
  },
  "minHeight": 20,
  "left": "39.08%",
  "scrollBarWidth": 10,
  "borderSize": 0,
  "paddingTop": 0,
  "gap": 4,
  "paddingLeft": 0
 },
 {
  "progressBarBackgroundColorRatios": [
   0
  ],
  "playbackBarOpacity": 1,
  "right": "0%",
  "toolTipShadowBlurRadius": 3,
  "toolTipShadowColor": "#333333",
  "class": "ViewerArea",
  "playbackBarBorderSize": 0,
  "playbackBarHeight": 10,
  "playbackBarBackgroundColor": [
   "#FFFFFF"
  ],
  "playbackBarBackgroundOpacity": 1,
  "progressBackgroundOpacity": 1,
  "playbackBarProgressOpacity": 1,
  "playbackBarHeadOpacity": 1,
  "playbackBarHeadShadow": true,
  "playbackBarHeadBackgroundColorDirection": "vertical",
  "progressBackgroundColor": [
   "#FFFFFF"
  ],
  "playbackBarHeadShadowVerticalLength": 0,
  "progressBarBackgroundColor": [
   "#3399FF"
  ],
  "playbackBarProgressBackgroundColorRatios": [
   0
  ],
  "toolTipPaddingBottom": 4,
  "toolTipFontFamily": "Arial",
  "shadow": false,
  "progressLeft": 0,
  "playbackBarProgressBackgroundColorDirection": "vertical",
  "toolTipBorderColor": "#767676",
  "minHeight": 1,
  "toolTipFontWeight": "normal",
  "toolTipFontStyle": "normal",
  "playbackBarProgressBorderColor": "#000000",
  "toolTipOpacity": 1,
  "toolTipBorderRadius": 3,
  "progressBorderColor": "#000000",
  "progressBottom": 2,
  "toolTipBorderSize": 1,
  "toolTipPaddingLeft": 6,
  "toolTipDisplayTime": 600,
  "toolTipPaddingRight": 6,
  "progressHeight": 10,
  "progressBorderRadius": 0,
  "toolTipTextShadowBlurRadius": 3,
  "progressBarBackgroundColorDirection": "vertical",
  "toolTipPaddingTop": 4,
  "borderSize": 0,
  "toolTipTextShadowOpacity": 0,
  "borderRadius": 0,
  "playbackBarHeadBorderColor": "#000000",
  "transitionMode": "blending",
  "playbackBarBorderRadius": 0,
  "toolTipShadowSpread": 0,
  "playbackBarHeadBorderRadius": 0,
  "playbackBarHeadShadowHorizontalLength": 0,
  "paddingRight": 0,
  "height": "32.895%",
  "toolTipBackgroundColor": "#F6F6F6",
  "playbackBarHeadBackgroundColor": [
   "#111111",
   "#666666"
  ],
  "progressBarBorderRadius": 0,
  "toolTipShadowOpacity": 1,
  "playbackBarProgressBorderSize": 0,
  "playbackBarProgressBorderRadius": 0,
  "playbackBarBottom": 0,
  "progressBarBorderSize": 0,
  "progressOpacity": 1,
  "width": "18%",
  "progressRight": 0,
  "transitionDuration": 500,
  "minWidth": 1,
  "toolTipShadowVerticalLength": 0,
  "progressBorderSize": 0,
  "progressBackgroundColorDirection": "vertical",
  "top": "0%",
  "playbackBarHeadShadowColor": "#000000",
  "paddingBottom": 0,
  "playbackBarBorderColor": "#FFFFFF",
  "toolTipShadowHorizontalLength": 0,
  "id": "MapViewer",
  "toolTipFontSize": 12,
  "toolTipFontColor": "#606060",
  "playbackBarHeadBorderSize": 0,
  "progressBackgroundColorRatios": [
   0
  ],
  "playbackBarHeadBackgroundColorRatios": [
   0,
   1
  ],
  "playbackBarBackgroundColorDirection": "vertical",
  "progressBarOpacity": 1,
  "playbackBarHeadShadowBlurRadius": 3,
  "playbackBarHeadWidth": 6,
  "playbackBarLeft": 0,
  "playbackBarRight": 0,
  "playbackBarHeadHeight": 15,
  "playbackBarProgressBackgroundColor": [
   "#3399FF"
  ],
  "toolTipTextShadowColor": "#000000",
  "playbackBarHeadShadowOpacity": 0.7,
  "paddingLeft": 0,
  "paddingTop": 0,
  "progressBarBorderColor": "#000000"
 }
], 
 "paddingLeft": 0,
 "creationPolicy": "delayed",
 "borderRadius": 0,
 "gap": 10,
 "class": "Player",
 "scrollBarMargin": 2,
 "paddingRight": 0,
 "height": "100%",
 "horizontalAlign": "left",
 "width": "100%",
 "mouseWheelEnabled": true,
 "layout": "absolute",
 "scripts": {
  "showPopupPanoramaVideoOverlay": function(popupPanoramaOverlay, closeButtonProperties){  var self = this; var showEndFunction = function() { popupPanoramaOverlay.unbind('showEnd', showEndFunction); closeButton.bind('click', hideFunction, this); setCloseButtonPosition(); closeButton.set('visible', true); }; var endFunction = function() { if(!popupPanoramaOverlay.get('loop')) hideFunction(); }; var hideFunction = function() { self.MainViewer.set('toolTipEnabled', true); popupPanoramaOverlay.set('visible', false); closeButton.set('visible', false); closeButton.unbind('click', hideFunction, self); popupPanoramaOverlay.unbind('end', endFunction, self); popupPanoramaOverlay.unbind('hideEnd', hideFunction, self, true); self.resumePlayers(playersPaused, true); self.resumeGlobalAudios(); }; var setCloseButtonPosition = function() { var right = 10; var top = 10; closeButton.set('right', right); closeButton.set('top', top); }; this.MainViewer.set('toolTipEnabled', false); var closeButton = this.closeButtonPopupPanorama; if(closeButtonProperties){ for(var key in closeButtonProperties){ closeButton.set(key, closeButtonProperties[key]); } } var playersPaused = this.pauseCurrentPlayers(true); this.pauseGlobalAudios(); popupPanoramaOverlay.bind('end', endFunction, this, true); popupPanoramaOverlay.bind('showEnd', showEndFunction, this, true); popupPanoramaOverlay.bind('hideEnd', hideFunction, this, true); popupPanoramaOverlay.set('visible', true); },
  "setPanoramaCameraWithCurrentSpot": function(playListItem){  var currentPlayer = this.getActivePlayerWithViewer(this.MainViewer); if(currentPlayer == undefined){ return; } var playerClass = currentPlayer.get('class'); if(playerClass != 'PanoramaPlayer' && playerClass != 'Video360Player'){ return; } var fromMedia = currentPlayer.get('panorama'); if(fromMedia == undefined) { fromMedia = currentPlayer.get('video'); } var panorama = playListItem.get('media'); var newCamera = this.cloneCamera(playListItem.get('camera')); this.setCameraSameSpotAsMedia(newCamera, fromMedia); this.startPanoramaWithCamera(panorama, newCamera); },
  "getPlayListItems": function(media, player){  var itemClass = (function() { switch(media.get('class')) { case 'Panorama': case 'LivePanorama': case 'HDRPanorama': return 'PanoramaPlayListItem'; case 'Video360': return 'Video360PlayListItem'; case 'PhotoAlbum': return 'PhotoAlbumPlayListItem'; case 'Map': return 'MapPlayListItem'; case 'Video': return 'VideoPlayListItem'; } })(); if (itemClass != undefined) { var items = this.getByClassName(itemClass); for (var i = items.length-1; i>=0; --i) { var item = items[i]; if(item.get('media') != media || (player != undefined && item.get('player') != player)) { items.splice(i, 1); } } return items; } else { return []; } },
  "unregisterKey": function(key){  delete window[key]; },
  "getCurrentPlayerWithMedia": function(media){  var playerClass = undefined; var mediaPropertyName = undefined; switch(media.get('class')) { case 'Panorama': case 'LivePanorama': case 'HDRPanorama': playerClass = 'PanoramaPlayer'; mediaPropertyName = 'panorama'; break; case 'Video360': playerClass = 'PanoramaPlayer'; mediaPropertyName = 'video'; break; case 'PhotoAlbum': playerClass = 'PhotoAlbumPlayer'; mediaPropertyName = 'photoAlbum'; break; case 'Map': playerClass = 'MapPlayer'; mediaPropertyName = 'map'; break; case 'Video': playerClass = 'VideoPlayer'; mediaPropertyName = 'video'; break; }; if(playerClass != undefined) { var players = this.getByClassName(playerClass); for(var i = 0; i<players.length; ++i){ var player = players[i]; if(player.get(mediaPropertyName) == media) { return player; } } } else { return undefined; } },
  "autotriggerAtStart": function(player, callback){  var stateChangeFunction = function(event){ if(event.data.state == 'playing'){ callback(); player.unbind('stateChange', stateChangeFunction, this); } }; player.bind('stateChange', stateChangeFunction, this); },
  "loadFromCurrentMediaPlayList": function(playList, delta){  var currentIndex = playList.get('selectedIndex'); var totalItems = playList.get('items').length; var newIndex = (currentIndex + delta) % totalItems; while(newIndex < 0){ newIndex = totalItems + newIndex; }; if(currentIndex != newIndex){ playList.set('selectedIndex', newIndex); } },
  "playGlobalAudio": function(audio, endCallback){  var endFunction = function(){ audio.unbind('end', endFunction, this); this.stopGlobalAudio(audio); if(endCallback) endCallback(); }; audio = this.getGlobalAudio(audio); var audios = window.currentGlobalAudios; if(!audios){ audios = window.currentGlobalAudios = {}; } audios[audio.get('id')] = audio; if(audio.get('state') == 'playing'){ return; } if(!audio.get('loop')){ audio.bind('end', endFunction, this); } audio.play(); },
  "pauseGlobalAudio": function(audio){  var audios = window.currentGlobalAudios; if(audios){ audio = audios[audio.get('id')]; } if(audio.get('state') == 'playing') audio.pause(); },
  "changeBackgroundWhilePlay": function(playList, index, color){  var changeFunction = function(event){ if(event.data.previousSelectedIndex == index){ playList.unbind('change', changeFunction, this); if((color == viewerArea.get('backgroundColor')) && (colorRatios == viewerArea.get('backgroundColorRatios'))){ viewerArea.set('backgroundColor', backgroundColorBackup); viewerArea.set('backgroundColorRatios', backgroundColorRatiosBackup); } } }; var playListItem = playList.get('items')[index]; var player = playListItem.get('player'); var viewerArea = player.get('viewerArea'); var backgroundColorBackup = viewerArea.get('backgroundColor'); var backgroundColorRatiosBackup = viewerArea.get('backgroundColorRatios'); var colorRatios = [0]; if((color != backgroundColorBackup) || (colorRatios != backgroundColorRatiosBackup)){ viewerArea.set('backgroundColor', color); viewerArea.set('backgroundColorRatios', colorRatios); playList.bind('change', changeFunction, this); } },
  "openLink": function(url, name){  if(url == location.href) { return; } if (name == '_blank' && window && window.process && window.process.versions && window.process.versions['electron']){ if (url.startsWith('/')) { var r = window.location.href.split('/'); r.pop(); url = r.join('/') + url; } var extension = url.split('.').pop().toLowerCase(); if(extension != 'pdf') { var shell = require('electron').shell; shell.openExternal(url); } else { window.open(url, name); } } else { var newWindow = window.open(url, name); newWindow.focus(); } },
  "showPopupMedia": function(w, media, playList, popupMaxWidth, popupMaxHeight, autoCloseWhenFinished, containsAudio){  var self = this; var closeFunction = function(){ self.MainViewer.set('toolTipEnabled', true); this.resumePlayers(playersPaused, !containsAudio); if(isVideo) { this.unbind('resize', resizeFunction, this); } w.unbind('close', closeFunction, this); }; var endFunction = function(){ w.hide(); }; var resizeFunction = function(){ var parentWidth = self.get('actualWidth'); var parentHeight = self.get('actualHeight'); var mediaWidth = media.get('width'); var mediaHeight = media.get('height'); var popupMaxWidthNumber = parseFloat(popupMaxWidth) / 100; var popupMaxHeightNumber = parseFloat(popupMaxHeight) / 100; var windowWidth = popupMaxWidthNumber * parentWidth; var windowHeight = popupMaxHeightNumber * parentHeight; var footerHeight = w.get('footerHeight'); var headerHeight = w.get('headerHeight'); if(!headerHeight) { var closeButtonHeight = w.get('closeButtonIconHeight') + w.get('closeButtonPaddingTop') + w.get('closeButtonPaddingBottom'); var titleHeight = w.get('titleFontSize') + w.get('titlePaddingTop') + w.get('titlePaddingBottom'); headerHeight = closeButtonHeight > titleHeight ? closeButtonHeight : titleHeight; headerHeight += w.get('headerPaddingTop') + w.get('headerPaddingBottom'); } if(!footerHeight) { footerHeight = 0; } var contentWindowWidth = windowWidth - w.get('bodyPaddingLeft') - w.get('bodyPaddingRight') - w.get('paddingLeft') - w.get('paddingRight'); var contentWindowHeight = windowHeight - headerHeight - footerHeight - w.get('bodyPaddingTop') - w.get('bodyPaddingBottom') - w.get('paddingTop') - w.get('paddingBottom'); var parentAspectRatio = contentWindowWidth / contentWindowHeight; var mediaAspectRatio = mediaWidth / mediaHeight; if(parentAspectRatio > mediaAspectRatio) { windowWidth = contentWindowHeight * mediaAspectRatio + w.get('bodyPaddingLeft') + w.get('bodyPaddingRight') + w.get('paddingLeft') + w.get('paddingRight'); } else { windowHeight = contentWindowWidth / mediaAspectRatio + headerHeight + footerHeight + w.get('bodyPaddingTop') + w.get('bodyPaddingBottom') + w.get('paddingTop') + w.get('paddingBottom'); } if(windowWidth > parentWidth * popupMaxWidthNumber) { windowWidth = parentWidth * popupMaxWidthNumber; } if(windowHeight > parentHeight * popupMaxHeightNumber) { windowHeight = parentHeight * popupMaxHeightNumber; } w.set('width', windowWidth); w.set('height', windowHeight); w.set('x', (parentWidth - w.get('actualWidth')) * 0.5); w.set('y', (parentHeight - w.get('actualHeight')) * 0.5); }; if(autoCloseWhenFinished){ this.executeFunctionWhenChange(playList, 0, endFunction); } var isVideo = media.get('class') == 'Video'; if(isVideo){ this.bind('resize', resizeFunction, this); resizeFunction(); } else { w.set('width', popupMaxWidth); w.set('height', popupMaxHeight); } this.MainViewer.set('toolTipEnabled', false); var playersPaused = this.pauseCurrentPlayers(!containsAudio); w.bind('close', closeFunction, this); w.show(this, true); },
  "pauseGlobalAudiosWhilePlayItem": function(playList, index, caller){  var audios = window.currentGlobalAudios; if(!audios) return; var resumeFunction = this.resumeGlobalAudios; var endFunction = function(){ if(playList.get('selectedIndex') != index) { resumeFunction(caller); } }; this.pauseGlobalAudios(caller); this.executeFunctionWhenChange(playList, index, endFunction, endFunction); },
  "pauseCurrentPlayers": function(onlyPauseCameraIfPanorama){  var players = this.getCurrentPlayers(); var i = players.length; while(i-- > 0){ var player = players[i]; if(player.get('state') == 'playing') { if(onlyPauseCameraIfPanorama && player.get('class') == 'PanoramaPlayer' && typeof player.get('video') === 'undefined'){ player.pauseCamera(); } else if(player.get('state') == 'playing') { player.pause(); } } else { players.splice(i, 1); } } return players; },
  "getPlayListWithMedia": function(media, onlySelected){  var playLists = this.getByClassName('PlayList'); for(var i = 0, count = playLists.length; i<count; ++i){ var playList = playLists[i]; if(onlySelected && playList.get('selectedIndex') == -1) continue; var items = playList.get('items'); for(var j = 0, countJ = items.length; j<countJ; ++j){ if(items[j].get('media') == media) return playList; } } return undefined; },
  "shareFacebook": function(url){  window.open('https://www.facebook.com/sharer/sharer.php?u=' + url, '_blank'); },
  "getGlobalAudio": function(audio){  var audios = window.currentGlobalAudios; if(audios != undefined && audio.get('id') in audios){ audio = audios[audio.get('id')]; } return audio; },
  "updateMediaLabelFromPlayList": function(playList, htmlText, playListItemStopToDispose){  var changeFunction = function(){ var index = playList.get('selectedIndex'); if(index >= 0){ var beginFunction = function(){ playListItem.unbind('begin', beginFunction); setMediaLabel(index); }; var setMediaLabel = function(index){ var media = playListItem.get('media'); var text = media.get('data'); if(!text) text = media.get('label'); setHtml(text); }; var setHtml = function(text){ if(text !== undefined) { htmlText.set('html', '<div style=\"text-align:left\"><SPAN STYLE=\"color:#FFFFFF;font-size:12px;font-family:Verdana\"><span color=\"white\" font-family=\"Verdana\" font-size=\"12px\">' + text + '</SPAN></div>'); } else { htmlText.set('html', ''); } }; var playListItem = playList.get('items')[index]; if(htmlText.get('html')){ setHtml('Loading...'); playListItem.bind('begin', beginFunction); } else{ setMediaLabel(index); } } }; var disposeFunction = function(){ htmlText.set('html', undefined); playList.unbind('change', changeFunction, this); playListItemStopToDispose.unbind('stop', disposeFunction, this); }; if(playListItemStopToDispose){ playListItemStopToDispose.bind('stop', disposeFunction, this); } playList.bind('change', changeFunction, this); changeFunction(); },
  "getKey": function(key){  return window[key]; },
  "pauseGlobalAudios": function(caller, excludeAudios){  var audios = window.currentGlobalAudios; window.currentGlobalAudiosActionCaller = caller; if(!audios) return; for(var audio in audios){ var a = audios[audio]; if(a.get('state') == 'playing' && (excludeAudios == undefined || excludeAudios.indexOf(a) == -1)) a.pause(); } },
  "resumeGlobalAudios": function(caller, excludeAudios){  if(window.currentGlobalAudiosActionCaller && window.currentGlobalAudiosActionCaller != caller) return; window.currentGlobalAudiosActionCaller = undefined; var audios = window.currentGlobalAudios; if(!audios) return; for(var audio in audios){ var a = audios[audio]; if(excludeAudios == undefined || excludeAudios.indexOf(a) == -1) audios[audio].play(); } },
  "playGlobalAudioWhilePlay": function(playList, index, audio, endCallback){  var changeFunction = function(event){ if(event.data.previousSelectedIndex == index){ this.stopGlobalAudio(audio); if(isPanorama) { var media = playListItem.get('media'); var audios = media.get('audios'); audios.splice(audios.indexOf(audio), 1); media.set('audios', audios); } playList.unbind('change', changeFunction, this); if(endCallback) endCallback(); } }; var audios = window.currentGlobalAudios; if(audios && audio.get('id') in audios){ audio = audios[audio.get('id')]; if(audio.get('state') != 'playing'){ audio.play(); } return; } playList.bind('change', changeFunction, this); var playListItem = playList.get('items')[index]; var isPanorama = playListItem.get('class') == 'PanoramaPlayListItem'; if(isPanorama) { var media = playListItem.get('media'); var audios = (media.get('audios') || []).slice(); if(audio.get('class') == 'MediaAudio') { var panoramaAudio = this.rootPlayer.createInstance('PanoramaAudio'); panoramaAudio.set('autoplay', false); panoramaAudio.set('audio', audio.get('audio')); panoramaAudio.set('loop', audio.get('loop')); panoramaAudio.set('id', audio.get('id')); audio = panoramaAudio; } audios.push(audio); media.set('audios', audios); } this.playGlobalAudio(audio, endCallback); },
  "shareGoogle": function(url){  window.open('https://plus.google.com/share?url=' + url, '_blank'); },
  "setMapLocation": function(panoramaPlayListItem, mapPlayer){  var resetFunction = function(){ panoramaPlayListItem.unbind('stop', resetFunction, this); player.set('mapPlayer', null); }; panoramaPlayListItem.bind('stop', resetFunction, this); var player = panoramaPlayListItem.get('player'); player.set('mapPlayer', mapPlayer); },
  "registerKey": function(key, value){  window[key] = value; },
  "getComponentByName": function(name){  var list = this.getByClassName('UIComponent'); for(var i = 0, count = list.length; i<count; ++i){ var component = list[i]; var data = component.get('data'); if(data != undefined && data.name == name){ return component; } } return undefined; },
  "isCardboardViewMode": function(){  var players = this.getByClassName('PanoramaPlayer'); return players.length > 0 && players[0].get('viewMode') == 'cardboard'; },
  "resumePlayers": function(players, onlyResumeCameraIfPanorama){  for(var i = 0; i<players.length; ++i){ var player = players[i]; if(onlyResumeCameraIfPanorama && player.get('class') == 'PanoramaPlayer' && typeof player.get('video') === 'undefined'){ player.resumeCamera(); } else{ player.play(); } } },
  "setStartTimeVideoSync": function(media, player){  this.setStartTimeVideo(media, player.get('currentTime')); },
  "fixTogglePlayPauseButton": function(player){  var state = player.get('state'); var button = player.get('buttonPlayPause'); if(typeof button !== 'undefined' && player.get('state') == 'playing'){ button.set('pressed', true); } },
  "visibleComponentsIfPlayerFlagEnabled": function(components, playerFlag){  var enabled = this.get(playerFlag); for(var i in components){ components[i].set('visible', enabled); } },
  "playAudioList": function(audios){  if(audios.length == 0) return; var currentAudioCount = -1; var currentAudio; var playGlobalAudioFunction = this.playGlobalAudio; var playNext = function(){ if(++currentAudioCount >= audios.length) currentAudioCount = 0; currentAudio = audios[currentAudioCount]; playGlobalAudioFunction(currentAudio, playNext); }; playNext(); },
  "showPopupImage": function(image, toggleImage, customWidth, customHeight, showEffect, hideEffect, closeButtonProperties, autoCloseMilliSeconds, audio, stopBackgroundAudio, loadedCallback, hideCallback){  var self = this; var closed = false; var playerClickFunction = function() { zoomImage.unbind('loaded', loadedFunction, self); hideFunction(); }; var clearAutoClose = function(){ zoomImage.unbind('click', clearAutoClose, this); if(timeoutID != undefined){ clearTimeout(timeoutID); } }; var resizeFunction = function(){ setTimeout(setCloseButtonPosition, 0); }; var loadedFunction = function(){ self.unbind('click', playerClickFunction, self); veil.set('visible', true); setCloseButtonPosition(); closeButton.set('visible', true); zoomImage.unbind('loaded', loadedFunction, this); zoomImage.bind('userInteractionStart', userInteractionStartFunction, this); zoomImage.bind('userInteractionEnd', userInteractionEndFunction, this); zoomImage.bind('resize', resizeFunction, this); timeoutID = setTimeout(timeoutFunction, 200); }; var timeoutFunction = function(){ timeoutID = undefined; if(autoCloseMilliSeconds){ var autoCloseFunction = function(){ hideFunction(); }; zoomImage.bind('click', clearAutoClose, this); timeoutID = setTimeout(autoCloseFunction, autoCloseMilliSeconds); } zoomImage.bind('backgroundClick', hideFunction, this); if(toggleImage) { zoomImage.bind('click', toggleFunction, this); zoomImage.set('imageCursor', 'hand'); } closeButton.bind('click', hideFunction, this); if(loadedCallback) loadedCallback(); }; var hideFunction = function() { self.MainViewer.set('toolTipEnabled', true); closed = true; if(timeoutID) clearTimeout(timeoutID); if(autoCloseMilliSeconds) clearAutoClose(); if(hideCallback) hideCallback(); zoomImage.set('visible', false); if(hideEffect && hideEffect.get('duration') > 0){ hideEffect.bind('end', endEffectFunction, this); } else{ zoomImage.set('image', null); } closeButton.set('visible', false); veil.set('visible', false); self.unbind('click', playerClickFunction, self); zoomImage.unbind('backgroundClick', hideFunction, this); zoomImage.unbind('userInteractionStart', userInteractionStartFunction, this); zoomImage.unbind('userInteractionEnd', userInteractionEndFunction, this, true); zoomImage.unbind('resize', resizeFunction, this); if(toggleImage) { zoomImage.unbind('click', toggleFunction, this); zoomImage.set('cursor', 'default'); } closeButton.unbind('click', hideFunction, this); self.resumePlayers(playersPaused, audio == null || stopBackgroundAudio); if(audio){ if(stopBackgroundAudio){ self.resumeGlobalAudios(); } self.stopGlobalAudio(audio); } }; var endEffectFunction = function() { zoomImage.set('image', null); hideEffect.unbind('end', endEffectFunction, this); }; var toggleFunction = function() { zoomImage.set('image', isToggleVisible() ? image : toggleImage); }; var isToggleVisible = function() { return zoomImage.get('image') == toggleImage; }; var setCloseButtonPosition = function() { var right = zoomImage.get('actualWidth') - zoomImage.get('imageLeft') - zoomImage.get('imageWidth') + 10; var top = zoomImage.get('imageTop') + 10; if(right < 10) right = 10; if(top < 10) top = 10; closeButton.set('right', right); closeButton.set('top', top); }; var userInteractionStartFunction = function() { if(timeoutUserInteractionID){ clearTimeout(timeoutUserInteractionID); timeoutUserInteractionID = undefined; } else{ closeButton.set('visible', false); } }; var userInteractionEndFunction = function() { if(!closed){ timeoutUserInteractionID = setTimeout(userInteractionTimeoutFunction, 300); } }; var userInteractionTimeoutFunction = function() { timeoutUserInteractionID = undefined; closeButton.set('visible', true); setCloseButtonPosition(); }; this.MainViewer.set('toolTipEnabled', false); var veil = this.veilPopupPanorama; var zoomImage = this.zoomImagePopupPanorama; var closeButton = this.closeButtonPopupPanorama; if(closeButtonProperties){ for(var key in closeButtonProperties){ closeButton.set(key, closeButtonProperties[key]); } } var playersPaused = this.pauseCurrentPlayers(audio == null || !stopBackgroundAudio); if(audio){ if(stopBackgroundAudio){ this.pauseGlobalAudios(); } this.playGlobalAudio(audio); } var timeoutID = undefined; var timeoutUserInteractionID = undefined; zoomImage.bind('loaded', loadedFunction, this); setTimeout(function(){ self.bind('click', playerClickFunction, self, false); }, 0); zoomImage.set('image', image); zoomImage.set('customWidth', customWidth); zoomImage.set('customHeight', customHeight); zoomImage.set('showEffect', showEffect); zoomImage.set('hideEffect', hideEffect); zoomImage.set('visible', true); return zoomImage; },
  "setCameraSameSpotAsMedia": function(camera, media){  var player = this.getCurrentPlayerWithMedia(media); if(player != undefined) { var position = camera.get('initialPosition'); position.set('yaw', player.get('yaw')); position.set('pitch', player.get('pitch')); position.set('hfov', player.get('hfov')); } },
  "executeFunctionWhenChange": function(playList, index, endFunction, changeFunction){  var self = this; var endObject = undefined; var changePlayListFunction = function(event){ if(event.data.previousSelectedIndex == index){ if(changeFunction) changeFunction(); if(endFunction && endObject) endObject.unbind('end', endFunction, self); playList.unbind('change', changePlayListFunction, self); } }; if(endFunction){ var playListItem = playList.get('items')[index]; var playListItemClass = playListItem.get('class'); if(playListItemClass == 'PanoramaPlayListItem'){ var camera = playListItem.get('camera'); endObject = camera.get('initialSequence'); } else{ endObject = playListItem.get('media'); } if(endObject){ endObject.bind('end', endFunction, this); } } playList.bind('change', changePlayListFunction, this); },
  "loopAlbum": function(playList, index){  var playListItem = playList.get('items')[index]; var player = playListItem.get('player'); var loopFunction = function(){ player.play(); }; this.executeFunctionWhenChange(playList, index, loopFunction); },
  "getMediaByName": function(name){  var list = this.getByClassName('Media'); for(var i = 0, count = list.length; i<count; ++i){ var media = list[i]; if((media.get('class') == 'Audio' && media.get('data').label == name) || media.get('label') == name){ return media; } } return undefined; },
  "cloneCamera": function(camera){  var newCamera = this.rootPlayer.createInstance(camera.get('class')); newCamera.set('id', camera.get('id') + '_copy'); newCamera.set('idleSequence', camera.get('initialSequence')); return newCamera; },
  "showWindow": function(w, autoCloseMilliSeconds, containsAudio){  if(w.get('visible') == true){ return; } var closeFunction = function(){ clearAutoClose(); this.resumePlayers(playersPaused, !containsAudio); w.unbind('close', closeFunction, this); }; var clearAutoClose = function(){ w.unbind('click', clearAutoClose, this); if(timeoutID != undefined){ clearTimeout(timeoutID); } }; var timeoutID = undefined; if(autoCloseMilliSeconds){ var autoCloseFunction = function(){ w.hide(); }; w.bind('click', clearAutoClose, this); timeoutID = setTimeout(autoCloseFunction, autoCloseMilliSeconds); } var playersPaused = this.pauseCurrentPlayers(!containsAudio); w.bind('close', closeFunction, this); w.show(this, true); },
  "getCurrentPlayers": function(){  var players = this.getByClassName('PanoramaPlayer'); players = players.concat(this.getByClassName('VideoPlayer')); players = players.concat(this.getByClassName('Video360Player')); players = players.concat(this.getByClassName('PhotoAlbumPlayer')); return players; },
  "setComponentVisibility": function(component, visible, applyAt, effect, propertyEffect, ignoreClearTimeout){  this.unregisterKey('visibility_'+component.get('id')); var changeVisibility = function(){ if(effect && propertyEffect){ component.set(propertyEffect, effect); } component.set('visible', visible); if(component.get('class') == 'ViewerArea'){ try{ if(visible) component.restart(); else if(component.get('playbackState') == 'playing') component.pause(); } catch(e){}; } }; var effectTimeoutName = 'effectTimeout_'+component.get('id'); if(!ignoreClearTimeout && window.hasOwnProperty(effectTimeoutName)){ var effectTimeout = window[effectTimeoutName]; if(effectTimeout instanceof Array){ for(var i=0; i<effectTimeout.length; i++){ clearTimeout(effectTimeout[i]) } }else{ clearTimeout(effectTimeout); } delete window[effectTimeoutName]; } else if(visible == component.get('visible') && !ignoreClearTimeout) return; if(applyAt && applyAt > 0){ var effectTimeout = setTimeout(function(){ if(window[effectTimeoutName] instanceof Array) { var arrayTimeoutVal = window[effectTimeoutName]; var index = arrayTimeoutVal.indexOf(effectTimeout); arrayTimeoutVal.splice(index, 1); if(arrayTimeoutVal.length == 0){ delete window[effectTimeoutName]; } }else{ delete window[effectTimeoutName]; } changeVisibility(); }, applyAt); if(window.hasOwnProperty(effectTimeoutName)){ window[effectTimeoutName] = [window[effectTimeoutName], effectTimeout]; }else{ window[effectTimeoutName] = effectTimeout; } } else{ changeVisibility(); } },
  "showComponentsWhileMouseOver": function(parentComponent, components, durationVisibleWhileOut){  var setVisibility = function(visible){ for(var i = 0, length = components.length; i<length; i++){ var component = components[i]; if(component.get('class') == 'HTMLText' && (component.get('html') == '' || component.get('html') == undefined)) { continue; } component.set('visible', visible); } }; if (this.rootPlayer.get('touchEnabled') == true){ setVisibility(true); } else { var timeoutID = -1; var rollOverFunction = function(){ setVisibility(true); if(timeoutID >= 0) clearTimeout(timeoutID); parentComponent.unbind('rollOver', rollOverFunction, this); parentComponent.bind('rollOut', rollOutFunction, this); }; var rollOutFunction = function(){ var timeoutFunction = function(){ setVisibility(false); parentComponent.unbind('rollOver', rollOverFunction, this); }; parentComponent.unbind('rollOut', rollOutFunction, this); parentComponent.bind('rollOver', rollOverFunction, this); timeoutID = setTimeout(timeoutFunction, durationVisibleWhileOut); }; parentComponent.bind('rollOver', rollOverFunction, this); } },
  "setStartTimeVideo": function(media, time){  var items = this.getPlayListItems(media); var startTimeBackup = []; var restoreStartTimeFunc = function() { for(var i = 0; i<items.length; ++i){ var item = items[i]; item.set('startTime', startTimeBackup[i]); item.unbind('stop', restoreStartTimeFunc, this); } }; for(var i = 0; i<items.length; ++i) { var item = items[i]; startTimeBackup.push(item.get('startTime')); item.set('startTime', time); item.bind('stop', restoreStartTimeFunc, this); } },
  "existsKey": function(key){  return key in window; },
  "setMainMediaByIndex": function(index){  if(index >= 0 && index < this.mainPlayList.get('items').length){ this.mainPlayList.set('selectedIndex', index); } },
  "stopGlobalAudio": function(audio){  var audios = window.currentGlobalAudios; if(audios){ audio = audios[audio.get('id')]; if(audio){ delete audios[audio.get('id')]; if(Object.keys(audios).length == 0){ window.currentGlobalAudios = undefined; } } } if(audio) audio.stop(); },
  "setPanoramaCameraWithSpot": function(playListItem, yaw, pitch){  var panorama = playListItem.get('media'); var newCamera = this.cloneCamera(playListItem.get('camera')); var initialPosition = newCamera.get('initialPosition'); initialPosition.set('yaw', yaw); initialPosition.set('pitch', pitch); this.startPanoramaWithCamera(panorama, newCamera); },
  "setMainMediaByName": function(name){  var items = this.mainPlayList.get('items'); for(var i = 0; i<items.length; ++i){ if(items[i].get('media').get('label') == name) { this.mainPlayList.set('selectedIndex', i); return; } } },
  "setEndToItemIndex": function(playList, fromIndex, toIndex){  var endFunction = function(){ if(playList.get('selectedIndex') == fromIndex) playList.set('selectedIndex', toIndex); }; this.executeFunctionWhenChange(playList, fromIndex, endFunction); },
  "getPanoramaOverlayByName": function(panorama, name){  var frames = panorama.get('frames'); for(var j = 0; j<frames.length; ++j){ var frame = frames[j]; var overlays = frame.get('overlays'); for(var i = 0, count = overlays.length; i<count; ++i){ var overlay = overlays[i]; var data = overlay.get('data'); if(data != undefined && data.label == name){ return overlay; } } } return undefined; },
  "shareTwitter": function(url){  window.open('https://twitter.com/intent/tweet?source=webclient&url=' + url, '_blank'); },
  "setMediaBehaviour": function(playList, index, mediaDispatcher){  var self = this; var stateChangeFunction = function(event){ if(event.data.state == 'stopped'){ dispose(true); } }; var changeFunction = function(){ var index = playListDispatcher.get('selectedIndex'); if(index != -1){ indexDispatcher = index; dispose(false); } }; var disposeCallback = function(){ dispose(false); }; var dispose = function(forceDispose){ if(!playListDispatcher) return; var media = item.get('media'); if((media.get('class') == 'Video360' || media.get('class') == 'Video') && media.get('loop') == true && !forceDispose) return; playList.set('selectedIndex', -1); if(panoramaSequence && panoramaSequenceIndex != -1){ if(panoramaSequence) { if(panoramaSequenceIndex > 0 && panoramaSequence.get('movements')[panoramaSequenceIndex-1].get('class') == 'TargetPanoramaCameraMovement'){ var initialPosition = camera.get('initialPosition'); var oldYaw = initialPosition.get('yaw'); var oldPitch = initialPosition.get('pitch'); var oldHfov = initialPosition.get('hfov'); var previousMovement = panoramaSequence.get('movements')[panoramaSequenceIndex-1]; initialPosition.set('yaw', previousMovement.get('targetYaw')); initialPosition.set('pitch', previousMovement.get('targetPitch')); initialPosition.set('hfov', previousMovement.get('targetHfov')); var restoreInitialPositionFunction = function(event){ initialPosition.set('yaw', oldYaw); initialPosition.set('pitch', oldPitch); initialPosition.set('hfov', oldHfov); itemDispatcher.unbind('end', restoreInitialPositionFunction, self); }; itemDispatcher.bind('end', restoreInitialPositionFunction, self); } panoramaSequence.set('movementIndex', panoramaSequenceIndex); } } playListDispatcher.set('selectedIndex', indexDispatcher); if(player){ player.unbind('stateChange', stateChangeFunction, self); for(var i = 0; i<buttons.length; ++i) { buttons[i].unbind('click', disposeCallback, self); } } if(sameViewerArea){ if(playList != playListDispatcher) playListDispatcher.unbind('change', changeFunction, self); } else{ viewerArea.set('visible', false); } playListDispatcher = undefined; }; var mediaDispatcherByParam = mediaDispatcher != undefined; if(!mediaDispatcher){ var currentIndex = playList.get('selectedIndex'); var currentPlayer = (currentIndex != -1) ? playList.get('items')[playList.get('selectedIndex')].get('player') : this.getActivePlayerWithViewer(this.MainViewer); if(currentPlayer) { var playerClass = currentPlayer.get('class'); if(playerClass == 'PanoramaPlayer') { mediaDispatcher = currentPlayer.get('panorama'); if(mediaDispatcher == undefined) medisDispatcher = currentPlayer.get('video'); } else if(playerClass == 'VideoPlayer' || playerClass == 'Video360Player') mediaDispatcher = currentPlayer.get('video'); else if(playerClass == 'PhotoAlbumPlayer') mediaDispatcher = currentPlayer.get('photoAlbum'); else if(playerClass == 'MapPlayer') mediaDispatcher = currentPlayer.get('map'); } } var playListDispatcher = mediaDispatcher ? this.getPlayListWithMedia(mediaDispatcher, true) : undefined; if(!playListDispatcher){ playList.set('selectedIndex', index); return; } var indexDispatcher = playListDispatcher.get('selectedIndex'); if(playList.get('selectedIndex') == index || indexDispatcher == -1){ return; } var item = playList.get('items')[index]; var itemDispatcher = playListDispatcher.get('items')[indexDispatcher]; var viewerArea = item.get('player').get('viewerArea'); var sameViewerArea = viewerArea == itemDispatcher.get('player').get('viewerArea'); if(sameViewerArea){ if(playList != playListDispatcher){ playListDispatcher.set('selectedIndex', -1); playListDispatcher.bind('change', changeFunction, this); } } else{ viewerArea.set('visible', true); } var panoramaSequenceIndex = -1; var panoramaSequence = undefined; var camera = itemDispatcher.get('camera'); if(camera){ panoramaSequence = camera.get('initialSequence'); if(panoramaSequence) { panoramaSequenceIndex = panoramaSequence.get('movementIndex'); } } playList.set('selectedIndex', index); var player = undefined; var buttons = []; if(item.get('player') != itemDispatcher.get('player') || !mediaDispatcherByParam){ player = item.get('player'); if(player.get('class') == 'PanoramaPlayer' && item.get('media').get('class') != 'Video360') { var addButtons = function(property){ var value = player.get(property); if(Array.isArray(value)) buttons = buttons.concat(value); else buttons.push(value); }; addButtons('buttonStop'); for(var i = 0; i<buttons.length; ++i) { buttons[i].bind('click', disposeCallback, this); } } else { setTimeout(function(){player.bind('stateChange', stateChangeFunction, self)}, 100); } } this.executeFunctionWhenChange(playList, index, disposeCallback); },
  "updateVideoCues": function(playList, index){  var playListItem = playList.get('items')[index]; var video = playListItem.get('media'); if(video.get('cues').length == 0) return; var player = playListItem.get('player'); var cues = []; var changeFunction = function(){ if(playList.get('selectedIndex') != index){ video.unbind('cueChange', cueChangeFunction, this); playList.unbind('change', changeFunction, this); } }; var cueChangeFunction = function(event){ var activeCues = event.data.activeCues; for(var i = 0, count = cues.length; i<count; ++i){ var cue = cues[i]; if(activeCues.indexOf(cue) == -1 && (cue.get('startTime') > player.get('currentTime') || cue.get('endTime') < player.get('currentTime')+0.5)){ cue.trigger('end'); } } cues = activeCues; }; video.bind('cueChange', cueChangeFunction, this); playList.bind('change', changeFunction, this); },
  "changePlayListWithSameSpot": function(playList, newIndex){  var currentIndex = playList.get('selectedIndex'); if (currentIndex >= 0 && newIndex >= 0 && currentIndex != newIndex) { var currentItem = playList.get('items')[currentIndex]; var newItem = playList.get('items')[newIndex]; var currentPlayer = currentItem.get('player'); var newPlayer = newItem.get('player'); if ((currentPlayer.get('class') == 'PanoramaPlayer' || currentPlayer.get('class') == 'Video360Player') && (newPlayer.get('class') == 'PanoramaPlayer' || newPlayer.get('class') == 'Video360Player')) { var newCamera = this.cloneCamera(newItem.get('camera')); this.setCameraSameSpotAsMedia(newCamera, currentItem.get('media')); this.startPanoramaWithCamera(newItem.get('media'), newCamera); } } },
  "getActivePlayerWithViewer": function(viewerArea){  var players = this.getByClassName('PanoramaPlayer'); players = players.concat(this.getByClassName('VideoPlayer')); players = players.concat(this.getByClassName('Video360Player')); players = players.concat(this.getByClassName('PhotoAlbumPlayer')); players = players.concat(this.getByClassName('MapPlayer')); var i = players.length; while(i-- > 0){ var player = players[i]; if(player.get('viewerArea') == viewerArea) { var playerClass = player.get('class'); if(playerClass == 'PanoramaPlayer' && (player.get('panorama') != undefined || player.get('video') != undefined)) return player; else if((playerClass == 'VideoPlayer' || playerClass == 'Video360Player') && player.get('video') != undefined) return player; else if(playerClass == 'PhotoAlbumPlayer' && player.get('photoAlbum') != undefined) return player; else if(playerClass == 'MapPlayer' && player.get('map') != undefined) return player; } } return undefined; },
  "syncPlaylists": function(playLists){  var changeToMedia = function(media, playListDispatched){ for(var i = 0, count = playLists.length; i<count; ++i){ var playList = playLists[i]; if(playList != playListDispatched){ var items = playList.get('items'); for(var j = 0, countJ = items.length; j<countJ; ++j){ if(items[j].get('media') == media){ if(playList.get('selectedIndex') != j){ playList.set('selectedIndex', j); } break; } } } } }; var changeFunction = function(event){ var playListDispatched = event.source; var selectedIndex = playListDispatched.get('selectedIndex'); if(selectedIndex < 0) return; var media = playListDispatched.get('items')[selectedIndex].get('media'); changeToMedia(media, playListDispatched); }; var mapPlayerChangeFunction = function(event){ var panoramaMapLocation = event.source.get('panoramaMapLocation'); if(panoramaMapLocation){ var map = panoramaMapLocation.get('map'); changeToMedia(map); } }; for(var i = 0, count = playLists.length; i<count; ++i){ playLists[i].bind('change', changeFunction, this); } var mapPlayers = this.getByClassName('MapPlayer'); for(var i = 0, count = mapPlayers.length; i<count; ++i){ mapPlayers[i].bind('panoramaMapLocation_change', mapPlayerChangeFunction, this); } },
  "startPanoramaWithCamera": function(media, camera){  if(window.currentPanoramasWithCameraChanged != undefined && window.currentPanoramasWithCameraChanged.indexOf(media) != -1){ return; } var playLists = this.getByClassName('PlayList'); if(playLists.length == 0) return; var restoreItems = []; for(var i = 0, count = playLists.length; i<count; ++i){ var playList = playLists[i]; var items = playList.get('items'); for(var j = 0, countJ = items.length; j<countJ; ++j){ var item = items[j]; if(item.get('media') == media && (item.get('class') == 'PanoramaPlayListItem' || item.get('class') == 'Video360PlayListItem')){ restoreItems.push({camera: item.get('camera'), item: item}); item.set('camera', camera); } } } if(restoreItems.length > 0) { if(window.currentPanoramasWithCameraChanged == undefined) { window.currentPanoramasWithCameraChanged = [media]; } else { window.currentPanoramasWithCameraChanged.push(media); } var restoreCameraOnStop = function(){ var index = window.currentPanoramasWithCameraChanged.indexOf(media); if(index != -1) { window.currentPanoramasWithCameraChanged.splice(index, 1); } for (var i = 0; i < restoreItems.length; i++) { restoreItems[i].item.set('camera', restoreItems[i].camera); restoreItems[i].item.unbind('stop', restoreCameraOnStop, this); } }; for (var i = 0; i < restoreItems.length; i++) { restoreItems[i].item.bind('stop', restoreCameraOnStop, this); } } }
 },
 "scrollBarOpacity": 0.5,
 "contentOpaque": false,
 "backgroundPreloadEnabled": true,
 "minWidth": 20,
 "shadow": false,
 "scrollBarVisible": "rollOver",
 "overflow": "visible",
 "paddingBottom": 0,
 "scrollBarColor": "#000000",
 "minHeight": 20,
 "id": "rootPlayer",
 "data": {
  "name": "Player435"
 },
 "vrPolyfillScale": 0.5,
 "buttonToggleMute": "this.IconButton_A850B662_A3B1_1EE6_41E2_FE15D30C2606",
 "verticalAlign": "top",
 "mobileMipmappingEnabled": false,
 "start": "this.mainPlayList.set('selectedIndex', 0); this.playList_A0D6C961_AA67_4655_41D2_F4039B068945.set('selectedIndex', 0)",
 "paddingTop": 0,
 "scrollBarWidth": 10,
 "borderSize": 0
})